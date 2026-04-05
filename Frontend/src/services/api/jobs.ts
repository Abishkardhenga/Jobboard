import axiosInstance from '../axios'
import type { Job, CreateJobRequest, ApiResponse, PaginatedResponse } from '@/types/api'

export const jobsApi = {
  // Create a new job
  create: async (data: CreateJobRequest): Promise<ApiResponse<Job>> => {
    const response = await axiosInstance.post<ApiResponse<Job>>('/jobs', data)
    return response.data
  },

  // Get all jobs with pagination
  getAll: async (params?: { page?: number; limit?: number }): Promise<PaginatedResponse<Job>> => {
    const response = await axiosInstance.get<PaginatedResponse<Job>>('/jobs', { params })
    return response.data
  },

  // Get my jobs
  getMyJobs: async (): Promise<ApiResponse<Job[]>> => {
    const response = await axiosInstance.get<ApiResponse<Job[]>>('/jobs/my-jobs')
    return response.data
  },

  // Get job by ID
  getById: async (id: string): Promise<ApiResponse<Job>> => {
    const response = await axiosInstance.get<ApiResponse<Job>>(`/jobs/${id}`)
    return response.data
  },

  // Update job
  update: async (id: string, data: Partial<CreateJobRequest>): Promise<ApiResponse<Job>> => {
    const response = await axiosInstance.put<ApiResponse<Job>>(`/jobs/${id}`, data)
    return response.data
  },

  // Delete job
  delete: async (id: string): Promise<ApiResponse> => {
    const response = await axiosInstance.delete<ApiResponse>(`/jobs/${id}`)
    return response.data
  },
}
