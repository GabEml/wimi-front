import { useCallback } from 'react';
import { fetchClient } from '../../services/api/client';
import type { User } from '../types';
import { useAppContext } from '../../context/AppContext';

interface LoginPayload {
  email: string;
  password: string;
}

export const useAuth = () => {
  const { user, setUser } = useAppContext();

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    // Authentification avec email et mot de passe
    const users: User[] = await fetchClient(`/users?email=${email}&password=${password}`);

    if (!users.length) {
      throw new Error('Invalid email or password');
    }

    setUser(users[0]);
    return users[0];
  }, [setUser]);

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  return {
    user,
    isAuthenticated: !!user,
    login,
    logout,
  };
};