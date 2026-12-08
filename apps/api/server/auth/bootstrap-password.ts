import type { Readable } from 'node:stream';
import { createInterface } from 'node:readline';

export async function readBootstrapPassword(input: Readable): Promise<string> {
  const lines = createInterface({
    input,
    terminal: false,
    crlfDelay: Infinity,
  });

  try {
    const { done, value: line } = await lines[Symbol.asyncIterator]().next();
    if (done) {
      throw new Error('BOOTSTRAP_PASSWORD_REQUIRED');
    }
    if (line.length < 12 || line.length > 128) {
      throw new Error('BOOTSTRAP_PASSWORD_LENGTH_INVALID');
    }
    return line;
  } finally {
    lines.close();
  }
}
