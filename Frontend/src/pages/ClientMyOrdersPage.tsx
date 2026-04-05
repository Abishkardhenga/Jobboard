import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, MessageSquare, Star } from 'lucide-react'
import { useMyOrders } from '@/hooks/useOrdersApi'
import type { Order } from '@/types/api'

export function ClientMyOrdersPage() {
  const navigate = useNavigate()
  const { data: ordersData } = useMyOrders()

  // Normalize data - handle both direct arrays and nested responses
  const ordersList: Order[] = Array.isArray(ordersData)
    ? ordersData
    : (ordersData as any)?.data || (ordersData as any)?.orders || []

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
      case 'in_progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
    }
  }

  return (
    <DashboardLayout title="My Orders" role="Client">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/client/dashboard")}
            className="mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            My Orders
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track and manage all your service orders from freelancers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Orders</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {ordersList.length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Pending</p>
            <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {ordersList.filter((o: Order) => o.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">In Progress</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {ordersList.filter((o: Order) => o.status === 'in_progress').length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Completed</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {ordersList.filter((o: Order) => o.status === 'completed').length}
            </p>
          </div>
        </div>

        {/* Orders List */}
        {ordersList.length > 0 ? (
          <div className="space-y-6">
            {ordersList.map((order: Order) => (
              <div
                key={order._id}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        Order #{order._id.slice(0, 8).toUpperCase()}
                      </h3>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          order.status
                        )} capitalize`}
                      >
                        {order.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Freelancer:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {typeof order.seller_id === 'string'
                            ? 'Freelancer'
                            : (order.seller_id as any)?.name || 'Unknown Freelancer'}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Amount:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          ${order.total_amount?.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Ordered:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {order.status === 'in_progress' && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Due:</span>
                          <p className="text-slate-900 dark:text-white font-medium">
                            {(order as any)?.deadline
                              ? new Date((order as any).deadline).toLocaleDateString()
                              : 'N/A'}
                          </p>
                        </div>
                      )}
                      {order.status === 'completed' && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Completed:</span>
                          <p className="text-slate-900 dark:text-white font-medium">
                            {order.updatedAt
                              ? new Date(order.updatedAt).toLocaleDateString()
                              : 'N/A'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    {order.status === 'completed' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-orange-900/20"
                      >
                        <Star className="w-4 h-4 mr-2" />
                        Review
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No orders yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mb-6">
              Start by browsing and ordering services from talented freelancers
            </p>
            <Button
              onClick={() => navigate("/client/browse-services")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Browse Services
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
