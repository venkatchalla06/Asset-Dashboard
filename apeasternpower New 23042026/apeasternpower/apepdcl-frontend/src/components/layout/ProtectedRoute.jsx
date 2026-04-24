import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import useAuthStore from '../../store/authStore';

/**
 * Validates session against GET /api/auth/session (httpOnly cookie).
 * Legacy localStorage tokens are ignored.
 */
export default function ProtectedRoute({ allowedTypes = [], redirectTo = '/login' }) {
  const [phase, setPhase] = useState('loading'); // loading | ok | fail | forbidden

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await axiosInstance.get('/auth/session');
        if (cancelled) return;
        if (!data?.success || !data?.user) {
          useAuthStore.getState().clearClientSession();
          setPhase('fail');
          return;
        }
        useAuthStore.getState().setUserFromSession(data.user);
        if (allowedTypes.length > 0 && !allowedTypes.includes(data.user.userType)) {
          setPhase('forbidden');
          return;
        }
        setPhase('ok');
      } catch {
        if (!cancelled) {
          useAuthStore.getState().clearClientSession();
          setPhase('fail');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [allowedTypes.join(',')]);

  if (phase === 'loading') {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-neutral-500 text-sm">
        Checking session…
      </div>
    );
  }

  if (phase === 'fail') {
    return <Navigate to={redirectTo} replace />;
  }

  if (phase === 'forbidden') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
