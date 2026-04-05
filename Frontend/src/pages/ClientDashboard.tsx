import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Search, Package, MessageSquare, DollarSign, ShoppingCart, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMyOrders } from "@/hooks/useOrdersApi"
import { useServices } from "@/hooks/useServicesApi"
import type { Order } from "@/types/api"

const clientSections = [
  {
    title: "Browse Services",
    description: "Find and hire talented freelancers",
    icon: Search,
    color: "blue",
    gradient: "from-blue-500 to-blue-600",
    bgGradient:
      "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
  },
  {
    title: "My Orders",
    description: "Manage your active and completed orders",
    icon: Package,
    color: "purple",
    gradient: "from-purple-500 to-purple-600",
    bgGradient:
      "from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20",
  },
  {
    title: "Messages",
    description: "Communicate with your freelancers",
    icon: MessageSquare,
    color: "green",
    gradient: "from-green-500 to-green-600",
    bgGradient:
      "from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20",
  },
]

export function ClientDashboard() {
  const navigate = useNavigate()
  const { data: ordersData, isLoading: ordersLoading } = useMyOrders()
  const { data: servicesData } = useServices()

  // Normalize orders data - handle different response structures
  const ordersList: Order[] = Array.isArray(ordersData)
    ? ordersData
    : (ordersData as any)?.data || (ordersData as any)?.orders || []

  // Calculate stats from real data
  const totalSpent =
    ordersList
      .filter((o: Order) => o.status === "completed")
      .reduce((sum: number, o: Order) => sum + (o.total_amount || 0), 0) || 0
  const activeOrders =
    ordersList.filter((o: Order) => o.status === "in_progress").length || 0
  const uniqueFreelancers = new Set(ordersList.map((o: Order) => o.seller_id))
    .size

  const stats = [
    {
      label: "Total Spent",
      value: `$${totalSpent.toFixed(2)}`,
      icon: DollarSign,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      label: "Active Orders",
      value: activeOrders.toString(),
      icon: ShoppingCart,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: "Freelancers Hired",
      value: uniqueFreelancers.toString(),
      icon: Users,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
  ]

  return (
    <DashboardLayout title="Client Dashboard" role="Client">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {clientSections.map((section, index) => {
          const Icon = section.icon

          // Normalize services data
          const servicesList = Array.isArray(servicesData)
            ? servicesData
            : (servicesData as any)?.data ||
              (servicesData as any)?.services ||
              []

          const itemCount =
            section.title === "Browse Services"
              ? servicesList.length
              : section.title === "My Orders"
              ? ordersList.length
              : 0

          const handleNavigate = () => {
            if (section.title === "Browse Services") {
              navigate("/client/browse-services")
            } else if (section.title === "My Orders") {
              navigate("/client/my-orders")
            } else if (section.title === "Messages") {
              navigate("/client/messages")
            }
          }

          return (
            <div
              key={index}
              onClick={handleNavigate}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${section.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative p-8">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${section.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {section.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                  {section.description}
                </p>

                {/* Stats */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    {itemCount}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    Total Items
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Recent Orders
          </h2>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>

        {ordersLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Loading orders...
            </p>
          </div>
        ) : ordersList && ordersList.length > 0 ? (
          <div className="space-y-4">
            {ordersList.slice(0, 5).map((order: Order) => (
              <div
                key={order._id}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Order #{order._id.slice(0, 8)}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Status:{" "}
                    <span
                      className={`capitalize font-medium ${
                        order.status === "completed"
                          ? "text-green-600"
                          : "text-blue-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">
                    ${order.total_amount?.toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No recent activity yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Start by browsing available services!
            </p>
            <Button
              onClick={() => navigate("/client/browse-services")}
              className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Browse Services
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
