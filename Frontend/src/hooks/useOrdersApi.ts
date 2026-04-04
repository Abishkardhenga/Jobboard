import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ordersApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { Order, CreateOrderRequest } from '@/types/api'

// Hook for fetching my orders
export const useMyOrders = () => {
  return useQuery({
    queryKey: ['orders', 'my-orders'],
    queryFn: async () => {
      const response = await ordersApi.getMyOrders()
      // response is ApiResponse<Order[]>, so we need to get the data property
      return (response as any)?.data || []
    },
    retry: 1,
  })
}

// Hook for fetching a single order
export const useOrderById = (id: string) => {
  return useQuery({
    queryKey: ['orders', id],
    queryFn: async () => {
      const response = await ordersApi.getById(id)
      return response.data as Order
    },
    enabled: !!id,
    retry: 2,
  })
}

// Hook for creating an order
export const useCreateOrder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateOrderRequest) => {
      const response = await ordersApi.create(data)
      return response.data
    },
    onSuccess: (data: Order) => {
      queryClient.invalidateQueries({ queryKey: ['orders', 'my-orders'] })
      handleSuccess('Order Created', 'Your order has been placed successfully')
    },
    onError: (error: any) => {
      handleError('Failed to Create Order', new Error(error.response?.data?.message || 'Unable to create order'))
    },
  })
}

// Hook for updating order status
export const useUpdateOrderStatus = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (status: string) => {
      const response = await ordersApi.updateStatus(id, status)
      return response.data
    },
    onSuccess: (data: Order) => {
      queryClient.invalidateQueries({ queryKey: ['orders', id] })
      queryClient.invalidateQueries({ queryKey: ['orders', 'my-orders'] })
      const statusText = data.status.charAt(0).toUpperCase() + data.status.slice(1).replace('_', ' ')
      handleSuccess('Order Updated', `Order status changed to ${statusText}`)
    },
    onError: (error: any) => {
      handleError('Failed to Update Order', new Error(error.response?.data?.message || 'Unable to update order'))
    },
  })
}

// Hook for canceling an order
export const useCancelOrder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await ordersApi.cancel(id)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', 'my-orders'] })
      handleSuccess('Order Cancelled', 'The order has been successfully cancelled')
    },
    onError: (error: any) => {
      handleError('Failed to Cancel Order', new Error(error.response?.data?.message || 'Unable to cancel order'))
    },
  })
}
