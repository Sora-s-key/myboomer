'use client';

import { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { User } from '@/lib/types';
import { getUser, logoutUser as serverLogout } from '@/lib/actions';
import { mockUsers } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updatedUser: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_ID_KEY = 'vortex-chat-user-id';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUserId = localStorage.getItem(USER_ID_KEY);
    if (storedUserId) {
      getUser(storedUserId).then((userData) => {
        if (userData) {
          setUser(userData);
        } else {
          localStorage.removeItem(USER_ID_KEY);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (userId: string) => {
    setLoading(true);
    const userData = await getUser(userId);
    if (userData) {
      setUser(userData);
      localStorage.setItem(USER_ID_KEY, userId);
    }
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    if (user) {
      await serverLogout(user.id);
      setUser(null);
      localStorage.removeItem(USER_ID_KEY);
    }
  }, [user]);
  
  const updateUser = useCallback((updatedData: Partial<User>) => {
    setUser(currentUser => currentUser ? { ...currentUser, ...updatedData } : null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
