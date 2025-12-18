import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

type Platform = 'freelancing' | 'jobportal' | null
type Role = 'freelancer' | 'client' | 'jobseeker' | 'jobprovider' | null

type PlatformContextValue = {
  platform: Platform
  role: Role
  selectPlatform: (platform: Platform) => void
  selectRole: (role: Role) => void
  reset: () => void
}

const PlatformContext = createContext<PlatformContextValue | undefined>(undefined)

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [platform, setPlatform] = useState<Platform>(null)
  const [role, setRole] = useState<Role>(null)

  const value = useMemo(
    () => ({
      platform,
      role,
      selectPlatform: (p: Platform) => {
        setPlatform(p)
        setRole(null) // Reset role when platform changes
      },
      selectRole: (r: Role) => setRole(r),
      reset: () => {
        setPlatform(null)
        setRole(null)
      },
    }),
    [platform, role]
  )

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>
}

export function usePlatformStore() {
  const context = useContext(PlatformContext)

  if (!context) {
    throw new Error('usePlatformStore must be used within PlatformProvider')
  }

  return context
}
