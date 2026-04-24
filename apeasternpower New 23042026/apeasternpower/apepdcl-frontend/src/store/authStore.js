import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      setAuth(token, user) {
        set({ token, user, isAuthenticated: true });
        // Keep localStorage in sync for legacy code
        localStorage.setItem('apepdcl_token', token);
        localStorage.setItem('apepdcl_user', JSON.stringify(user));
      },

      logout() {
        set({ token: null, user: null, isAuthenticated: false });
        localStorage.removeItem('apepdcl_token');
        localStorage.removeItem('apepdcl_user');
      },

      // Hydrate from localStorage on app init (backward compat)
      hydrateFromStorage() {
        const token = localStorage.getItem('apepdcl_token');
        const userStr = localStorage.getItem('apepdcl_user');
        if (token && userStr) {
          try {
            const user = JSON.parse(userStr);
            set({ token, user, isAuthenticated: true });
          } catch {}
        }
      },

      get userType() { return get().user?.userType || null; },
      get username()  { return get().user?.username  || null; },
    }),
    {
      name: 'apepdcl-auth',
      partialize: state => ({ token: state.token, user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;
