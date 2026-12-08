import { closeDatabase } from '@open-fms/database';
import { parseWorkerConfig } from './config.ts';
import { runScanWorker } from './worker.ts';

const controller = new AbortController();
const activeJob = new AbortController();
let drainTimer: ReturnType<typeof setTimeout> | undefined;

function stop(): void {
  controller.abort();
  drainTimer ??= setTimeout(() => {
    activeJob.abort();
  }, 10_000);
  drainTimer.unref();
}

process.once('SIGTERM', stop);
process.once('SIGINT', stop);

try {
  await runScanWorker(parseWorkerConfig(process.env), controller.signal, activeJob.signal);
} catch {
  console.error('SCAN_WORKER_FAILED');
  process.exitCode = 1;
} finally {
  clearTimeout(drainTimer);
  controller.abort();
  process.removeListener('SIGTERM', stop);
  process.removeListener('SIGINT', stop);
  await closeDatabase();
}
