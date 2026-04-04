import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus, Trash2, Edit } from 'lucide-react'
import { useMyServices } from '@/hooks/useServicesApi'

export function MyServicesPage() {
  const navigate = useNavigate()
  const { data: servicesData } = useMyServices()

  // Normalize data - handle both direct arrays and nested responses
  const servicesList = Array.isArray(servicesData)
    ? servicesData
    : (servicesData as any)?.data || (servicesData as any)?.services || []

  return (
    <DashboardLayout title="My Services" role="Freelancer">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              onClick={() => navigate("/freelancer/dashboard")}
              className="mb-4 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              My Services
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage your active services and offerings
            </p>
          </div>
          <Button
            onClick={() => navigate("/freelancer/post-service")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Service
          </Button>
        </div>

        {/* Services List */}
        {servicesList.length > 0 ? (
          <div className="space-y-6">
            {servicesList.map((service: any) => (
              <div
                key={service._id}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {service.title}
                      </h3>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 capitalize">
                        {service.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Category:</span>
                        <p className="text-slate-900 dark:text-white font-medium capitalize">
                          {service.category?.replace("-", " ")}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Price:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          ${service.price.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Delivery:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {service.deliveryTime} days
                        </p>
                      </div>
                      {service.tags && service.tags.length > 0 && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Tags:</span>
                          <p className="text-slate-900 dark:text-white font-medium">
                            {service.tags.join(", ")}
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
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No services yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mb-6">
              Start by creating your first service to attract clients
            </p>
            <Button
              onClick={() => navigate("/freelancer/post-service")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create First Service
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
