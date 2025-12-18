import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Layout } from '@/components/ui/layout'
import { Briefcase, Users, Rocket, Shield, TrendingUp, Award } from 'lucide-react'

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <Layout className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900/20 dark:to-slate-900 -z-10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40 -z-10" />

      <div className="flex flex-col items-center justify-center py-20 px-4 relative">
        {/* Hero Section */}
        <div className="text-center max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200 dark:border-blue-800 mb-8">
            <Rocket className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
              Your Career Journey Starts Here
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent leading-tight">
            JobBoard
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Connect Talent with Opportunity
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            Whether you're seeking freelance work or full-time employment, we've got you covered.
            Choose your platform and unlock endless possibilities.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Button
              size="lg"
              onClick={() => navigate('/onboarding/platform')}
              className="px-10 py-6 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Get Started
              <Rocket className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/client/browse-services')}
              className="px-10 py-6 text-lg border-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
            >
              Browse More
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mb-20 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">10K+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">5K+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Jobs Posted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">98%</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="w-full max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Why Choose JobBoard?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Freelancing Platform */}
            <div className="group p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Freelancing Platform
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Offer your services or hire talented freelancers for your projects. Perfect for flexible work arrangements.
              </p>
            </div>

            {/* Job Portal */}
            <div className="group p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Job Portal
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Post jobs or apply to opportunities that match your skills. Find your dream career or perfect candidate.
              </p>
            </div>

            {/* Secure Platform */}
            <div className="group p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-green-300 dark:hover:border-green-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Secure & Trusted
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Your data and transactions are protected with industry-leading security measures and encryption.
              </p>
            </div>

            {/* Growth Opportunities */}
            <div className="group p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Career Growth
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Access resources, training, and opportunities to level up your skills and advance your career.
              </p>
            </div>

            {/* Quality Assurance */}
            <div className="group p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-pink-300 dark:hover:border-pink-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 dark:from-pink-600 dark:to-pink-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Verified Professionals
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Work with verified professionals and companies. Quality and reliability guaranteed.
              </p>
            </div>

            {/* 24/7 Support */}
            <div className="group p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 dark:from-cyan-600 dark:to-cyan-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                24/7 Support
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Our dedicated support team is always ready to help you succeed on your journey.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-sm text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row gap-2 items-center justify-center">
          <span>Already using JobBoard?</span>
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Log in
          </Link>
          <span className="hidden sm:inline">•</span>
          <span>New here?</span>
          <Link to="/signup" className="text-primary font-semibold hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </Layout>
  )
}
