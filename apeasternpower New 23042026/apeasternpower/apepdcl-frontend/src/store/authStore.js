import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const LEGACY_TOKEN = 'apepdcl_token';
const LEGACY_USER = 'apepdcl_user';

function clearLegacyAuthKeys() {
  try {
    localStorage.removeItem(LEGACY_TOKEN);
    localStorage.removeItem(LEGACY_USER);
  } catch {
    /* ignore */
  }
}

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      /** Call after successful login — JWT lives in httpOnly cookie only. */
      setUserFromSession(user) {
        clearLegacyAuthKeys();
        set({ user, isAuthenticated: !!user });
      },

      clearClientSession() {
        clearLegacyAuthKeys();
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'apepdcl-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;
