import { create } from 'zustand';
import { authService } from '../api/auth';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start true for initial check

  login: async (credentials) => {
    try {
      set({ isLoading: true });
      const data = await authService.login(credentials);
      // Assuming the backend returns the user object directly, or inside data.user
      const userData = data.user || data; 
      set({ user: userData, isAuthenticated: true, isLoading: false });
      return userData;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (userData) => {
    try {
      set({ isLoading: true });
      const data = await authService.register(userData);
      // Assuming register auto-logs in and returns user
      const user = data.user || data;
      set({ user: user, isAuthenticated: true, isLoading: false });
      return user;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      set({ isLoading: true });
      await authService.logout();
      set({ user: null, isAuthenticated: false, isLoading: false });
    } catch (error) {
      // Even if backend fails, clear frontend state
      set({ user: null, isAuthenticated: false, isLoading: false });
      throw error;
    }
  },

  checkAuth: async () => {
    try {
      set({ isLoading: true });
      const data = await authService.getCurrentUser();
      const userData = data?.user || data;
      
      // Strict validation: Must be an object, not a string, not null
      if (userData && typeof userData === 'object' && !Array.isArray(userData)) {
        set({ user: userData, isAuthenticated: true, isLoading: false });
      } else {
        throw new Error('Invalid user data received');
      }
    } catch (error) {
      // 401 Unauthorized means not logged in
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  }
}));
