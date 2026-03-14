import React, { createContext, useContext, useState, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ep_user')); } catch { return null; }
  });

  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('ep_token', data.token);
    localStorage.setItem('ep_user', JSON.stringify(data));
    api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    setUser(data);
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    await api.post('/auth/register', payload);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('ep_token');
    localStorage.removeItem('ep_user');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  }, []);

  const isAdmin      = user?.role === 'ADMIN';
  const isOrganizer  = user?.role === 'ORGANIZER' || isAdmin;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin, isOrganizer }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
