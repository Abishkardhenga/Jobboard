import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, MessageSquare, CheckCircle, XCircle, Download, FileText, DollarSign, Clock } from 'lucide-react'
import { useApplicationsForMyServices } from '@/hooks/useServiceApplicationsApi'
import { toast } from 'react-hot-toast'

export function ServiceApplicantsPage() {
  const navigate = useNavigate()
  const { data: applicationsData } = useApplicationsForMyServices()

  // Normalize data - handle both direct arrays and nested responses
  const applicationsList = Array.isArray(applicationsData)
    ? applicationsData
    : (applicationsData as any)?.data || (applicationsData as any)?.applications || []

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

  const handleDownloadPortfolio = (portfolio: string, applicantName: string) => {
    try {
      const link = document.createElement('a')
      link.href = portfolio
      link.download = `${applicantName.replace(/\s+/g, '_')}_Portfolio`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      toast.success('Portfolio downloaded successfully')
    } catch (error) {
      toast.error('Failed to download portfolio')
    }
  }

  return (
    <DashboardLayout title="Service Applicants" role="Freelancer">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/freelancer/dashboard")}
            className="mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Service Applicants
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Review and manage all applications for your service listings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Applications</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {applicationsList.length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {applicationsList.filter((a: any) => a.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Accepted</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {applicationsList.filter((a: any) => a.status === 'accepted').length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Rejected</p>
            <p className="text-3xl font-bold text-red-600 dark:text-red-400">
              {applicationsList.filter((a: any) => a.status === 'rejected').length}
            </p>
          </div>
        </div>

        {/* Applications List */}
        {applicationsList.length > 0 ? (
          <div className="space-y-6">
            {applicationsList.map((application: any) => (
              <div
                key={application._id}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {typeof application.applicant_id === 'string'
                          ? 'Applicant'
                          : (application.applicant_id as any)?.name || 'Unknown Applicant'}
                      </h3>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          application.status
                        )} capitalize`}
                      >
                        {application.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm mb-4">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Service:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {typeof application.service_id === 'string'
                            ? 'Service'
                            : (application.service_id as any)?.title || 'Unknown Service'}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Email:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {typeof application.applicant_id === 'string'
                            ? 'N/A'
                            : (application.applicant_id as any)?.email || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Applied:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {new Date(application.apply_date || application.appliedAt || application.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {application.proposedPrice && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Proposed Price:</span>
                          <p className="text-slate-900 dark:text-white font-medium flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            {application.proposedPrice}
                          </p>
                        </div>
                      )}
                      {application.deliveryTime && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Delivery:</span>
                          <p className="text-slate-900 dark:text-white font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {application.deliveryTime} days
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Proposal */}
                    {application.proposal && (
                      <div className="mb-4">
                        <span className="text-slate-500 dark:text-slate-400 text-sm">Proposal:</span>
                        <p className="text-slate-900 dark:text-white mt-1">
                          {application.proposal.length > 200
                            ? `${application.proposal.substring(0, 200)}...`
                            : application.proposal}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 ml-4">
                    {application.portfolio && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleDownloadPortfolio(
                            application.portfolio!,
                            typeof application.applicant_id === 'string'
                              ? 'Applicant'
                              : (application.applicant_id as any)?.name || 'Applicant'
                          )
                        }
                        className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-900/20"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Portfolio
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    {application.status === 'pending' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </>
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
              No applications yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Your applications will appear here once clients apply to your services
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
