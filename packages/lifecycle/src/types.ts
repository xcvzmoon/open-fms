import type { ObjectLocation } from '@open-fms/storage';

export type LifecycleStorage = {
  copyObject: (input: {
    sourceBucket: string;
    sourceKey: string;
    destinationBucket: string;
    destinationKey: string;
    sourceEtag?: string;
  }) => Promise<{ etag: string }>;
  headObject: (location: ObjectLocation) => Promise<{
    etag: string;
    contentLength: number;
  }>;
  deleteObject: (
    location: ObjectLocation & { abortSignal?: AbortSignal | undefined },
  ) => Promise<void>;
};

export type QuotaSnapshot = {
  bytesReserved: number;
  bytesUsed: number;
  fileCount: number;
};

export type LifecycleErrorCode =
  | 'FILE_NOT_FOUND'
  | 'FILE_TRANSITION_INVALID'
  | 'FILE_ROW_VERSION_CONFLICT'
  | 'FILE_NOT_DOWNLOADABLE'
  | 'QUOTA_EXCEEDED'
  | 'STORAGE_SEAL_MISMATCH'
  | 'STORAGE_PROMOTE_MISMATCH'
  | 'LIFECYCLE_FAILED'
  | 'UPLOAD_SIZE_MISMATCH'
  | 'UPLOAD_SESSION_INVALID'
  | 'UPLOAD_BUSY'
  | 'UPLOAD_TYPE_NOT_ALLOWED'
  | 'UPLOAD_LIMIT_INVALID'
  | 'CALLER_NOT_ACTIVE'
  | 'SCAN_LEASE_LOST';

export type LifecycleFailure = {
  code: LifecycleErrorCode;
};

export class LifecycleError extends Error {
  public readonly code: LifecycleErrorCode;

  public constructor(code: LifecycleErrorCode) {
    super(code);
    this.name = 'LifecycleError';
    this.code = code;
  }
}

export function toLifecycleFailure(error: Error): LifecycleFailure {
  if (error instanceof LifecycleError) {
    return { code: error.code };
  }
  return { code: 'LIFECYCLE_FAILED' };
}
