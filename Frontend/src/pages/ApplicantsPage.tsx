import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, MessageSquare, CheckCircle, XCircle, Download, FileText } from 'lucide-react'
import {
  useApplicationsForMyJobs,
  useUpdateApplicationStatus,
} from '@/hooks/useApplicationsApi'
import {
  getApplicantEmail,
  getApplicantName,
  formatApplicationDate,
  getJobTitle,
} from '@/lib/application-display'
import { toast } from 'react-hot-toast'

export function ApplicantsPage() {
  const navigate = useNavigate()
  const { data: applicationsData } = useApplicationsForMyJobs()
  const { mutate: updateApplicationStatus, isPending, variables } =
    useUpdateApplicationStatus()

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
      case 'under_review':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
    }
  }

  const handleDownloadCV = (cv: string, applicantName: string) => {
    try {
      // Create a link element
      const link = document.createElement('a')
      link.href = cv
      link.download = `${applicantName.replace(/\s+/g, '_')}_CV.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      toast.success('CV downloaded successfully')
    } catch (error) {
      toast.error('Failed to download CV')
    }
  }

  return (
    <DashboardLayout title="Applicants" role="Job Provider">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/jobprovider/dashboard")}
            className="mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Job Applicants
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Review and manage all applications for your job postings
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
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {getApplicantName(application)}
                      </h3>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          application.status
                        )} capitalize`}
                      >
                        {application.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="space-y-4 text-sm min-w-0">
                      <div className="min-w-0 max-w-full">
                        <span className="text-slate-500 dark:text-slate-400">
                          Full name:
                        </span>
                        <p className="text-slate-900 dark:text-white font-medium break-words">
                          {getApplicantName(application)}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                        <div className="min-w-0">
                          <span className="text-slate-500 dark:text-slate-400">Job:</span>
                          <p className="text-slate-900 dark:text-white font-medium break-words">
                            {getJobTitle(application)}
                          </p>
                        </div>
                        <div className="min-w-0">
                          <span className="text-slate-500 dark:text-slate-400">Applied:</span>
                          <p className="text-slate-900 dark:text-white font-medium">
                            {formatApplicationDate(application)}
                          </p>
                        </div>
                        <div className="min-w-0">
                          <span className="text-slate-500 dark:text-slate-400">Experience:</span>
                          <p className="text-slate-900 dark:text-white font-medium capitalize">
                            N/A
                          </p>
                        </div>
                      </div>
                      <div className="min-w-0 max-w-full">
                        <span className="text-slate-500 dark:text-slate-400">Email:</span>
                        <p className="text-slate-900 dark:text-white font-medium break-all sm:break-words [overflow-wrap:anywhere]">
                          {getApplicantEmail(application)}
                        </p>
                      </div>
                      {application.coverLetter && (
                        <div className="min-w-0">
                          <span className="text-slate-500 dark:text-slate-400">Cover Letter:</span>
                          <p className="text-slate-900 dark:text-white font-medium break-words">
                            {application.coverLetter.length > 100
                              ? `${application.coverLetter.substring(0, 100)}...`
                              : application.coverLetter}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-4">
                    {application.cv && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleDownloadCV(application.cv!, getApplicantName(application))
                        }
                        className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-900/20"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download CV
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
                          type="button"
                          disabled={
                            isPending && variables?.id === application._id
                          }
                          onClick={() =>
                            updateApplicationStatus({
                              id: application._id,
                              status: 'accepted',
                            })
                          }
                          className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20"
                          title="Accept application"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          type="button"
                          disabled={
                            isPending && variables?.id === application._id
                          }
                          onClick={() =>
                            updateApplicationStatus({
                              id: application._id,
                              status: 'rejected',
                            })
                          }
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                          title="Reject application"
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
              Your applications will appear here once job seekers apply to your postings
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
