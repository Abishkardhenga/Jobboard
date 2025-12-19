import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { PlusCircle, ClipboardList, Users, Briefcase, Eye, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMyJobs } from "@/hooks/useJobsApi"

const jobproviderSections = [
  {
    title: "Post a Job",
    description: "Create new job listings for your company",
    icon: PlusCircle,
    color: "blue",
    gradient: "from-blue-500 to-blue-600",
    bgGradient:
      "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
  },
  {
    title: "My Job Listings",
    description: "Manage all your active and closed positions",
    icon: ClipboardList,
    color: "orange",
    gradient: "from-orange-500 to-orange-600",
    bgGradient:
      "from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20",
  },
  {
    title: "Applicants",
    description: "Review and manage job applications",
    icon: Users,
    color: "green",
    gradient: "from-green-500 to-green-600",
    bgGradient:
      "from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20",
  },
]

export function JobProviderDashboard() {
  const navigate = useNavigate()
  const { data: jobsData, isLoading: jobsLoading } = useMyJobs()

  // Calculate stats from real data
  const activeJobs = jobsData?.filter((j) => j.posted_by === "open").length || 0
  const totalApplications = 0

  const stats = [
    {
      label: "Active Jobs",
      value: activeJobs.toString(),
      icon: Briefcase,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: "Total Jobs",
      value: (jobsData?.length || 0).toString(),
      icon: Eye,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      label: "Applications",
      value: totalApplications.toString(),
      icon: UserCheck,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
  ]

  return (
    <DashboardLayout title="Job Provider Dashboard" role="Job Provider">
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
        {jobproviderSections.map((section, index) => {
          const Icon = section.icon
          const itemCount =
            section.title === "My Job Listings"
              ? jobsData?.length || 0
              : section.title === "Applicants"
              ? totalApplications
              : 0

          return (
            <div
              key={index}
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
            Your Job Listings
          </h2>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>

        {jobsLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Loading jobs...
            </p>
          </div>
        ) : jobsData && jobsData.length > 0 ? (
          <div className="space-y-4">
            {jobsData.slice(0, 5).map((job) => (
              <div
                key={job._id}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {job.title}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Status:{" "}
                    <span
                      className={`capitalize font-medium ${
                        job.posted_by === "open"
                          ? "text-green-600"
                          : "text-gray-600"
                      }`}
                    >
                      {job.posted_by}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">
                    0 applicants
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    ${parseFloat(job.salary).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <PlusCircle className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No jobs posted yet
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Start by posting your first job!
            </p>
            <Button
              onClick={() => navigate("/jobprovider/post-job")}
              className="mt-6 bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700"
            >
              Post a Job
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
