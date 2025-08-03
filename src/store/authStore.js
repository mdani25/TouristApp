import { create } from 'zustand';
import AuthService from '../modules/auth/AuthService';

export const useAuthStore = create((set, get) => ({
  user: null,
  loading: false,
  isAuthenticated: false,

  // Login
  login: async (email, password) => {
    set({ loading: true });
    try {
      // Demo/Testing credentials - remove in production
      if (email === 'demo@touristapp.com' && password === 'demo123') {
        const demoUser = {
          uid: 'demo-user-123',
          email: 'demo@touristapp.com',
          displayName: 'Demo User',
        };
        set({ user: demoUser, isAuthenticated: true, loading: false });
        return demoUser;
      }
      
      // Regular Firebase authentication
      const user = await AuthService.loginWithEmail(email, password);
      set({ user, isAuthenticated: true, loading: false });
      return user;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Sign up
  signUp: async (email, password, fullName) => {
    set({ loading: true });
    try {
      const user = await AuthService.signUpWithEmail(email, password, fullName);
      set({ user, isAuthenticated: true, loading: false });
      return user;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Logout
  logout: async () => {
    set({ loading: true });
    try {
      await AuthService.logout();
      set({ user: null, isAuthenticated: false, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Check authentication status
  checkAuth: async () => {
    set({ loading: true });
    try {
      const isAuth = await AuthService.isAuthenticated();
      const currentUser = AuthService.getCurrentUser();
      set({ 
        isAuthenticated: isAuth, 
        user: currentUser, 
        loading: false 
      });
    } catch (error) {
      set({ isAuthenticated: false, user: null, loading: false });
    }
  },

  // Set user
  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },

  // Reset password
  resetPassword: async (email) => {
    try {
      await AuthService.resetPassword(email);
    } catch (error) {
      throw error;
    }
  },
}));
