import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Layout } from '@/components/ui/layout'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import { Briefcase, Users, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react'

interface LocationState {
  platform?: 'freelancing' | 'jobportal'
}

export function PlatformSelectionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { selectPlatform } = usePlatformStore()
  
  useEffect(() => {
    const incomingPlatform = (location.state as LocationState | null)?.platform
    if (incomingPlatform) {
      selectPlatform(incomingPlatform)
    }
  }, [location.state, selectPlatform])

  const handlePlatformSelect = (platform: 'freelancing' | 'jobportal') => {
    selectPlatform(platform)
    navigate('/onboarding/role')
  }

  return (
    <Layout className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900/20 dark:to-slate-900 -z-10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40 -z-10" />

      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="w-full max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Header */}
          <div className="text-center mb-12">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="mb-8 group hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Button>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 border border-purple-200 dark:border-purple-800 mb-6">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-900 dark:text-purple-100">
                Step 1 of 2
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
              Select Your Platform
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Choose the platform that best fits your needs and goals
            </p>
          </div>

          {/* Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Freelancing Platform */}
            <div
              onClick={() => handlePlatformSelect('freelancing')}
              className="group relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-2 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative p-8">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                  Freelancing Platform
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  Perfect for service providers and clients looking to collaborate on projects.
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {[
                    'Post and browse services',
                    'Project-based work',
                    'Direct messaging',
                    'Portfolio showcase'
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                  Choose Freelancing
                  <Briefcase className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>

            {/* Job Portal */}
            <div
              onClick={() => handlePlatformSelect('jobportal')}
              className="group relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-2 border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative p-8">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                  Job Portal
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  The ultimate destination for employment opportunities and recruitment.
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {[
                    'Browse job listings',
                    'Apply to positions',
                    'Company profiles',
                    'Application tracking'
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                  Choose Job Portal
                  <Users className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-12 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Not sure which one to choose? You can always explore both platforms later.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
