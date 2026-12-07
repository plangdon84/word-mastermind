/**
 * Trying a request again after it failed for a reason that passes (Dev Plan
 * item 19zy): the friends list and a friend's invite used to wait for the
 * page to be shown again, so one lost answer could leave them loading.
 */

/** The waits between tries: longer each time, then every 30 seconds. */
export const RETRY_DELAYS_MS: readonly number[] = [2_000, 5_000, 10_000, 30_000];

/**
 * Runs `attempt`, and again after each failure `failed` says is worth another
 * try, waiting longer each time. The function it returns stops it: no more
 * tries, and an answer still on its way is dropped.
 */
export function keepTrying<T>(attempt: () => Promise<T>, { done, failed }: {
  done: (value: T) => void;
  /** Handles a failure, answering whether to try again. */
  failed: (error: unknown) => boolean;
}): () => void {
  let live = true;
  let tries = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const run = () => {
    attempt().then((value) => {
      if (live) done(value);
    }, (error: unknown) => {
      if (!live || !failed(error)) return;
      timer = setTimeout(run, RETRY_DELAYS_MS[Math.min(tries++, RETRY_DELAYS_MS.length - 1)]);
    });
  };
  run();
  return () => {
    live = false;
    clearTimeout(timer);
  };
}
