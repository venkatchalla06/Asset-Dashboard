import { useEffect } from 'react';
import { fetchAuthSession } from '../../api/authSession';
import useAuthStore from '../../store/authStore';

/**
 * Sync Zustand user with httpOnly cookie session on load (clears stale persisted user if cookie expired).
 */
export default function AuthBootstrap() {
  useEffect(() => {
    let active = true;
    (async () => {
      const user = await fetchAuthSession();
      if (!active) return;
      if (user) useAuthStore.getState().setUserFromSession(user);
      else useAuthStore.getState().clearClientSession();
    })();
    return () => {
      active = false;
    };
  }, []);
  return null;
}
