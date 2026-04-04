import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Briefcase, ArrowRight, CheckCircle, Clock, XCircle, Search, Download, FileText } from 'lucide-react'
import { useMyApplications } from "@/hooks/useApplicationsApi"
import {
  getApplicationDisplayDate,
  getJobCompany,
  getJobTitle,
} from '@/lib/application-display'
import type { Application } from "@/types/api"
import { toast } from 'react-hot-toast'

function downloadCvFromApplication(cv: string, fileLabel: string) {
  try {
    const link = document.createElement('a')
    link.href = cv
    link.download = `${fileLabel.replace(/\s+/g, '_')}_CV.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast.success('Download started')
  } catch {
    toast.error('Could not download file')
  }
}

export function MyApplicationsPage() {
  const navigate = useNavigate()
  const { data: applicationsData, isLoading: applicationsLoading } =
    useMyApplications()

  // Normalize applicationsData
  const applicationsList: Application[] = Array.isArray(applicationsData)
    ? applicationsData
    : (applicationsData as any)?.data || (applicationsData as any)?.applications || []

  // Calculate stats
  const acceptedCount = applicationsList.filter(
    (a) => a.status === "accepted"
  ).length
  const underReviewCount = applicationsList.filter(
    (a) => a.status === "under_review"
  ).length
  const rejectedCount = applicationsList.filter(
    (a) => a.status === "rejected"
  ).length

  const stats = [
    {
      label: "Total Applications",
      value: applicationsList.length.toString(),
      icon: Briefcase,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: "Under Review",
      value: underReviewCount.toString(),
      icon: Clock,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
    {
      label: "Accepted",
      value: acceptedCount.toString(),
      icon: CheckCircle,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      label: "Rejected",
      value: rejectedCount.toString(),
      icon: XCircle,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900/30",
    },
  ]

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700'
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-700'
      case 'under_review':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-700'
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 border border-slate-300 dark:border-slate-700'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'under_review':
        return 'Under Review'
      case 'accepted':
        return 'Accepted'
      case 'rejected':
        return 'Rejected'
      default:
        return status.charAt(0).toUpperCase() + status.slice(1)
    }
  }

  return (
    <DashboardLayout title="My Job Applications" role="Job Seeker">
      <div className="space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

        {/* Applications List */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Your Applications
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              Track the status of all your job applications
            </p>
          </div>

          {applicationsLoading ? (
            <div className="p-12 text-center">
              <p className="text-slate-600 dark:text-slate-400">
                Loading applications...
              </p>
            </div>
          ) : applicationsList.length > 0 ? (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {applicationsList.map((app) => (
                <div
                  key={app._id}
                  className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">
                            {getJobTitle(app)}
                          </p>
                          {getJobCompany(app) ? (
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              {getJobCompany(app)}
                            </p>
                          ) : null}
                          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                            Reference: {app._id.slice(0, 10)}…
                          </p>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${getStatusBadgeStyle(
                        app.status
                      )}`}
                    >
                      {getStatusLabel(app.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                        Applied Date
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {(() => {
                          const d = getApplicationDisplayDate(app)
                          return d ? d.toLocaleDateString() : '—'
                        })()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                        Time
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {(() => {
                          const d = getApplicationDisplayDate(app)
                          return d ? d.toLocaleTimeString() : '—'
                        })()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                        Status
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white capitalize">
                        {getStatusLabel(app.status)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                        Updated
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {new Date(app.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {app.cv ? (
                    <div className="mb-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4">
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-2">
                        <FileText className="w-4 h-4 shrink-0" />
                        Your CV is saved with this application in the database (as submitted). You can
                        download the same file you uploaded.
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="text-xs"
                        onClick={() =>
                          downloadCvFromApplication(
                            app.cv!,
                            getJobTitle(app)
                          )
                        }
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Download my CV
                      </Button>
                    </div>
                  ) : null}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/jobseeker/browse-jobs')}
                      className="text-xs"
                    >
                      <Search className="w-3 h-3 mr-1" />
                      Browse More Jobs
                    </Button>
                    {app.status === 'accepted' && (
                      <div className="ml-auto">
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-xs"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Application Accepted
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                No applications yet
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Start exploring job opportunities and apply to positions that match your skills
              </p>
              <Button
                onClick={() => navigate('/jobseeker/browse-jobs')}
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Browse Jobs Now
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
