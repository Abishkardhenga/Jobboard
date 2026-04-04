import axiosInstance from '../axios'
import type { Payment, InitiatePaymentRequest, ApiResponse } from '@/types/api'

export const paymentsApi = {
  // Initiate payment
  initiate: async (data: InitiatePaymentRequest): Promise<ApiResponse<Payment>> => {
    const response = await axiosInstance.post<ApiResponse<Payment>>('/payments/initiate', data)
    return response.data
  },

  // Get my payments
  getMyPayments: async (type?: 'sent' | 'received'): Promise<ApiResponse<Payment[]>> => {
    const response = await axiosInstance.get<ApiResponse<Payment[]>>('/payments/my-payments', {
      params: { type },
    })
    return response.data
  },

  // Get payment by ID
  getById: async (id: string): Promise<ApiResponse<Payment>> => {
    const response = await axiosInstance.get<ApiResponse<Payment>>(`/payments/${id}`)
    return response.data
  },

  // Verify payment
  verify: async (transactionId: string): Promise<ApiResponse<Payment>> => {
    const response = await axiosInstance.post<ApiResponse<Payment>>('/payments/verify', { transactionId })
    return response.data
  },
}
