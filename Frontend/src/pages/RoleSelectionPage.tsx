import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Layout } from '@/components/ui/layout'
import { usePlatformStore } from '@/hooks/usePlatformStore'

type LocationState = {
  platform?: 'freelancing' | 'jobportal'
}

export function RoleSelectionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { platform, selectPlatform, selectRole } = usePlatformStore()

  const platformFromState = (location.state as LocationState | null)?.platform ?? null
  const activePlatform = platform || platformFromState

  useEffect(() => {
    if (!platform && platformFromState) {
      selectPlatform(platformFromState)
    }
  }, [platform, platformFromState, selectPlatform])

  useEffect(() => {
    if (!platform && !platformFromState) {
      navigate('/onboarding/platform')
    }
  }, [platform, platformFromState, navigate])

  const roles = useMemo(
    () => {
      if (activePlatform === 'freelancing') {
        return [
          { id: 'freelancer', name: 'Freelancer', description: 'Offer your services and skills to clients' },
          { id: 'client', name: 'Client', description: 'Hire freelancers to complete your projects' },
        ]
      }

      if (activePlatform === 'jobportal') {
        return [
          { id: 'jobseeker', name: 'Job Seeker', description: 'Find and apply to job opportunities' },
          { id: 'jobprovider', name: 'Job Provider', description: 'Post jobs and hire talent' },
        ]
      }

      return []
    },
    [activePlatform]
  )

  const handleRoleSelect = (roleId: string) => {
    selectRole(roleId as any)

    const roleRoutes: Record<string, string> = {
      freelancer: '/freelancer/dashboard',
      client: '/client/dashboard',
      jobseeker: '/jobseeker/dashboard',
      jobprovider: '/jobprovider/dashboard',
    }

    navigate(roleRoutes[roleId])
  }

  if (!activePlatform) return null

  return (
    <Layout className="flex flex-col items-center justify-center py-20">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <Button
            variant="ghost"
            onClick={() => navigate('/onboarding/platform')}
            className="mb-6 justify-start px-0"
          >
            ← Back to Platform Selection
          </Button>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Select Your Role
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Choose how you want to use {activePlatform === 'freelancing' ? 'the Freelancing Platform' : 'the Job Portal'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => (
            <Card
              key={role.id}
              interactive={true}
              onClick={() => handleRoleSelect(role.id)}
              className="flex flex-col"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {role.name}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 flex-1">
                {role.description}
              </p>
              <Button className="w-full">Continue as {role.name}</Button>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  )
}
