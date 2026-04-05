import axiosInstance from '../axios'
import type { ServiceApplication, CreateServiceApplicationRequest, ApiResponse } from '@/types/api'

export const serviceApplicationsApi = {
  // Apply for a service
  create: async (data: CreateServiceApplicationRequest): Promise<ApiResponse<ServiceApplication>> => {
    const response = await axiosInstance.post<ApiResponse<ServiceApplication>>('/service-applications', data)
    return response.data
  },

  // Get my applications
  getMyApplications: async (): Promise<ApiResponse<ServiceApplication[]>> => {
    const response = await axiosInstance.get<ApiResponse<ServiceApplication[]>>('/service-applications/my-applications')
    return response.data
  },

  // Get application by ID
  getById: async (id: string): Promise<ApiResponse<ServiceApplication>> => {
    const response = await axiosInstance.get<ApiResponse<ServiceApplication>>(`/service-applications/${id}`)
    return response.data
  },

  // Update application status
  updateStatus: async (id: string, status: string): Promise<ApiResponse<ServiceApplication>> => {
    const response = await axiosInstance.patch<ApiResponse<ServiceApplication>>(`/service-applications/${id}/status`, { status })
    return response.data
  },

  // Delete application
  delete: async (id: string): Promise<ApiResponse> => {
    const response = await axiosInstance.delete<ApiResponse>(`/service-applications/${id}`)
    return response.data
  },

  // Get applications for services posted by me (for freelancers)
  getApplicationsForMyServices: async (status?: string, service_id?: string): Promise<ApiResponse<ServiceApplication[]>> => {
    const params = new URLSearchParams()
    if (status) params.append('status', status)
    if (service_id) params.append('service_id', service_id)
    const response = await axiosInstance.get<ApiResponse<ServiceApplication[]>>(`/service-applications/service-applications?${params.toString()}`)
    return response.data
  },
}
