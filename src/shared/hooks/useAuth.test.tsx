import { renderHook, act } from '@testing-library/react';
import { useAuth } from './useAuth';
import { AppProvider } from '../../context/AppContext';
import React from 'react';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AppProvider>{children}</AppProvider>
);

describe('useAuth', () => {
  it('devrait initialiser avec un utilisateur nul', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('devrait connecter un utilisateur avec des identifiants valides', async () => {
    const mockUser = { id: 1, email: 'john@example.com', firstName: 'John' };
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([mockUser]),
    });

    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      await result.current.login({ email: 'john@example.com', password: 'password123' });
    });

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });
});