import axiosInstance from '../axios'
import type { Application, CreateApplicationRequest, ApiResponse } from '@/types/api'

export const applicationsApi = {
  // Apply for a job
  create: async (data: CreateApplicationRequest): Promise<ApiResponse<Application>> => {
    const response = await axiosInstance.post<ApiResponse<Application>>('/applications', data)
    return response.data
  },

  // Get my applications
  getMyApplications: async (): Promise<ApiResponse<Application[]>> => {
    const response = await axiosInstance.get<ApiResponse<Application[]>>('/applications/my-applications')
    return response.data
  },

  // Get application by ID
  getById: async (id: string): Promise<ApiResponse<Application>> => {
    const response = await axiosInstance.get<ApiResponse<Application>>(`/applications/${id}`)
    return response.data
  },

  // Update application status
  updateStatus: async (id: string, status: string): Promise<ApiResponse<Application>> => {
    const response = await axiosInstance.patch<ApiResponse<Application>>(`/applications/${id}/status`, { status })
    return response.data
  },

  // Delete application
  delete: async (id: string): Promise<ApiResponse> => {
    const response = await axiosInstance.delete<ApiResponse>(`/applications/${id}`)
    return response.data
  },

  // Get applications for jobs posted by me (for job providers)
  getApplicationsForMyJobs: async (status?: string, job_id?: string): Promise<ApiResponse<Application[]>> => {
    const params = new URLSearchParams()
    if (status) params.append('status', status)
    if (job_id) params.append('job_id', job_id)
    const response = await axiosInstance.get<ApiResponse<Application[]>>(`/applications/job-applications?${params.toString()}`)
    return response.data
  },
}
