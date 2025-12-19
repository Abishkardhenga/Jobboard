import axiosInstance from '../axios'
import type { LoginRequest, RegisterRequest, AuthResponse, ApiResponse, User } from '@/types/api'

export const authApi = {
  // Register a new user
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/register', data)
    return response.data
  },

  // Login
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/login', data)
    return response.data
  },

  // Get user profile
  getProfile: async (): Promise<ApiResponse<User>> => {
    const response = await axiosInstance.get<ApiResponse<User>>('/auth/profile')
    return response.data
  },

  // Logout
  logout: async (): Promise<ApiResponse> => {
    const response = await axiosInstance.post<ApiResponse>('/auth/logout')
    return response.data
  },
}
