import { api } from './axiosInstance';
import { ApiResponse, User } from '../types';

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export const authApi = {
  register: async (data: { name: string; email: string; password: string }) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return res.data.data!;
  },

  login: async (data: { email: string; password: string }) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return res.data.data!;
  },

  // Exchange a stored refresh token for a new token pair
  refresh: async (refreshToken: string) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/refresh', { refreshToken });
    return res.data.data!;
  },

  // Revoke refresh token on the server (best-effort — fire and forget on logout)
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore — token may already be expired; local cleanup still happens
    }
  },
};
