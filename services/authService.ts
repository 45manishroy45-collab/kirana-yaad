import { User } from '../types';

const USERS_KEY = 'ky_users_storage_v1';
const SESSION_KEY = 'ky_session_v1';

// The object stored in our "user database"
interface StoredUser {
  password: string;
  displayName?: string;
  nickname?: string;
  profilePhoto?: string; // Added field for persistence
}

// --- User Database (Simulated) ---

const getUsers = (): Record<string, StoredUser> => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : {};
  } catch {
    return {};
  }
};

const saveUsers = (users: Record<string, StoredUser>) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// --- API-like Functions ---

export const register = (email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      const lowerCaseEmail = email.toLowerCase();
      if (users[lowerCaseEmail]) {
        return reject(new Error('Email already exists.'));
      }
      
      const displayName = email.split('@')[0]; // Default display name
      users[lowerCaseEmail] = { password, displayName };
      saveUsers(users);

      const newUser: User = { email, displayName };
      localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      resolve(newUser);
    }, 500);
  });
};

export const login = (email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      const lowerCaseEmail = email.toLowerCase();
      const storedUser = users[lowerCaseEmail];

      if (storedUser && storedUser.password === password) {
        const user: User = {
          email: lowerCaseEmail,
          displayName: storedUser.displayName,
          nickname: storedUser.nickname,
          profilePhoto: storedUser.profilePhoto, // Load photo on login
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        resolve(user);
      } else {
        reject(new Error('Invalid email or password.'));
      }
    }, 500);
  });
};

export const updateUserProfile = (updatedUser: User): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const users = getUsers();
      const lowerCaseEmail = updatedUser.email.toLowerCase();
      
      if (users[lowerCaseEmail]) {
        users[lowerCaseEmail].displayName = updatedUser.displayName;
        users[lowerCaseEmail].nickname = updatedUser.nickname;
        users[lowerCaseEmail].profilePhoto = updatedUser.profilePhoto; // Save photo
        saveUsers(users);
      }

      // Also update the currently active session
      localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
      
      resolve(updatedUser);
    }, 300);
  });
};


export const logout = (): void => {
  localStorage.removeItem(SESSION_KEY);
};

export const getCurrentUser = (): User | null => {
  try {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  } catch {
    return null;
  }
};
