import { useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { DashboardLayout } from "@/components/ui/dashboard-layout"
import { Button } from "@/components/ui/button"
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Building2,
  Sparkles,
  Upload,
  X,
  FileText,
} from "lucide-react"
import { useJobs } from "@/hooks/useJobsApi"
import { useApplyForJob, useMyApplications } from "@/hooks/useApplicationsApi"
import { useAuthStore } from "@/hooks/useAuthStore"
import { jobApplyModalSchema } from "@/lib/schemas/job-application"
import { zodErrorsToFieldMap } from "@/lib/schemas/zod-utils"
import { toast } from "react-hot-toast"
import type { Application, Job, PaginatedResponse } from "@/types/api"

function jobIdFromApplication(app: Application): string | undefined {
  if (typeof app.job_id === "string") return app.job_id
  const j = app.job_id as Job | undefined
  return j?._id
}

export function BrowseJobsPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedJobType, setSelectedJobType] = useState("all")
  const [selectedExperience, setSelectedExperience] = useState("all")

  // Application modal state
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null)
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [cvBase64, setCvBase64] = useState<string>("")
  const [coverLetter, setCoverLetter] = useState("")
  const [applyErrors, setApplyErrors] = useState<{
    coverLetter?: string
    cvDataUrl?: string
  }>({})

  const { data: jobsData, isLoading: jobsLoading } = useJobs() as {
    data: PaginatedResponse<Job> | undefined
    isLoading: boolean
  }
  const { mutate: applyForJob, isPending: isApplying } = useApplyForJob()
  const { data: myApplications } = useMyApplications()

  const appliedJobIds = useMemo(() => {
    const list = Array.isArray(myApplications) ? myApplications : []
    const ids = new Set<string>()
    for (const app of list) {
      const jid = jobIdFromApplication(app)
      if (jid) ids.add(jid)
    }
    return ids
  }, [myApplications])

  // Normalize jobs data - extract array from PaginatedResponse
  const jobsList: Job[] = jobsData?.jobs || jobsData?.data || []

  // Helper function to check if job matches user interests
  const isJobMatched = (job: Job): boolean => {
    if (!user?.interests || user.interests.length === 0) return false

    const jobTitle = job.title.toLowerCase()
    const jobDescription = job.description?.toLowerCase() || ""
    const jobRequirements = job.requirements?.toLowerCase() || ""
    const jobContent = `${jobTitle} ${jobDescription} ${jobRequirements}`

    return user.interests.some((interest) =>
      jobContent.includes(interest.toLowerCase())
    )
  }

  // Filter jobs based on search and filters
  const filteredJobs = jobsList.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false
    const matchesType =
      selectedJobType === "all" ||
      job.job_type?.toLowerCase() === selectedJobType.toLowerCase()
    const matchesExperience =
      selectedExperience === "all" ||
      job.experienceLevel?.toLowerCase() === selectedExperience.toLowerCase()

    return matchesSearch && matchesType && matchesExperience
  })

  // Sort matched jobs to top
  const sortedJobs = filteredJobs.sort((a, b) => {
    const aMatched = isJobMatched(a) ? 1 : 0
    const bMatched = isJobMatched(b) ? 1 : 0
    return bMatched - aMatched
  })

  const openApplicationModal = (jobId: string) => {
    setSelectedJobId(jobId)
    setShowApplicationModal(true)
    setCvFile(null)
    setCvBase64("")
    setCoverLetter("")
    setApplyErrors({})
  }

  const closeApplicationModal = () => {
    setShowApplicationModal(false)
    setSelectedJobId(null)
    setCvFile(null)
    setCvBase64("")
    setCoverLetter("")
    setApplyErrors({})
  }

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("CV file size must be less than 5MB")
        return
      }

      // Check file type
      const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
      if (!allowedTypes.includes(file.type)) {
        toast.error("CV must be a PDF or Word document")
        return
      }

      setCvFile(file)

      // Convert to base64
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setCvBase64(base64String)
        setApplyErrors((prev) => ({ ...prev, cvDataUrl: undefined }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleApply = () => {
    if (!selectedJobId) return

    const parsed = jobApplyModalSchema.safeParse({
      coverLetter,
      cvDataUrl: cvBase64,
    })

    if (!parsed.success) {
      const map = zodErrorsToFieldMap(parsed.error)
      setApplyErrors({
        coverLetter: map.coverLetter,
        cvDataUrl: map.cvDataUrl,
      })
      toast.error(map.cvDataUrl || map.coverLetter || "Please fix the form")
      return
    }

    setApplyErrors({})

    applyForJob(
      {
        job_id: selectedJobId,
        cv: cvBase64,
        coverLetter: coverLetter.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Application submitted successfully!")
          closeApplicationModal()
          setTimeout(() => {
            navigate("/jobseeker/my-applications")
          }, 1500)
        },
        onError: (error: any) => {
          const message =
            error?.response?.data?.message || "Failed to submit application"
          toast.error(message)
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
          <div className="flex items-center gap-4">
            <p className="text-slate-600 dark:text-slate-400">
              Showing{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {sortedJobs.length}
              </span>{" "}
              jobs
            </p>
            {user?.interests && user.interests.length > 0 && (
              <div className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Matched by interests
              </div>
            )}
          </div>
        </div>

        {/* Jobs List */}
        {jobsLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Loading jobs...
            </p>
          </div>
        ) : sortedJobs.length > 0 ? (
          <div className="space-y-4">
            {sortedJobs.map((job) => {
              const isMatched = isJobMatched(job)
              const hasApplied = appliedJobIds.has(job._id)
              return (
                <div
                  key={job._id}
                  className={`group bg-white dark:bg-slate-900 rounded-xl border ${
                    isMatched
                      ? "border-purple-300 dark:border-purple-700 shadow-md"
                      : "border-slate-200 dark:border-slate-800"
                  } p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Matched Badge */}
                    {isMatched && (
                      <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Matched
                      </div>
                    )}

                    {/* Job Icon */}
                    <div className="shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-green-600 dark:bg-green-700 flex items-center justify-center text-3xl">
                        💼
                      </div>
                    </div>

                    {/* Job Info */}
                    <div className="flex-1 space-y-3">
                      {/* Title & Company */}
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                          {job.title}
                        </h3>
                        {hasApplied && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                            Applied
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                        <Building2 className="w-4 h-4" />
                        <span>{job.company || "Company"}</span>
                      </div>

                      {/* Job Details */}
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location || "Remote"}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.job_type || "Full Time"}</span>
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
                          {job.job_type || "Full Time"}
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
                          ${job.salary || "Varies"}
                        </div>
                      </div>
                      {hasApplied ? (
                        <Button
                          type="button"
                          variant="outline"
                          disabled
                          className="whitespace-nowrap border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400"
                        >
                          Applied
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          onClick={() => openApplicationModal(job._id)}
                          disabled={isApplying}
                          className="bg-green-600 hover:bg-green-700 text-white whitespace-nowrap"
                        >
                          Apply Now
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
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

        {/* Application Modal */}
        {showApplicationModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Apply for Job
                </h2>
                <button
                  onClick={closeApplicationModal}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* CV Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Upload CV <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="cv-upload"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCvChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="cv-upload"
                      className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg hover:border-green-500 dark:hover:border-green-500 cursor-pointer transition-colors"
                    >
                      {cvFile ? (
                        <>
                          <FileText className="w-5 h-5 text-green-500" />
                          <span className="text-slate-900 dark:text-white font-medium">
                            {cvFile.name}
                          </span>
                          <span className="text-sm text-slate-500">
                            ({(cvFile.size / 1024).toFixed(1)} KB)
                          </span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-slate-400" />
                          <span className="text-slate-600 dark:text-slate-400">
                            Click to upload CV (PDF or Word, max 5MB)
                          </span>
                        </>
                      )}
                    </label>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Accepted formats: PDF, DOC, DOCX
                  </p>
                  {applyErrors.cvDataUrl && (
                    <p className="text-xs text-red-500 mt-1">{applyErrors.cvDataUrl}</p>
                  )}
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Cover Letter (Optional)
                  </label>
                  <textarea
                    value={coverLetter}
                    onChange={(e) => {
                      setCoverLetter(e.target.value)
                      if (applyErrors.coverLetter)
                        setApplyErrors((prev) => ({ ...prev, coverLetter: undefined }))
                    }}
                    placeholder="Tell the employer why you're a great fit for this position..."
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    rows={6}
                    maxLength={1000}
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {coverLetter.length}/1000 characters
                  </p>
                  {applyErrors.coverLetter && (
                    <p className="text-xs text-red-500 mt-1">{applyErrors.coverLetter}</p>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-800">
                <Button
                  variant="outline"
                  onClick={closeApplicationModal}
                  disabled={isApplying}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleApply}
                  disabled={isApplying || !cvBase64}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  {isApplying ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
