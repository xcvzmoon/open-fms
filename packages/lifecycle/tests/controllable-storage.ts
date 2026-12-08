import type { LifecycleStorage } from '../src/types.ts';

type CopyRecord = {
  sourceBucket: string;
  sourceKey: string;
  destinationBucket: string;
  destinationKey: string;
};

type DeleteRecord = {
  bucket: string;
  key: string;
};

type StoredObject = {
  etag: string;
  contentLength: number;
};

export type ControllableStorage = LifecycleStorage & {
  copies: CopyRecord[];
  deletes: DeleteRecord[];
  failNextCopy: Error | null;
  failNextHead: Error | null;
  failNextDelete: Error | null;
  seedObject: (
    location: {
      bucket: string;
      key: string;
    },
    object: StoredObject,
  ) => void;
  objects: Map<string, StoredObject>;
};

function objectKey(location: DeleteRecord): string {
  return `${location.bucket}/${location.key}`;
}

export function createControllableStorage(): ControllableStorage {
  const objects = new Map<string, StoredObject>();
  const copies: CopyRecord[] = [];
  const deletes: DeleteRecord[] = [];
  let failNextCopy: Error | null = null;
  let failNextHead: Error | null = null;

  const storage: ControllableStorage = {
    failNextDelete: null,
    copies,
    deletes,
    objects,
    get failNextCopy() {
      return failNextCopy;
    },
    set failNextCopy(error: Error | null) {
      failNextCopy = error;
    },
    get failNextHead() {
      return failNextHead;
    },
    set failNextHead(error: Error | null) {
      failNextHead = error;
    },
    seedObject(location, object) {
      objects.set(objectKey(location), object);
    },
    async copyObject(input) {
      copies.push(input);
      if (failNextCopy) {
        const error = failNextCopy;
        failNextCopy = null;
        throw error;
      }
      const source = objects.get(
        objectKey({
          bucket: input.sourceBucket,
          key: input.sourceKey,
        }),
      );
      if (input.sourceEtag && source?.etag !== input.sourceEtag) {
        throw new Error('STORAGE_PROMOTE_MISMATCH');
      }
      const etag = source?.etag ?? 'copied-etag';
      objects.set(
        objectKey({
          bucket: input.destinationBucket,
          key: input.destinationKey,
        }),
        {
          etag,
          contentLength: source?.contentLength ?? 0,
        },
      );
      return { etag };
    },
    async headObject(location) {
      if (failNextHead) {
        const error = failNextHead;
        failNextHead = null;
        throw error;
      }
      const object = objects.get(objectKey(location));
      if (!object) {
        throw new Error('CONTROLLABLE_STORAGE_MISSING_OBJECT');
      }
      return {
        etag: object.etag,
        contentLength: object.contentLength,
        contentType: undefined,
        lastModified: undefined,
      };
    },
    async deleteObject(location) {
      deletes.push(location);
      if (storage.failNextDelete) {
        const error = storage.failNextDelete;
        storage.failNextDelete = null;
        throw error;
      }
      objects.delete(objectKey(location));
    },
  };

  return storage;
}
