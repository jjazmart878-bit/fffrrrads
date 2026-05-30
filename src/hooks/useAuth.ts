import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginUser, registerUser, fetchProfile, logout as logoutAction } from '@/store/slices/authSlice';
import { authService } from '@/services/authService';
import type { RootState, AppDispatch } from '@/store';
import type { User } from '@/types';

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated, loading, error } = useSelector((state: RootState) => state.auth);

  const login = useCallback(
    async (email: string, password: string) => {
      return dispatch(loginUser({ email, password })).unwrap();
    },
    [dispatch]
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      return dispatch(registerUser({ name, email, password })).unwrap();
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    dispatch(logoutAction());
    authService.logout().catch(() => {});
  }, [dispatch]);

  const updateProfile = useCallback(
    async (data: Partial<User>) => {
      const updatedUser = await authService.updateProfile(data);
      await dispatch(fetchProfile());
      return updatedUser;
    },
    [dispatch]
  );

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
  };
}
