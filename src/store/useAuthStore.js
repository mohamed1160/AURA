import { create } from 'zustand';

const USERS_STORAGE_KEY = 'aura_registered_users';
const CURRENT_USER_KEY = 'aura_current_user';

// Default initial accounts (Includes Admin)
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
    console.error('Error reading registered users from localStorage:', error);
    return DEFAULT_USERS;
  }
};

const saveStoredUsers = (users) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving registered users to localStorage:', error);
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

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getStoredUsers();
        const foundUser = users.find(
          (u) => u.email.trim().toLowerCase() === cleanEmail
        );

        if (!foundUser) {
          const errMsg = 'This email is not registered, please create an account first';
          set({ isLoading: false, error: errMsg });
          reject(new Error(errMsg));
          return;
        }

        if (foundUser.password !== cleanPassword) {
          const errMsg = 'Incorrect password';
          set({ isLoading: false, error: errMsg });
          reject(new Error(errMsg));
          return;
        }

        // Login successful
        const { password: _, ...userData } = foundUser;
        if (cleanEmail === 'admin@gmail.com') {
          userData.role = 'admin';
        }

        try {
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
        } catch (e) {
          console.error(e);
        }

        set({ user: userData, isAuthenticated: true, isLoading: false, error: null });
        resolve(userData);
      }, 300);
    });
  },

  register: async (formData) => {
    set({ isLoading: true, error: null });

    const cleanEmail = formData.email?.trim().toLowerCase();

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getStoredUsers();

        const exists = users.some(
          (u) => u.email.trim().toLowerCase() === cleanEmail
        );

        if (exists) {
          const errMsg = 'This email is already registered, you can log in directly';
          set({ isLoading: false, error: errMsg });
          reject(new Error(errMsg));
          return;
        }

        const isSystemAdmin = cleanEmail === 'admin@gmail.com';
        const newUser = {
          firstName: formData.firstName || '',
          lastName: formData.lastName || '',
          email: cleanEmail,
          phone: formData.phone || '',
          password: formData.password,
          role: isSystemAdmin ? 'admin' : 'user',
          createdAt: new Date().toISOString(),
        };

        const updatedUsers = [...users, newUser];
        saveStoredUsers(updatedUsers);

        const { password: _, ...userSession } = newUser;

        try {
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
        } catch (e) {
          console.error(e);
        }

        set({ user: userSession, isAuthenticated: true, isLoading: false, error: null });
        resolve(userSession);
      }, 300);
    });
  },

  logout: async () => {
    try {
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
    } catch (e) {
      console.error(e);
    }

    try {
      const users = getStoredUsers();
      const updatedUsers = users.map((u) => {
        if (u.email?.trim().toLowerCase() === currentUser.email?.trim().toLowerCase()) {
          return { ...u, ...updatedFields };
        }
        return u;
      });
      saveStoredUsers(updatedUsers);
    } catch (e) {
      console.error(e);
    }

    set({ user: newUserData });
  },

  unreadNotificationsCount: (() => {
    try {
      const stored = localStorage.getItem('aura_unread_notifications');
      return stored !== null ? parseInt(stored, 10) : 2;
    } catch {
      return 2;
    }
  })(),

  markAllNotificationsRead: () => {
    try {
      localStorage.setItem('aura_unread_notifications', '0');
    } catch (e) {
      console.error(e);
    }
    set({ unreadNotificationsCount: 0 });
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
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
