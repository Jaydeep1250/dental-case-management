import { api } from './axiosInstance';
import { ApiResponse, DashboardStats } from '../types';

export const dashboardApi = {
  getStats: async () => {
    const res = await api.get<ApiResponse<DashboardStats>>('/dashboard/stats');
    return res.data.data!;
  },
};
