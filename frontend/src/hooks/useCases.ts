import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { casesApi } from '../api/cases.api';
import { CaseFilters, CreateCaseInput, UpdateCaseInput } from '../types';

export const CASES_QUERY_KEY = 'cases';

export const useCases = (filters: CaseFilters) => {
  return useQuery({
    queryKey: [CASES_QUERY_KEY, filters],
    queryFn: () => casesApi.getAll(filters),
    placeholderData: (prev) => prev,
  });
};

export const useCase = (id: string) => {
  return useQuery({
    queryKey: [CASES_QUERY_KEY, id],
    queryFn: () => casesApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateCase = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateCaseInput) => casesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CASES_QUERY_KEY] });
    },
  });
};

export const useUpdateCase = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCaseInput }) =>
      casesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CASES_QUERY_KEY] });
    },
  });
};

export const useDeleteCase = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => casesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CASES_QUERY_KEY] });
    },
  });
};
