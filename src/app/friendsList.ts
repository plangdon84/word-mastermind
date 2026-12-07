import { useEffect, useRef, useState } from 'preact/hooks';
import type { ApiIdentity } from './apiIdentity';
import { friendsApi, FriendsApiError, type FriendsList } from './friendsApi';
import { keepTrying } from './retry';

/** A failure that may pass if tried again: a lost connection, a busy server or a server error. */
export const passingFailure = (e: unknown): boolean =>
  !(e instanceof FriendsApiError) || e.code === 'unreachable' || e.status === 429 || e.status >= 500;

/**
 * Your friends list from the server, loaded once `identity` is signed in,
 * and again whenever you come back to the page; a load that fails for a
 * passing reason is tried again (Dev Plan item 19zy). Null until it arrives,
 * or without a session.
 */
export function useFriendsList(apiUrl: string | null, identity: ApiIdentity): [FriendsList | null, (list: FriendsList) => void] {
  const [list, setListState] = useState<FriendsList | null>(null);
  /** Bumped by each change's answer, so a look that set out before it can't put back the older list. */
  const changes = useRef(0);
  const setList = (next: FriendsList) => {
    changes.current++;
    setListState(next);
  };
  useEffect(() => {
    if (!apiUrl || !identity.token) {
      setListState(null);
      return;
    }
    const api = friendsApi(apiUrl, identity);
    let stop = () => {};
    const look = () => {
      stop();
      const before = changes.current;
      stop = keepTrying(() => api.list(), {
        done: (l) => {
          if (changes.current === before) setListState(l);
        },
        failed: passingFailure,
      });
    };
    look();
    const onVisible = () => {
      if (document.visibilityState === 'visible') look();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [apiUrl, identity]);
  return [list, setList];
}
