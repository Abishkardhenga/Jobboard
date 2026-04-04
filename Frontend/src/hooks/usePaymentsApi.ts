import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { paymentsApi } from '@/services/api'
import { handleSuccess, handleError } from '@/services/utils'
import type { Payment, InitiatePaymentRequest } from '@/types/api'

// Hook for fetching my payments
export const useMyPayments = (type?: 'sent' | 'received') => {
  return useQuery({
    queryKey: ['payments', 'my-payments', type],
    queryFn: async () => {
      const response = await paymentsApi.getMyPayments(type)
      return response.data
    },
    retry: 1,
  })
}

// Hook for fetching a single payment
export const usePaymentById = (id: string) => {
  return useQuery({
    queryKey: ['payments', id],
    queryFn: async () => {
      const response = await paymentsApi.getById(id)
      return response.data as Payment
    },
    enabled: !!id,
    retry: 2,
  })
}

// Hook for initiating a payment
export const useInitiatePayment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: InitiatePaymentRequest) => {
      const response = await paymentsApi.initiate(data)
      return response.data
    },
    onSuccess: (data: Payment) => {
      queryClient.invalidateQueries({ queryKey: ['payments', 'my-payments'] })
      handleSuccess(
        'Payment Initiated',
        `Payment of ${data.amount} has been initiated. Redirecting to eSewa...`,
      )
    },
    onError: (error: any) => {
      handleError('Failed to Initiate Payment', new Error(error.response?.data?.message || 'Unable to process payment'))
    },
  })
}

// Hook for verifying payment
export const useVerifyPayment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (transactionId: string) => {
      const response = await paymentsApi.verify(transactionId)
      return response.data
    },
    onSuccess: (data: Payment) => {
      queryClient.invalidateQueries({ queryKey: ['payments', 'my-payments'] })
      const statusText = data.status.charAt(0).toUpperCase() + data.status.slice(1)
      handleSuccess('Payment Verified', `Your payment has been ${statusText}`)
    },
    onError: (error: any) => {
      handleError('Payment Verification Failed', new Error(error.response?.data?.message || 'Unable to verify payment'))
    },
  })
}
