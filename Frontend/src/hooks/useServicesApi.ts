import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { servicesApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { Service, CreateServiceRequest } from '@/types/api'

// Hook for fetching all services with pagination
export const useServices = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ['services', page, limit],
    queryFn: async () => {
      const response = await servicesApi.getAll({ page, limit })
      // response is PaginatedResponse<Service>, extract the data/services
      return (response as any)?.data || (response as any)?.services || []
    },
    retry: 2,
  })
}

// Hook for fetching my services
export const useMyServices = () => {
  return useQuery({
    queryKey: ['services', 'my-services'],
    queryFn: async () => {
      const response = await servicesApi.getMyServices()
      // response is ApiResponse<Service[]>, extract the data property
      return (response as any)?.data || []
    },
    retry: 1,
  })
}

// Hook for fetching a single service
export const useServiceById = (id: string) => {
  return useQuery({
    queryKey: ['services', id],
    queryFn: async () => {
      const response = await servicesApi.getById(id)
      return response.data as Service
    },
    enabled: !!id,
    retry: 2,
  })
}

// Hook for creating a service
export const useCreateService = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateServiceRequest) => {
      const response = await servicesApi.create(data)
      return response.data
    },
    onSuccess: (data: Service) => {
      queryClient.invalidateQueries({ queryKey: ['services', 'my-services'] })
      queryClient.invalidateQueries({ queryKey: ['services'] })
      handleSuccess('Service Created', `"${data.title}" has been listed successfully`)
    },
    onError: (error: any) => {
      handleError('Failed to Create Service', new Error(error.response?.data?.message || 'Unable to create service'))
    },
  })
}

// Hook for updating a service
export const useUpdateService = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Partial<CreateServiceRequest>) => {
      const response = await servicesApi.update(id, data)
      return response.data
    },
    onSuccess: (data: Service) => {
      queryClient.invalidateQueries({ queryKey: ['services', id] })
      queryClient.invalidateQueries({ queryKey: ['services', 'my-services'] })
      queryClient.invalidateQueries({ queryKey: ['services'] })
      handleSuccess('Service Updated', `"${data.title}" has been updated successfully`)
    },
    onError: (error: any) => {
      handleError('Failed to Update Service', new Error(error.response?.data?.message || 'Unable to update service'))
    },
  })
}

// Hook for deleting a service
export const useDeleteService = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await servicesApi.delete(id)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services', 'my-services'] })
      queryClient.invalidateQueries({ queryKey: ['services'] })
      handleSuccess('Service Deleted', 'The service has been successfully removed')
    },
    onError: (error: any) => {
      handleError('Failed to Delete Service', new Error(error.response?.data?.message || 'Unable to delete service'))
    },
  })
}
