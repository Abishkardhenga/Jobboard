import { ReactNode } from 'react'
import { Navbar } from '@/components/ui/navbar'
import { useAuthStore } from '@/hooks/useAuthStore'

interface LayoutProps {
  children: ReactNode
  className?: string
  showNavbar?: boolean
}

export function Layout({ children, className = '', showNavbar = true }: LayoutProps) {
  const { user } = useAuthStore()

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">
      {showNavbar && <Navbar user={user} />}

      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 ${className}`}>
        {children}
      </div>
    </div>
  )
}
