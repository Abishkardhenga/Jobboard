import axiosInstance from '../axios'
import type { Service, CreateServiceRequest, ApiResponse, PaginatedResponse } from '@/types/api'

export const servicesApi = {
  // Create a new service
  create: async (data: CreateServiceRequest): Promise<ApiResponse<Service>> => {
    const response = await axiosInstance.post<ApiResponse<Service>>('/services', data)
    return response.data
  },

  // Get all services with pagination
  getAll: async (params?: { page?: number; limit?: number }): Promise<PaginatedResponse<Service>> => {
    const response = await axiosInstance.get<PaginatedResponse<Service>>('/services', { params })
    return response.data
  },

  // Get my services
  getMyServices: async (): Promise<ApiResponse<Service[]>> => {
    const response = await axiosInstance.get<ApiResponse<Service[]>>('/services/my-services')
    return response.data
  },

  // Get service by ID
  getById: async (id: string): Promise<ApiResponse<Service>> => {
    const response = await axiosInstance.get<ApiResponse<Service>>(`/services/${id}`)
    return response.data
  },

  // Update service
  update: async (id: string, data: Partial<CreateServiceRequest>): Promise<ApiResponse<Service>> => {
    const response = await axiosInstance.put<ApiResponse<Service>>(`/services/${id}`, data)
    return response.data
  },

  // Delete service
  delete: async (id: string): Promise<ApiResponse> => {
    const response = await axiosInstance.delete<ApiResponse>(`/services/${id}`)
    return response.data
  },
}
