import axiosInstance from '../axios'
import type { Order, CreateOrderRequest, ApiResponse } from '@/types/api'

export const ordersApi = {
  // Create a new order
  create: async (data: CreateOrderRequest): Promise<ApiResponse<Order>> => {
    const response = await axiosInstance.post<ApiResponse<Order>>('/orders', data)
    return response.data
  },

  // Get my orders
  getMyOrders: async (): Promise<ApiResponse<Order[]>> => {
    const response = await axiosInstance.get<ApiResponse<Order[]>>('/orders/my-orders')
    return response.data
  },

  // Get order by ID
  getById: async (id: string): Promise<ApiResponse<Order>> => {
    const response = await axiosInstance.get<ApiResponse<Order>>(`/orders/${id}`)
    return response.data
  },

  // Update order status
  updateStatus: async (id: string, status: string): Promise<ApiResponse<Order>> => {
    const response = await axiosInstance.patch<ApiResponse<Order>>(`/orders/${id}/status`, { status })
    return response.data
  },

  // Cancel order
  cancel: async (id: string): Promise<ApiResponse> => {
    const response = await axiosInstance.delete<ApiResponse>(`/orders/${id}`)
    return response.data
  },
}
