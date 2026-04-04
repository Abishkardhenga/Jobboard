import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { applicationsApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { Application, CreateApplicationRequest } from '@/types/api'

// Hook for fetching my applications
export const useMyApplications = () => {
  return useQuery({
    queryKey: ['applications', 'my-applications'],
    queryFn: async () => {
      const response = await applicationsApi.getMyApplications()
      // response is ApiResponse<Application[]>, extract the data property
      return (response as any)?.data || []
    },
    retry: 1,
  })
}

// Hook for fetching applications for jobs I posted (for job providers)
export const useApplicationsForMyJobs = (status?: string, job_id?: string) => {
  return useQuery({
    queryKey: ['applications', 'job-applications', status, job_id],
    queryFn: async () => {
      const response = await applicationsApi.getApplicationsForMyJobs(status, job_id)
      return (response as any)?.data?.applications || (response as any)?.applications || []
    },
    retry: 1,
  })
}

// Hook for fetching a single application
export const useApplicationById = (id: string) => {
  return useQuery({
    queryKey: ['applications', id],
    queryFn: async () => {
      const response = await applicationsApi.getById(id)
      return response.data as Application
    },
    enabled: !!id,
    retry: 2,
  })
}

// Hook for creating an application (applying for a job)
export const useApplyForJob = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateApplicationRequest) => {
      const response = await applicationsApi.create(data)
      return response.data
    },
    onSuccess: (data: Application) => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'my-applications'] })
      handleSuccess('Application Submitted', 'Your job application has been sent successfully')
    },
    onError: (error: any) => {
      handleError('Failed to Apply', new Error(error.response?.data?.message || 'Unable to submit application'))
    },
  })
}

// Hook for updating application status
export const useUpdateApplicationStatus = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (status: string) => {
      const response = await applicationsApi.updateStatus(id, status)
      return response.data
    },
    onSuccess: (data: Application) => {
      queryClient.invalidateQueries({ queryKey: ['applications', id] })
      queryClient.invalidateQueries({ queryKey: ['applications', 'my-applications'] })
      const statusText = data.status.charAt(0).toUpperCase() + data.status.slice(1)
      handleSuccess('Status Updated', `Application status changed to ${statusText}`)
    },
    onError: (error: any) => {
      handleError('Failed to Update Status', new Error(error.response?.data?.message || 'Unable to update status'))
    },
  })
}

// Hook for deleting an application
export const useDeleteApplication = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await applicationsApi.delete(id)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'my-applications'] })
      handleSuccess('Application Withdrawn', 'Your application has been withdrawn')
    },
    onError: (error: any) => {
      handleError('Failed to Withdraw', new Error(error.response?.data?.message || 'Unable to withdraw application'))
    },
  })
}
