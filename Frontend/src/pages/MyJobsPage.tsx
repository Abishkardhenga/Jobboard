import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus, Trash2, Edit, Eye } from 'lucide-react'
import { useMyJobs } from '@/hooks/useJobsApi'
import type { Job } from '@/types/api'

export function MyJobsPage() {
  const navigate = useNavigate()
  const { data: jobsData } = useMyJobs()

  // Normalize data - handle both direct arrays and nested responses
  const jobsList: Job[] = Array.isArray(jobsData)
    ? jobsData
    : (jobsData as any)?.jobs || (jobsData as any)?.data || []

  return (
    <DashboardLayout title="My Job Listings" role="Job Provider">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              onClick={() => navigate("/jobprovider/dashboard")}
              className="mb-4 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              My Job Listings
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage all your active and closed job postings
            </p>
          </div>
          <Button
            onClick={() => navigate("/jobprovider/post-job")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Post New Job
          </Button>
        </div>

        {/* Jobs List */}
        {jobsList.length > 0 ? (
          <div className="space-y-6">
            {jobsList.map((job) => (
              <div
                key={job._id}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Company:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {job.company}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Location:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {job.location}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Job Type:</span>
                        <p className="text-slate-900 dark:text-white font-medium capitalize">
                          {job.job_type?.replace("-", " ")}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Experience:</span>
                        <p className="text-slate-900 dark:text-white font-medium capitalize">
                          {job.experienceLevel}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Salary:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          ${job.salary} {job.salaryType}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Posted:</span>
                        <p className="text-slate-900 dark:text-white font-medium">
                          {new Date(job.posted_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-orange-900/20"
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
              No job listings yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mb-6">
              Start by posting your first job to attract qualified candidates
            </p>
            <Button
              onClick={() => navigate("/jobprovider/post-job")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Post Your First Job
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
