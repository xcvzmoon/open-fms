import { client } from '../client.ts';

let active: Promise<void> | undefined;

export async function pingDatabase(): Promise<void> {
  active ??= new Promise<void>((resolve, reject) => {
    const query = client`SELECT 1`.execute();
    const timer = setTimeout(() => {
      reject(new Error('DATABASE_READINESS_TIMEOUT'));
      query.cancel();
    }, 1000);

    void query
      .then(() => {
        resolve();
      }, reject)
      .then(() => {
        clearTimeout(timer);
        active = undefined;
      });
  });

  return active;
}
