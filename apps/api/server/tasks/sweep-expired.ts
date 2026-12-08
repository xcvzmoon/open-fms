import {
  listStaleUploadFiles,
  loadUploadSessionByFileId,
  purgeExpiredSetupCodes,
  reclaimScanLeases,
} from '@open-fms/database';
import { abortFile, retireFailedScans } from '@open-fms/lifecycle';
import { defineTask } from 'nitro/task';
import { resolveUploadCredentials } from '../uploads/credentials.ts';
import { withUploadLock } from '../uploads/lock.ts';
import { resolveStorageAdapter } from '../uploads/service.ts';

export default defineTask({
  meta: {
    name: 'sweep-expired',
    description: 'Expire pending registration and uploads and recover scan leases',
  },
  async run() {
    const setupCodeCleanup = purgeExpiredSetupCodes().catch(() => null);
    const scanLeases = await reclaimScanLeases();
    const failedScans = await retireFailedScans();
    let expired = 0;
    let failed = 0;
    const cutoff = new Date();
    const budget = AbortSignal.timeout(5 * 60_000);
    let cursor: string | undefined;
    let budgetExhausted = false;
    while (!budgetExhausted) {
      // oxlint-disable-next-line no-await-in-loop -- Advance the cursor after each bounded page.
      const page = await listStaleUploadFiles(cutoff, cursor);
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
          // oxlint-disable-next-line no-await-in-loop -- Finish each locked expiration before admitting the next storage operation.
          await withUploadLock(file.id, file.callerId, async () => {
            const session = await loadUploadSessionByFileId(file.id);
            if (session?.multipartUploadId) {
              const storage = await resolveStorageAdapter(
                file.storageBackendId,
                resolveUploadCredentials(),
              );

              try {
                await storage.abortMultipartUpload({
                  bucket: storage.quarantineBucket,
                  key: file.objectKey,
                  uploadId: session.multipartUploadId,
                  abortSignal: AbortSignal.any([budget, AbortSignal.timeout(30_000)]),
                });
              } finally {
                storage.destroy();
              }
            }
            await abortFile({
              fileId: file.id,
              expectedStatus: file.status,
              expectedRowVersion: file.rowVersion,
              reason: 'upload_expired',
            });
          });
          expired += 1;
        } catch {
          failed += 1;
        }
      }
    }
    const setupCodes = await setupCodeCleanup;
    return { result: { setupCodes, scanLeases, failedScans, expired, failed, budgetExhausted } };
  },
});
