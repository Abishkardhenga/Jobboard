import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { SectionNav } from '@/components/ui/section-nav'
import { Search, Filter, MapPin, Briefcase, DollarSign, Clock, Building2 } from 'lucide-react'
import { useJobs } from "@/hooks/useJobsApi"
import { useApplyForJob } from "@/hooks/useApplicationsApi"

export function BrowseJobsPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedJobType, setSelectedJobType] = useState('all')
  const [selectedExperience, setSelectedExperience] = useState('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const { data: jobsData, isLoading: jobsLoading } = useJobs(page, limit)
  const { mutate: applyForJob, isPending: isApplying } = useApplyForJob()

  // Filter jobs based on search and filters
  const filteredJobs =
    jobsData?.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        false
      const matchesType =
        selectedJobType === "all" ||
        job.jobType?.toLowerCase() === selectedJobType.toLowerCase()
      const matchesExperience =
        selectedExperience === "all" ||
        job.experienceLevel?.toLowerCase() === selectedExperience.toLowerCase()

      return matchesSearch && matchesType && matchesExperience
    }) || []

  const handleApply = (jobId: string) => {
    applyForJob(
      { jobId },
      {
        onSuccess: () => {
          alert("Application submitted successfully!")
        },
      }
    )
  }

  return (
    <DashboardLayout title="Browse Jobs" role="Job Seeker">
      <div className="space-y-6">
        {/* Search & Filter Section */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for jobs, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              {/* Job Type Filter */}
              <div className="flex-1 relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select
                  value={selectedJobType}
                  onChange={(e) => setSelectedJobType(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                  <option value="all">All Job Types</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                  <option value="internship">Internship</option>
                </select>
              </div>

              {/* Experience Filter */}
              <div className="flex-1 relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select
                  value={selectedExperience}
                  onChange={(e) => setSelectedExperience(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                  <option value="all">All Experience Levels</option>
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="senior">Senior</option>
                  <option value="lead">Lead/Principal</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-slate-600 dark:text-slate-400">
            Showing{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {filteredJobs.length}
            </span>{" "}
            jobs
          </p>
        </div>

        {/* Jobs List */}
        {jobsLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Loading jobs...
            </p>
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Job Icon */}
                  <div className="shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center text-3xl">
                      💼
                    </div>
                  </div>

                  {/* Job Info */}
                  <div className="flex-1 space-y-3">
                    {/* Title & Company */}
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                        <Building2 className="w-4 h-4" />
                        <span>{job.companyName || "Company"}</span>
                      </div>
                    </div>

                    {/* Job Details */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location || "Remote"}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <Briefcase className="w-4 h-4" />
                        <span>{job.jobType || "Full Time"}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span>
                          {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-medium">
                        {job.experienceLevel || "Intermediate"}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium">
                        {job.jobType || "Full Time"}
                      </span>
                    </div>

                    {/* Description Preview */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {job.description}
                    </p>
                  </div>

                  {/* Salary & Apply Button */}
                  <div className="shrink-0 flex flex-col items-end justify-between gap-4">
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400 mb-1">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-xs">yearly</span>
                      </div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">
                        ${job.salary?.toFixed(0) || "Varies"}
                      </div>
                    </div>
                    <Button
                      onClick={() => handleApply(job.id)}
                      disabled={isApplying}
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 whitespace-nowrap"
                    >
                      {isApplying ? "Applying..." : "Apply Now"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <Search className="w-16 h-16 mx-auto text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              No jobs found
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
