export class DownloadRangeError extends Error {
  public constructor() {
    super('DOWNLOAD_RANGE_INVALID');
    this.name = 'DownloadRangeError';
  }
}

export function validateDownloadRange(range: string | undefined): string | undefined {
  if (range === undefined) {
    return undefined;
  }
  const match = /^bytes=(?<start>\d{1,16})?-(?<end>\d{1,16})?$/u.exec(range);
  const bounds = match?.groups;
  if (!bounds || match[0] !== range || (!bounds.start && !bounds.end)) {
    throw new DownloadRangeError();
  }
  const start = bounds.start ? Number(bounds.start) : undefined;
  const end = bounds.end ? Number(bounds.end) : undefined;
  if (
    (start !== undefined && !Number.isSafeInteger(start)) ||
    (end !== undefined && !Number.isSafeInteger(end)) ||
    (start !== undefined && end !== undefined && start > end) ||
    (start === undefined && end === 0)
  ) {
    throw new DownloadRangeError();
  }
  return range;
}

export function downloadDisposition(filename: string): string {
  // oxlint-disable-next-line no-control-regex -- Strip HTTP control characters from filenames.
  const safe = filename.replaceAll(/[\u0000-\u001F\u007F/\\]/gu, '_').toWellFormed();
  const fallback = safe.replaceAll(/[^\u0020-\u007E]|["\\]/gu, '_');
  const encoded = encodeURIComponent(safe).replaceAll(
    /[!'()*]/gu,
    (character) => `%${(character.codePointAt(0) ?? 0).toString(16).toUpperCase()}`,
  );
  return `attachment; filename="${fallback}"; filename*=UTF-8''${encoded}`;
}
