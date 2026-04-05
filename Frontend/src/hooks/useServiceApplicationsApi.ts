import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { serviceApplicationsApi } from '@/services/api/serviceApplications'
import { handleSuccess, handleError } from '@/services/utils'
import type { ServiceApplication, CreateServiceApplicationRequest } from '@/types/api'

// Hook for fetching my service applications
export const useMyServiceApplications = () => {
  return useQuery({
    queryKey: ['service-applications', 'my-applications'],
    queryFn: async () => {
      const response = await serviceApplicationsApi.getMyApplications()
      return (response as any)?.data?.applications || (response as any)?.applications || []
    },
    retry: 1,
  })
}

// Hook for fetching applications for services I posted (for freelancers)
export const useApplicationsForMyServices = (status?: string, service_id?: string) => {
  return useQuery({
    queryKey: ['service-applications', 'service-applications', status, service_id],
    queryFn: async () => {
      const response = await serviceApplicationsApi.getApplicationsForMyServices(status, service_id)
      return (response as any)?.data?.applications || (response as any)?.applications || []
    },
    retry: 1,
  })
}

// Hook for fetching a single service application
export const useServiceApplicationById = (id: string) => {
  return useQuery({
    queryKey: ['service-applications', id],
    queryFn: async () => {
      const response = await serviceApplicationsApi.getById(id)
      return response.data as ServiceApplication
    },
    enabled: !!id,
    retry: 2,
  })
}

// Hook for applying for a service
export const useApplyForService = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateServiceApplicationRequest) => {
      const response = await serviceApplicationsApi.create(data)
      return response.data
    },
    onSuccess: (data: ServiceApplication) => {
      queryClient.invalidateQueries({ queryKey: ['service-applications', 'my-applications'] })
      handleSuccess('Application Submitted', 'Your service application has been sent successfully')
    },
    onError: (error: any) => {
      handleError('Failed to Apply', new Error(error.response?.data?.message || 'Unable to submit application'))
    },
  })
}

// Hook for updating application status
export const useUpdateServiceApplicationStatus = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (status: string) => {
      const response = await serviceApplicationsApi.updateStatus(id, status)
      return response.data
    },
    onSuccess: (data: ServiceApplication) => {
      queryClient.invalidateQueries({ queryKey: ['service-applications', id] })
      queryClient.invalidateQueries({ queryKey: ['service-applications', 'my-applications'] })
      queryClient.invalidateQueries({ queryKey: ['service-applications', 'service-applications'] })
      const statusText = data.status.charAt(0).toUpperCase() + data.status.slice(1)
      handleSuccess('Status Updated', `Application status changed to ${statusText}`)
    },
    onError: (error: any) => {
      handleError('Failed to Update Status', new Error(error.response?.data?.message || 'Unable to update status'))
    },
  })
}

// Hook for deleting a service application
export const useDeleteServiceApplication = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await serviceApplicationsApi.delete(id)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-applications', 'my-applications'] })
      handleSuccess('Application Withdrawn', 'Your application has been withdrawn')
    },
    onError: (error: any) => {
      handleError('Failed to Withdraw', new Error(error.response?.data?.message || 'Unable to withdraw application'))
    },
  })
}
