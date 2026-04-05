import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import {
  Target,
  ClipboardList,
  User,
  TrendingUp,
  DollarSign,
  Users,
  CheckCircle,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMyServices } from "@/hooks/useServicesApi"
import { useMyOrders } from "@/hooks/useOrdersApi"
import { useApplicationsForMyServices } from "@/hooks/useServiceApplicationsApi"

const freelancerSections = [
  {
    title: "My Services",
    description: "Services you are currently offering",
    icon: Target,
    color: "blue",
    gradient: "from-blue-500 to-blue-600",
    bgGradient:
      "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
  },
  {
    title: "Orders",
    description: "Active and completed orders",
    icon: ClipboardList,
    color: "purple",
    gradient: "from-purple-500 to-purple-600",
    bgGradient:
      "from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20",
  },
  {
    title: "Applicants",
    description: "Review and manage service applications",
    icon: Users,
    color: "green",
    gradient: "from-green-500 to-green-600",
    bgGradient:
      "from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20",
  },
]

export function FreelancerDashboard() {
  const navigate = useNavigate()
  const { data: servicesData } = useMyServices()
  const { data: ordersData, isLoading: ordersLoading } = useMyOrders()
  const { data: applicationsData, isLoading: applicationsLoading } = useApplicationsForMyServices()

  // Normalize data - handle both direct arrays and nested responses
  const servicesList: any[] = Array.isArray(servicesData)
    ? servicesData
    : (servicesData as any)?.data || (servicesData as any)?.services || []

  const ordersList: any[] = Array.isArray(ordersData)
    ? ordersData
    : (ordersData as any)?.data || (ordersData as any)?.orders || []

  const applicationsList: any[] = Array.isArray(applicationsData)
    ? applicationsData
    : (applicationsData as any)?.data || (applicationsData as any)?.applications || []

  // Calculate stats from real data
  const totalServices = servicesList.length
  const activeOrders =
    ordersList.filter((o) => o.status === "in_progress").length || 0
  const totalEarnings =
    ordersList
      .filter((o) => o.status === "completed")
      .reduce((sum, o) => sum + (o.total_amount || 0), 0) || 0
  const totalApplications = applicationsList.length || 0
  const pendingApplications = applicationsList.filter((a) => a.status === "pending").length || 0

  const stats = [
    {
      label: "Total Earnings",
      value: `$${totalEarnings.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      label: "Active Orders",
      value: activeOrders.toString(),
      icon: TrendingUp,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: "Services",
      value: totalServices.toString(),
      icon: Target,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      label: "Applications",
      value: totalApplications.toString(),
      icon: Users,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
  ]

  return (
    <DashboardLayout title="Freelancer Dashboard" role="Freelancer">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
      {/* Main Sections */};
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {freelancerSections.map((section, index) => {
          const Icon = section.icon
          const itemCount =
            section.title === "My Services"
              ? totalServices
              : section.title === "Orders"
              ? ordersList.length
              : section.title === "Applicants"
              ? totalApplications
              : 0

          const handleNavigate = () => {
            if (section.title === "My Services") {
              navigate("/freelancer/my-services")
            } else if (section.title === "Orders") {
              navigate("/freelancer/my-orders")
            } else if (section.title === "Applicants") {
              navigate("/freelancer/service-applicants")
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
      {/* Recent Applications */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Recent Applications
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/freelancer/service-applicants")}
          >
            View All
          </Button>
        </div>

        {applicationsLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Loading applications...
            </p>
          </div>
        ) : applicationsList && applicationsList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {applicationsList.slice(0, 4).map((application) => {
              const getStatusColor = (status: string) => {
                switch (status) {
                  case 'pending':
                    return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                  case 'accepted':
                    return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                  case 'rejected':
                    return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                  case 'reviewed':
                  case 'shortlisted':
                    return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                  default:
                    return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }
              }

              return (
                <div
                  key={application._id}
                  onClick={() => navigate("/freelancer/service-applicants")}
                  className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {typeof application.applicant_id === 'string'
                          ? 'Applicant'
                          : (application.applicant_id as any)?.name || 'Unknown Applicant'}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Applied for:{" "}
                        <span className="font-medium text-slate-900 dark:text-white">
                          {typeof application.service_id === 'string'
                            ? 'Service'
                            : (application.service_id as any)?.title || 'Unknown Service'}
                        </span>
                      </p>
                    </div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        application.status
                      )} capitalize`}
                    >
                      {application.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-500">
                    <span>
                      {new Date(application.apply_date || application.appliedAt || application.createdAt).toLocaleDateString()}
                    </span>
                    {application.portfolio && (
                      <span className="flex items-center gap-1 text-purple-600 dark:text-purple-400">
                        <CheckCircle className="w-3 h-3" />
                        Portfolio Attached
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center mb-12">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No applications yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Applications will appear here once clients apply to your services
            </p>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Recent Orders
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/freelancer/my-orders")}
          >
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
            {ordersList.slice(0, 5).map((order) => (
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
              <ClipboardList className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No orders yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Start by creating your first service!
            </p>
            <Button
              onClick={() => navigate("/freelancer/post-service")}
              className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Create Service
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

