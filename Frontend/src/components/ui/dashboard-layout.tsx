import { ReactNode } from 'react'
import { Navbar } from './navbar'
import { useAuthStore } from '@/hooks/useAuthStore'

interface DashboardLayoutProps {
  children: ReactNode
  title: string
  role: string
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user } = useAuthStore()

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Navbar */}
      <Navbar user={user} />

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{title}</h1>
        {children}
      </main>
    </div>
  )
}
