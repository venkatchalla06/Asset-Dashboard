import axiosInstance from './axiosInstance';

/**
 * Load current user via httpOnly JWT cookie (or dev Bearer if ever set server-side).
 */
export async function fetchAuthSession() {
  try {
    const { data } = await axiosInstance.get('/auth/session');
    if (data?.success && data?.user) return data.user;
    return null;
  } catch {
    return null;
  }
}

export async function logoutRemote() {
  try {
    await axiosInstance.post('/auth/logout', {});
  } catch {
    /* ignore network errors on sign-out */
  }
}
