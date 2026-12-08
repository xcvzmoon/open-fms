export function closeBody<Chunk>(
  body: ReadableStream<Chunk>,
  close: () => void,
): ReadableStream<Chunk> {
  const reader = body.getReader();
  let closed = false;
  function finish(): void {
    if (!closed) {
      closed = true;
      reader.releaseLock();
      close();
    }
  }
  return new ReadableStream<Chunk>(
    {
      async pull(controller): Promise<void> {
        try {
          const result = await reader.read();
          if (closed) {
            return;
          }
          if (result.done) {
            controller.close();
            finish();
          } else {
            controller.enqueue(result.value);
          }
        } catch (error) {
          controller.error(error);
          finish();
        }
      },
      async cancel(reason): Promise<void> {
        try {
          await reader.cancel(reason);
        } finally {
          finish();
        }
      },
    },
    { highWaterMark: 0 },
  );
}
