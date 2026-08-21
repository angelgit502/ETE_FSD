import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('campus_hub_token') || null);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('campus_hub_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  const isAuthenticated = !!token && !!user;
  const role = user ? user.role : 'guest';

  useEffect(() => {
    if (token) {
      localStorage.setItem('campus_hub_token', token);
    } else {
      localStorage.removeItem('campus_hub_token');
    }

    if (user) {
      localStorage.setItem('campus_hub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('campus_hub_user');
    }
  }, [token, user]);

  const login = async (email, password) => {
    const data = await authService.login({ email, password });
    const { token: jwtToken, ...userInfo } = data;
    setToken(jwtToken);
    setUser(userInfo);
    return data;
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('campus_hub_token');
    localStorage.removeItem('campus_hub_user');
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        role,
        isAuthenticated,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
