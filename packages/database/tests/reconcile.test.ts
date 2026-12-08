import type { reconcileObjectPages as runReconcile } from '../src/queries/reconcile.ts';
import { beforeAll, expect, test } from 'vite-plus/test';

let reconcileObjectPages: typeof runReconcile;
beforeAll(async () => {
  const previousUrl = process.env.DB_URL;
  process.env.DB_URL = 'postgresql://dummy:dummy@127.0.0.1:1/dummy';

  try {
    ({ reconcileObjectPages } = await import('../src/queries/reconcile.ts'));
  } finally {
    if (previousUrl === undefined) {
      delete process.env.DB_URL;
    } else {
      process.env.DB_URL = previousUrl;
    }
  }
});
type Pages = Parameters<typeof runReconcile>[0];
type ItemOf<PageSource> = PageSource extends AsyncIterable<(infer Item)[]> ? Item : never;
type Row = ItemOf<Pages>;
const backend: NonNullable<Row['backend']> = {
  id: 'backend',
  name: 'fixture',
  kind: 's3',
  endpoint: 'http://127.0.0.1:1',
  region: 'us-east-1',
  quarantineBucket: 'quarantine',
  cleanBucket: 'clean',
  forensicBucket: null,
  credentialRef: 'dummy',
  isDefault: false,
  status: 'active',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  deletedAt: null,
};
function* pages(count: number): Generator<Row[]> {
  for (let offset = 0; offset < count; offset += 200) {
    yield Array.from({ length: Math.min(200, count - offset) }, (_unused, index) => ({
      id: String(offset + index),
      objectKey: String(offset + index),
      status: 'clean',
      backend,
      expectedEtag: null,
      sizeBytes: null,
    }));
  }
}

function* brokenPages(): Generator<Row[]> {
  yield [
    {
      id: '1',
      objectKey: 'one',
      status: 'clean',
      backend,
      expectedEtag: null,
      sizeBytes: null,
    },
  ];
  throw new Error('PAGE_FAILED');
}

function* retained(): Generator<Row[]> {
  yield [
    {
      id: 'infected',
      objectKey: 'infected',
      status: 'infected',
      backend,
      expectedEtag: null,
      sizeBytes: null,
    },
    {
      id: 'rejected',
      objectKey: 'rejected',
      status: 'rejected',
      backend,
      expectedEtag: null,
      sizeBytes: null,
    },
  ];
}

test('reuses one adapter, limits concurrency to four and retains only 1000 mismatches across pages', async () => {
  let created = 0;
  let destroyed = 0;
  let active = 0;
  let maximum = 0;
  const missing = new Error('missing');
  const result = await reconcileObjectPages(
    pages(1205),
    async () => {
      created += 1;
      return {
        async headObject() {
          active += 1;
          maximum = Math.max(maximum, active);
          await new Promise<void>((resolve) => {
            setImmediate(resolve);
          });
          active -= 1;
          throw missing;
        },
        destroy() {
          destroyed += 1;
        },
      };
    },
    (error) => error === missing,
    100,
  );
  expect(result.checked).toBe(1205);
  expect(result.mismatchCount).toBe(1205);
  expect(result.mismatches).toHaveLength(1000);
  expect(result.truncated).toBe(true);
  expect(result.storageErrorCount).toBe(0);
  expect(maximum).toBe(4);
  expect(created).toBe(1);
  expect(destroyed).toBe(1);
});

test('reports timeouts and forbidden responses as operational errors, not missing objects', async () => {
  let destroyed = 0;
  const result = await reconcileObjectPages(
    pages(3),
    async () => ({
      async headObject(location) {
        if (location.key === '0') {
          return {
            etag: 'present',
            contentLength: 10,
          };
        }
        throw new Error(location.key === '1' ? 'timeout' : 'forbidden');
      },
      destroy() {
        destroyed += 1;
      },
    }),
    () => false,
  );
  expect(result.checked).toBe(1);
  expect(result.storageErrorCount).toBe(2);
  expect(result.mismatchCount).toBe(0);
  expect(result.mismatches).toEqual([]);
  expect(destroyed).toBe(1);
});

test('destroys the cached adapter when pagination fails', async () => {
  let destroyed = 0;

  await expect(
    reconcileObjectPages(
      brokenPages(),
      async () => ({
        async headObject() {
          return {
            etag: 'ok',
            contentLength: 1,
          };
        },
        destroy() {
          destroyed += 1;
        },
      }),
      () => false,
    ),
  ).rejects.toThrow('PAGE_FAILED');
  expect(destroyed).toBe(1);
});

test('bounds operational error details and caches failed backend creation', async () => {
  let created = 0;
  const result = await reconcileObjectPages(
    pages(1205),
    async () => {
      created += 1;
      throw new Error('BACKEND_UNAVAILABLE');
    },
    () => false,
  );
  expect(created).toBe(1);
  expect(result.storageErrorCount).toBe(1205);
  expect(result.storageErrors).toHaveLength(1000);
  expect(result.checked).toBe(0);
});

test('retained infected and rejected objects remain expected in quarantine', async () => {
  const buckets: string[] = [];
  const result = await reconcileObjectPages(
    retained(),
    async () => ({
      async headObject(location) {
        buckets.push(location.bucket);
        return {
          etag: 'retained',
          contentLength: 1,
        };
      },
      destroy() {},
    }),
    () => false,
  );
  expect(result.mismatchCount).toBe(0);
  expect(buckets).toEqual(['quarantine', 'quarantine']);
});

test('reports a replaced clean object even when its size is unchanged', async () => {
  const result = await reconcileObjectPages(
    [
      [
        {
          id: 'clean-file',
          objectKey: 'clean-file',
          status: 'clean',
          backend,
          expectedEtag: 'approved',
          sizeBytes: 10,
        },
      ],
    ],
    async () => ({
      async headObject() {
        return {
          etag: 'replacement',
          contentLength: 10,
        };
      },
      destroy() {},
    }),
    () => false,
  );
  expect(result.mismatches).toMatchObject([{ observed: 'object_changed' }]);
});
