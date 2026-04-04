import axiosInstance from '../axios'
import type { LoginRequest, RegisterRequest, AuthResponse, ApiResponse, User } from '@/types/api'

export const authApi = {
  // Register a new user
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<any>('/auth/register', data)
    // Map backend response structure to AuthResponse
    return {
      success: response.data.success,
      message: response.data.message,
      user: {
        _id: response.data.data.user.id,
        name: response.data.data.user.name,
        email: response.data.data.user.email,
        phone: response.data.data.user.phone,
        profile_type: response.data.data.user.profile_type,
        created_at: new Date().toISOString(),
      },
      accessToken: response.data.data.tokens.accessToken,
      refreshToken: response.data.data.tokens.refreshToken,
    }
  },

  // Login
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axiosInstance.post<any>('/auth/login', data)
    // Map backend response structure to AuthResponse
    return {
      success: response.data.success,
      message: response.data.message,
      user: {
        _id: response.data.data.user.id,
        name: response.data.data.user.name,
        email: response.data.data.user.email,
        phone: response.data.data.user.phone,
        profile_type: response.data.data.user.profile_type,
        platform: response.data.data.user.platform,
        role: response.data.data.user.role,
        created_at: new Date().toISOString(),
      },
      accessToken: response.data.data.tokens.accessToken,
      refreshToken: response.data.data.tokens.refreshToken,
    }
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
