import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

// Mock database stored in localStorage for persistence across page loads
const DEFAULT_USERS = [
  { id: '1', username: 'admin', role: 'admin', status: 'active' },
  { id: '2', username: 'client', role: 'client', status: 'active' },
  { id: '3', username: 'kamga_energy', role: 'client', status: 'active' },
  { id: '4', username: 'suspended_user', role: 'client', status: 'suspended' }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize users and restore session
  useEffect(() => {
    const storedUsers = localStorage.getItem('analyx_users');
    if (!storedUsers) {
      localStorage.setItem('analyx_users', JSON.stringify(DEFAULT_USERS));
      setUsersList(DEFAULT_USERS);
    } else {
      setUsersList(JSON.parse(storedUsers));
    }

    const savedUser = localStorage.getItem('analyx_user');
    const savedToken = localStorage.getItem('analyx_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  // Sync usersList to localStorage
  const saveUsersToStorage = (updatedList) => {
    localStorage.setItem('analyx_users', JSON.stringify(updatedList));
    setUsersList(updatedList);
  };

  // Login
  const login = (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simple password check (user + "123" is the password for the mock database)
        const found = usersList.find(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (!found) {
          reject(new Error('User not found. Try registering.'));
          return;
        }

        if (password !== `${found.username}123` && password !== 'admin123' && password !== 'client123') {
          reject(new Error('Invalid username or password.'));
          return;
        }

        if (found.status === 'suspended') {
          reject(new Error('This account has been suspended by the administrator.'));
          return;
        }

        const mockToken = `mock-jwt-token-for-${found.username}-${found.role}`;
        setUser(found);
        setToken(mockToken);
        localStorage.setItem('analyx_user', JSON.stringify(found));
        localStorage.setItem('analyx_token', mockToken);
        resolve(found);
      }, 500);
    });
  };

  // Register
  const register = (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const exists = usersList.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (exists) {
          reject(new Error('Username already exists.'));
          return;
        }

        const newUser = {
          id: String(Date.now()),
          username: username.trim(),
          role: 'client', // Defaults to client
          status: 'active'
        };

        const updated = [...usersList, newUser];
        saveUsersToStorage(updated);
        
        // Auto-login after registration
        const mockToken = `mock-jwt-token-for-${newUser.username}-${newUser.role}`;
        setUser(newUser);
        setToken(mockToken);
        localStorage.setItem('analyx_user', JSON.stringify(newUser));
        localStorage.setItem('analyx_token', mockToken);
        resolve(newUser);
      }, 500);
    });
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('analyx_user');
    localStorage.removeItem('analyx_token');
  };

  // Admin Account Actions
  const suspendUser = (userId) => {
    const updated = usersList.map(u => {
      if (u.id === userId && u.role !== 'admin') {
        const newStatus = u.status === 'active' ? 'suspended' : 'active';
        return { ...u, status: newStatus };
      }
      return u;
    });
    saveUsersToStorage(updated);
    
    // If we suspended the currently logged in user, log them out
    if (user && user.id === userId) {
      logout();
    }
  };

  const deleteUser = (userId) => {
    const updated = usersList.filter(u => u.id !== userId || u.role === 'admin');
    saveUsersToStorage(updated);
    if (user && user.id === userId) {
      logout();
    }
  };

  const createUser = (username, role) => {
    const exists = usersList.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) throw new Error('Username already exists');
    
    const newUser = {
      id: String(Date.now()),
      username,
      role,
      status: 'active'
    };
    saveUsersToStorage([...usersList, newUser]);
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      register,
      logout,
      usersList,
      suspendUser,
      deleteUser,
      createUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};
