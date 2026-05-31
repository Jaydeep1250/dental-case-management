import { api } from './axiosInstance';
import {
  ApiResponse,
  DentalCase,
  CreateCaseInput,
  UpdateCaseInput,
  PaginatedResponse,
  CaseFilters,
} from '../types';

export const casesApi = {
  getAll: async (filters: CaseFilters) => {
    const params: Record<string, string | number> = {};
    if (filters.page) params.page = filters.page;
    if (filters.limit) params.limit = filters.limit;
    if (filters.search) params.search = filters.search;
    if (filters.status) params.status = filters.status;
    if (filters.sortBy) params.sortBy = filters.sortBy;
    if (filters.sortOrder) params.sortOrder = filters.sortOrder;

    const res = await api.get<ApiResponse<PaginatedResponse<DentalCase>>>('/cases', { params });
    return res.data.data!;
  },

  getById: async (id: string) => {
    const res = await api.get<ApiResponse<DentalCase>>(`/cases/${id}`);
    return res.data.data!;
  },

  create: async (data: CreateCaseInput) => {
    const res = await api.post<ApiResponse<DentalCase>>('/cases', data);
    return res.data.data!;
  },

  update: async (id: string, data: UpdateCaseInput) => {
    const res = await api.put<ApiResponse<DentalCase>>(`/cases/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string) => {
    await api.delete(`/cases/${id}`);
  },
};
