import { create } from 'zustand';
import { authService } from '../api/auth';

const USERS_STORAGE_KEY = 'aura_registered_users';
const CURRENT_USER_KEY = 'aura_current_user';

const DEFAULT_USERS = [
  {
    firstName: 'Admin',
    lastName: 'System',
    email: 'admin@gmail.com',
    password: 'admin123',
    phone: '01000000000',
    role: 'admin',
  },
];

const getStoredUsers = () => {
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    if (!users) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    return JSON.parse(users);
  } catch (error) {
    return DEFAULT_USERS;
  }
};

const saveStoredUsers = (users) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error(error);
  }
};

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  login: async (emailOrObj, passwordArg) => {
    set({ isLoading: true, error: null });

    let email = '';
    let password = '';

    if (typeof emailOrObj === 'object' && emailOrObj !== null) {
      email = emailOrObj.email || '';
      password = emailOrObj.password || '';
    } else {
      email = emailOrObj || '';
      password = passwordArg || '';
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 1. Try Strapi Backend
    try {
      const strapiRes = await authService.login({ identifier: cleanEmail, password: cleanPassword });
      if (strapiRes?.user) {
        const u = strapiRes.user;
        const userData = {
          id: u.id,
          email: u.email,
          firstName: u.firstName || u.username,
          lastName: u.lastName || '',
          name: `${u.firstName || u.username} ${u.lastName || ''}`.trim(),
          phone: u.phone || '',
          role: cleanEmail === 'admin@gmail.com' ? 'admin' : (u.role?.type || 'user'),
          availablePoints: u.availablePoints || 0,
          registeredAt: u.registeredAt || u.createdAt,
        };

        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
        set({ user: userData, isAuthenticated: true, isLoading: false, error: null });
        return userData;
      }
    } catch (e) {
      console.log('Strapi auth login attempt fallback to local:', e.message);
    }

    // 2. Fallback to Local Account
    const users = getStoredUsers();
    const foundUser = users.find(
      (u) => u.email.trim().toLowerCase() === cleanEmail
    );

    if (!foundUser) {
      const errMsg = 'This email is not registered, please create an account first';
      set({ isLoading: false, error: errMsg });
      throw new Error(errMsg);
    }

    if (foundUser.password !== cleanPassword) {
      const errMsg = 'Incorrect password';
      set({ isLoading: false, error: errMsg });
      throw new Error(errMsg);
    }

    const { password: _, ...userData } = foundUser;
    if (cleanEmail === 'admin@gmail.com') {
      userData.role = 'admin';
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    set({ user: userData, isAuthenticated: true, isLoading: false, error: null });
    return userData;
  },

  register: async (formData) => {
    set({ isLoading: true, error: null });

    const cleanEmail = formData.email?.trim().toLowerCase();
    const isSystemAdmin = cleanEmail === 'admin@gmail.com';

    // 1. Try Strapi Backend
    try {
      const strapiRes = await authService.register(formData);
      if (strapiRes?.user) {
        const u = strapiRes.user;
        const userData = {
          id: u.id,
          email: u.email,
          firstName: u.firstName || formData.firstName,
          lastName: u.lastName || formData.lastName,
          name: `${formData.firstName || ''} ${formData.lastName || ''}`.trim(),
          phone: u.phone || formData.phone,
          role: isSystemAdmin ? 'admin' : 'user',
          availablePoints: u.availablePoints || 0,
          registeredAt: new Date().toISOString(),
        };

        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
        set({ user: userData, isAuthenticated: true, isLoading: false, error: null });
        return userData;
      }
    } catch (e) {
      console.log('Strapi auth register attempt fallback to local:', e.message);
    }

    // 2. Fallback to Local Account
    const users = getStoredUsers();
    const exists = users.some(
      (u) => u.email.trim().toLowerCase() === cleanEmail
    );

    if (exists) {
      const errMsg = 'This email is already registered, you can log in directly';
      set({ isLoading: false, error: errMsg });
      throw new Error(errMsg);
    }

    const newUser = {
      id: `CUS-${Date.now().toString().slice(-4)}`,
      firstName: formData.firstName || '',
      lastName: formData.lastName || '',
      name: `${formData.firstName || ''} ${formData.lastName || ''}`.trim(),
      email: cleanEmail,
      phone: formData.phone || '',
      password: formData.password,
      role: isSystemAdmin ? 'admin' : 'user',
      ordersCount: 0,
      totalPurchases: 0,
      pointsEarned: 0,
      pointsRedeemed: 0,
      availablePoints: 0,
      wishlistCount: 0,
      addressesCount: 0,
      status: 'Active',
      registeredAt: new Date().toISOString(),
      joinedDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    saveStoredUsers(updatedUsers);

    const { password: _, ...userSession } = newUser;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
    set({ user: userSession, isAuthenticated: true, isLoading: false, unreadNotificationsCount: 1, error: null });
    return userSession;
  },

  logout: async () => {
    try {
      await authService.logout();
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch (e) {
      console.error(e);
    }
    set({ user: null, isAuthenticated: false, isLoading: false, error: null });
  },

  updateUser: (updatedFields) => {
    const currentUser = get().user;
    if (!currentUser) return;

    const newUserData = { ...currentUser, ...updatedFields };

    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUserData));
      authService.updateProfile(updatedFields).catch(() => {});
    } catch (e) {
      console.error(e);
    }

    set({ user: newUserData });
  },

  unreadNotificationsCount: 2,

  markAllNotificationsRead: () => {
    set({ unreadNotificationsCount: 0 });
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const token = localStorage.getItem('aura_jwt_token');
      if (token) {
        const me = await authService.getCurrentUser();
        if (me) {
          const userData = {
            id: me.id,
            email: me.email,
            firstName: me.firstName || me.username,
            lastName: me.lastName || '',
            name: `${me.firstName || me.username} ${me.lastName || ''}`.trim(),
            phone: me.phone || '',
            role: me.email === 'admin@gmail.com' ? 'admin' : (me.role?.type || 'user'),
            availablePoints: me.availablePoints || 0,
            registeredAt: me.registeredAt || me.createdAt,
          };
          set({ user: userData, isAuthenticated: true, isLoading: false, error: null });
          return;
        }
      }

      const stored = localStorage.getItem(CURRENT_USER_KEY);
      if (stored) {
        const userData = JSON.parse(stored);
        if (userData && typeof userData === 'object') {
          set({ user: userData, isAuthenticated: true, isLoading: false, error: null });
          return;
        }
      }
    } catch (e) {
      console.error(e);
    }
    set({ user: null, isAuthenticated: false, isLoading: false, error: null });
  },
}));
