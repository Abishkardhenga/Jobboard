import { useMutation, useQuery } from '@tanstack/react-query'
import { authApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { LoginRequest, RegisterRequest, AuthResponse, User } from '@/types/api'

// Hook for login
export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await authApi.login(data)
      return response
    },
    onSuccess: (data: AuthResponse) => {
      handleSuccess('Login Successful', `Welcome back, ${data.user.name}!`)
    },
    onError: (error: any) => {
      handleError('Login Failed', new Error(error.response?.data?.message || 'Invalid credentials'))
    },
  })
}

// Hook for registration
export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const response = await authApi.register(data)
      return response
    },
    onSuccess: (data: AuthResponse) => {
      handleSuccess('Registration Successful', `Account created for ${data.user.name}. Please log in.`)
    },
    onError: (error: any) => {
      handleError('Registration Failed', new Error(error.response?.data?.message || 'Unable to create account'))
    },
  })
}

// Hook for logout
export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      const response = await authApi.logout()
      return response
    },
    onSuccess: () => {
      handleSuccess('Logged Out', 'You have been successfully logged out')
    },
    onError: (error: any) => {
      handleError('Logout Failed', new Error(error.response?.data?.message || 'Unable to log out'))
    },
  })
}

// Hook for getting user profile
export const useProfile = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: async () => {
      const response = await authApi.getProfile()
      return response.data as User
    },
    enabled,
    retry: 1,
  })
}
