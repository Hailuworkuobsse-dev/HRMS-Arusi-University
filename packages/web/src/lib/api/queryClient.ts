import { QueryClient, QueryFunction } from '@tanstack/react-query';
import { apiClient, ApiResponse } from './client';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error: any) => {
        if (error?.response?.status === 401 || error?.response?.status === 403) {
          return false; // Don't retry auth errors
        }
        return failureCount < 3;
      },
    },
    mutations: {
      retry: false,
    },
  },
});

// Generic query function
export const apiQueryFn: QueryFunction = async ({ queryKey }) => {
  const [endpoint, params] = queryKey as [string, Record<string, any>?];
  const response = await apiClient.get<ApiResponse>(endpoint, { params });
  return response.data.data;
};

// Generic mutation function
export const apiMutationFn = async (
  options: { method: 'post' | 'put' | 'delete' | 'patch'; endpoint: string; data?: any }
) => {
  const { method, endpoint, data } = options;
  const response = await apiClient[method]<ApiResponse>(endpoint, data);
  return response.data.data;
};
