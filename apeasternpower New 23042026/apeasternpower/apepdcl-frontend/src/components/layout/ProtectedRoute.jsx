import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute({ allowedTypes = [], redirectTo = '/login' }) {
  const token = localStorage.getItem('apepdcl_token');
  const user = (() => {
    try { return JSON.parse(localStorage.getItem('apepdcl_user')); }
    catch { return null; }
  })();

  if (!token || !user) {
    return <Navigate to={redirectTo} replace />;
  }

  // Check token expiry (JWT payload is base64 encoded)
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.exp && Date.now() / 1000 > payload.exp) {
      localStorage.removeItem('apepdcl_token');
      localStorage.removeItem('apepdcl_user');
      return <Navigate to={redirectTo} replace />;
    }
  } catch {
    return <Navigate to={redirectTo} replace />;
  }

  // Check user type if restricted
  if (allowedTypes.length > 0 && !allowedTypes.includes(user.userType)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
