import { listPurgeableFiles, loadUploadSessionByFileId } from '@open-fms/database';
import { purgeFile } from '@open-fms/lifecycle';
import { defineTask } from 'nitro/task';
import { resolveUploadCredentials } from '../uploads/credentials.ts';
import { resolveStorageAdapter } from '../uploads/service.ts';

export default defineTask({
  meta: {
    name: 'sweep-purge',
    description: 'Tombstone due files, remove storage copies and release accounted quota',
  },
  async run() {
    let purged = 0;
    let failed = 0;
    const cutoff = new Date();
    const budget = AbortSignal.timeout(5 * 60_000);
    let cursor: string | undefined;
    let budgetExhausted = false;
    while (!budgetExhausted) {
      // oxlint-disable-next-line no-await-in-loop -- Advance the cursor after each bounded page.
      const page = await listPurgeableFiles(cutoff, cursor);
      if (page.length === 0) {
        break;
      }
      for (const file of page) {
        if (budget.aborted) {
          budgetExhausted = true;
          break;
        }
        cursor = file.id;

        try {
          // oxlint-disable-next-line no-await-in-loop -- Complete each purge and close its adapter before starting another file.
          const storage = await resolveStorageAdapter(
            file.storageBackendId,
            resolveUploadCredentials(),
          );

          try {
            // oxlint-disable-next-line no-await-in-loop -- Complete each purge and close its adapter before starting another file.
            const session = await loadUploadSessionByFileId(file.id);
            if (session?.multipartUploadId) {
              // oxlint-disable-next-line no-await-in-loop -- Abort the upload before purging its file.
              await storage.abortMultipartUpload({
                bucket: storage.quarantineBucket,
                key: file.objectKey,
                uploadId: session.multipartUploadId,
                abortSignal: AbortSignal.any([budget, AbortSignal.timeout(30_000)]),
              });
            }
            // oxlint-disable-next-line no-await-in-loop -- Complete each purge and close its adapter before starting another file.
            await purgeFile({
              fileId: file.id,
              expectedStatus: file.status,
              expectedRowVersion: file.rowVersion,
              storage,
              cleanBucket: storage.cleanBucket,
              quarantineBucket: storage.quarantineBucket,
              forensicBucket: storage.forensicBucket,
              abortSignal: AbortSignal.any([budget, AbortSignal.timeout(30_000)]),
            });
            purged += 1;
          } finally {
            storage.destroy();
          }
        } catch {
          failed += 1;
        }
      }
    }
    return { result: { purged, failed, budgetExhausted } };
  },
});
