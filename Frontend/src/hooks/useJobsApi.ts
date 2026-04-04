import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { jobsApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { Job, CreateJobRequest } from '@/types/api'

// Hook for fetching all jobs with pagination
export const useJobs = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ['jobs', page, limit],
    queryFn: async () => {
      const response = await jobsApi.getAll({ page, limit })
      // response is PaginatedResponse, extract jobs array or data
      return (response as any)?.jobs || (response as any)?.data || []
    },
    retry: 2,
  })
}

// Hook for fetching my jobs
export const useMyJobs = () => {
  return useQuery({
    queryKey: ['jobs', 'my-jobs'],
    queryFn: async () => {
      const response = await jobsApi.getMyJobs()
      // response is ApiResponse, data contains { jobs: [...], count: ... }
      const data = (response as any)?.data || {}
      return Array.isArray(data) ? data : (data.jobs || [])
    },
    retry: 1,
  })
}

// Hook for fetching a single job
export const useJobById = (id: string) => {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: async () => {
      const response = await jobsApi.getById(id)
      return response.data as Job
    },
    enabled: !!id,
    retry: 2,
  })
}

// Hook for creating a job
export const useCreateJob = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateJobRequest) => {
      const response = await jobsApi.create(data)
      return response.data
    },
    onSuccess: (data: Job) => {
      queryClient.invalidateQueries({ queryKey: ['jobs', 'my-jobs'] })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      handleSuccess('Job Created', `"${data.title}" has been posted successfully`)
    },
    onError: (error: any) => {
      handleError('Failed to Create Job', new Error(error.response?.data?.message || 'Unable to post job'))
    },
  })
}

// Hook for updating a job
export const useUpdateJob = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Partial<CreateJobRequest>) => {
      const response = await jobsApi.update(id, data)
      return response.data
    },
    onSuccess: (data: Job) => {
      queryClient.invalidateQueries({ queryKey: ['jobs', id] })
      queryClient.invalidateQueries({ queryKey: ['jobs', 'my-jobs'] })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      handleSuccess('Job Updated', `"${data.title}" has been updated successfully`)
    },
    onError: (error: any) => {
      handleError('Failed to Update Job', new Error(error.response?.data?.message || 'Unable to update job'))
    },
  })
}

// Hook for deleting a job
export const useDeleteJob = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await jobsApi.delete(id)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs', 'my-jobs'] })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      handleSuccess('Job Deleted', 'The job has been successfully removed')
    },
    onError: (error: any) => {
      handleError('Failed to Delete Job', new Error(error.response?.data?.message || 'Unable to delete job'))
    },
  })
}
