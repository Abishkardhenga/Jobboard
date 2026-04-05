import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { applicationsApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { Application, CreateApplicationRequest } from '@/types/api'

function unwrapApplicationPayload(res: unknown): Application {
  if (
    res &&
    typeof res === 'object' &&
    'data' in res &&
    (res as { data: unknown }).data !== undefined
  ) {
    return (res as { data: Application }).data
  }
  return res as Application
}

function applicationsFromListResponse(response: unknown): Application[] {
  const payload = (response as { data?: unknown })?.data
  if (Array.isArray(payload)) return payload as Application[]
  if (payload && typeof payload === 'object' && 'applications' in payload) {
    const list = (payload as { applications?: Application[] }).applications
    return Array.isArray(list) ? list : []
  }
  return []
}

// Hook for fetching my applications
export const useMyApplications = () => {
  return useQuery({
    queryKey: ['applications', 'my-applications'],
    queryFn: async () => {
      const response = await applicationsApi.getMyApplications()
      return applicationsFromListResponse(response)
    },
    retry: 1,
    staleTime: 0,
  })
}

// Hook for fetching applications for jobs I posted (for job providers)
export const useApplicationsForMyJobs = (status?: string, job_id?: string) => {
  return useQuery({
    queryKey: ['applications', 'job-applications', status, job_id],
    queryFn: async () => {
      const response = await applicationsApi.getApplicationsForMyJobs(status, job_id)
      return applicationsFromListResponse(response)
    },
    retry: 1,
    // New applications arrive from other users; default 5m staleTime would hide them until cache expires.
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  })
}

// Hook for fetching a single application
export const useApplicationById = (id: string) => {
  return useQuery({
    queryKey: ['applications', id],
    queryFn: async () => {
      const response = await applicationsApi.getById(id)
      return unwrapApplicationPayload(response)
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
      return unwrapApplicationPayload(response)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'my-applications'] })
      queryClient.invalidateQueries({ queryKey: ['applications', 'job-applications'] })
    },
    onError: (error: any) => {
      handleError('Failed to Apply', new Error(error.response?.data?.message || 'Unable to submit application'))
    },
  })
}

// Hook for updating application status (job providers: accept / reject)
export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string
      status: string
    }) => {
      const response = await applicationsApi.updateStatus(id, status)
      return unwrapApplicationPayload(response)
    },
    onSuccess: (data: Application, variables) => {
      queryClient.invalidateQueries({ queryKey: ['applications', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['applications', 'my-applications'] })
      queryClient.invalidateQueries({ queryKey: ['applications', 'job-applications'] })
      const statusText =
        data.status.charAt(0).toUpperCase() + data.status.slice(1)
      handleSuccess(
        'Status Updated',
        `Application status changed to ${statusText}`
      )
    },
    onError: (error: any) => {
      handleError(
        'Failed to Update Status',
        new Error(error.response?.data?.message || 'Unable to update status')
      )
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
