import api from './api';
import type { ApiResponse, User, LoginInput, RegisterInput } from '@/types';

export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', { email, password });
    return data.data;
  },

  async register(name: string, email: string, password: string) {
    const payload: RegisterInput = { name, email, password, passwordConfirmation: password };
    const { data } = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/register', payload);
    return data.data;
  },

  async logout() {
    await api.post('/auth/logout');
  },

  async forgotPassword(email: string) {
    const { data } = await api.post<ApiResponse<null>>('/auth/forgot-password', { email });
    return data;
  },

  async resetPassword(token: string, password: string) {
    const { data } = await api.post<ApiResponse<null>>('/auth/reset-password', { token, password });
    return data;
  },

  async verifyEmail(token: string) {
    const { data } = await api.post<ApiResponse<null>>('/auth/verify-email', { token });
    return data;
  },

  async getProfile() {
    const { data } = await api.get<ApiResponse<User>>('/auth/profile');
    return data.data;
  },

  async updateProfile(profileData: Partial<User>) {
    const { data } = await api.put<ApiResponse<User>>('/auth/profile', profileData);
    return data.data;
  },
};
