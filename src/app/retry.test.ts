import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FriendsApiError } from './friendsApi';
import { passingFailure } from './friendsList';
import { keepTrying, RETRY_DELAYS_MS } from './retry';

describe('keepTrying (Dev Plan item 19zy)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  /** An attempt that fails `failures` times, then answers 'ok'. */
  const flaky = (failures: number) => vi.fn(() => (failures-- > 0 ? Promise.reject(new Error('lost')) : Promise.resolve('ok')));

  it('tries again after each passing failure, waiting longer each time, until it works', async () => {
    const attempt = flaky(5);
    const done = vi.fn();
    keepTrying(attempt, { done, failed: () => true });
    await vi.advanceTimersByTimeAsync(0);
    expect(attempt).toHaveBeenCalledTimes(1);
    // 2, 5, 10, then 30 seconds, and 30 again.
    for (const [i, wait] of [...RETRY_DELAYS_MS, 30_000].entries()) {
      await vi.advanceTimersByTimeAsync(wait - 1);
      expect(attempt).toHaveBeenCalledTimes(i + 1);
      await vi.advanceTimersByTimeAsync(1);
      expect(attempt).toHaveBeenCalledTimes(i + 2);
    }
    expect(done).toHaveBeenCalledExactlyOnceWith('ok');
    await vi.advanceTimersByTimeAsync(60_000);
    expect(attempt).toHaveBeenCalledTimes(6);
  });

  it('stops at a failure that would happen again', async () => {
    const attempt = flaky(1);
    const failed = vi.fn(() => false);
    const done = vi.fn();
    keepTrying(attempt, { done, failed });
    await vi.advanceTimersByTimeAsync(60_000);
    expect(attempt).toHaveBeenCalledTimes(1);
    expect(failed).toHaveBeenCalledOnce();
    expect(done).not.toHaveBeenCalled();
  });

  it('once stopped, tries no more and drops an answer on its way', async () => {
    let answer: (value: string) => void = () => {};
    const done = vi.fn();
    const stop = keepTrying(() => new Promise<string>((resolve) => { answer = resolve; }), { done, failed: () => true });
    stop();
    answer('late');
    await vi.advanceTimersByTimeAsync(0);
    expect(done).not.toHaveBeenCalled();

    const attempt = flaky(1);
    const stopRetry = keepTrying(attempt, { done, failed: () => true });
    await vi.advanceTimersByTimeAsync(0);
    stopRetry();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(attempt).toHaveBeenCalledTimes(1);
    expect(done).not.toHaveBeenCalled();
  });
});

describe('passingFailure', () => {
  it('is a lost connection, a busy server or a server error, never a refusal', () => {
    expect(passingFailure(new FriendsApiError('unreachable', 0))).toBe(true);
    expect(passingFailure(new FriendsApiError('too-many-requests', 429))).toBe(true);
    expect(passingFailure(new FriendsApiError('bad-request', 503))).toBe(true);
    expect(passingFailure(new Error('surprise'))).toBe(true);
    expect(passingFailure(new FriendsApiError('not-found', 404))).toBe(false);
    expect(passingFailure(new FriendsApiError('signed-out', 401))).toBe(false);
  });
});
