import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
  UseMutationOptions,
  QueryKey,
} from '@tanstack/react-query'
import axiosInstance from '@/services/axios'
import { handleError, handleSuccess } from '@/services/utils'

// Generic GET hook
export const useGet = <T = any,>(
  url: string,
  options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'> & {
    enabled?: boolean
  },
) => {
  return useQuery<T>({
    queryKey: [url],
    queryFn: async () => {
      const { data } = await axiosInstance.get(url)
      return data
    },
    ...options,
  })
}

// Generic POST hook
export const usePost = <TData = any, TResponse = any,>(
  options?: Omit<UseMutationOptions<TResponse, Error, TData>, 'mutationFn'>,
) => {
  const queryClient = useQueryClient()

  return useMutation<TResponse, Error, TData>({
    mutationFn: async (data: TData) => {
      const { data: response } = await axiosInstance.post(
        options?.meta?.['endpoint'] || '/',
        data,
      )
      return response
    },
    onSuccess: (data, variables, context) => {
      if (options?.meta?.['invalidateQueries']) {
        queryClient.invalidateQueries({
          queryKey: [options.meta['invalidateQueries'] as string],
        })
      }
      handleSuccess('Success', 'Operation completed successfully')
      options?.onSuccess?.(data, variables, context)
    },
    onError: (error: Error, variables, context) => {
      handleError('Error', error)
      options?.onError?.(error, variables, context)
    },
    ...options,
  })
}

// Generic PUT hook
export const usePut = <TData = any, TResponse = any,>(
  url?: string,
  options?: Omit<UseMutationOptions<TResponse, Error, TData>, 'mutationFn'>,
) => {
  const queryClient = useQueryClient()

  return useMutation<TResponse, Error, TData>({
    mutationFn: async (data: TData) => {
      const { data: response } = await axiosInstance.put(
        url || options?.meta?.['endpoint'] || '/',
        data,
      )
      return response
    },
    onSuccess: (data, variables, context) => {
      if (options?.meta?.['invalidateQueries']) {
        queryClient.invalidateQueries({
          queryKey: [options.meta['invalidateQueries'] as string],
        })
      }
      handleSuccess('Success', 'Update completed successfully')
      options?.onSuccess?.(data, variables, context)
    },
    onError: (error: Error, variables, context) => {
      handleError('Error', error)
      options?.onError?.(error, variables, context)
    },
    ...options,
  })
}

// Generic PATCH hook
export const usePatch = <TData = any, TResponse = any,>(
  url?: string,
  options?: Omit<UseMutationOptions<TResponse, Error, TData>, 'mutationFn'>,
) => {
  const queryClient = useQueryClient()

  return useMutation<TResponse, Error, TData>({
    mutationFn: async (data: TData) => {
      const { data: response } = await axiosInstance.patch(
        url || options?.meta?.['endpoint'] || '/',
        data,
      )
      return response
    },
    onSuccess: (data, variables, context) => {
      if (options?.meta?.['invalidateQueries']) {
        queryClient.invalidateQueries({
          queryKey: [options.meta['invalidateQueries'] as string],
        })
      }
      handleSuccess('Success', 'Update completed successfully')
      options?.onSuccess?.(data, variables, context)
    },
    onError: (error: Error, variables, context) => {
      handleError('Error', error)
      options?.onError?.(error, variables, context)
    },
    ...options,
  })
}

// Generic DELETE hook
export const useDelete = <TResponse = any,>(
  options?: Omit<UseMutationOptions<TResponse, Error, string>, 'mutationFn'>,
) => {
  const queryClient = useQueryClient()

  return useMutation<TResponse, Error, string>({
    mutationFn: async (url: string) => {
      const { data: response } = await axiosInstance.delete(url)
      return response
    },
    onSuccess: (data, variables, context) => {
      if (options?.meta?.['invalidateQueries']) {
        queryClient.invalidateQueries({
          queryKey: [options.meta['invalidateQueries'] as string],
        })
      }
      handleSuccess('Success', 'Deleted successfully')
      options?.onSuccess?.(data, variables, context)
    },
    onError: (error: Error, variables, context) => {
      handleError('Error', error)
      options?.onError?.(error, variables, context)
    },
    ...options,
  })
}

// Hook for multiple endpoints
export const useApi = () => {
  const queryClient = useQueryClient()

  return {
    get: useGet,
    post: usePost,
    put: usePut,
    patch: usePatch,
    delete: useDelete,
    invalidateQueries: (key: QueryKey) =>
      queryClient.invalidateQueries({ queryKey: key }),
  }
}
