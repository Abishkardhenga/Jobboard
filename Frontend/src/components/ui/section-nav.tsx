import { useNavigate, useLocation } from 'react-router-dom'
import { Briefcase, Package } from 'lucide-react'

interface NavItem {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  path: string
}

interface SectionNavProps {
  userRole: 'client' | 'jobseeker' | 'freelancer' | 'jobprovider'
}

export function SectionNav({ userRole }: SectionNavProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems: Record<string, NavItem[]> = {
    client: [
      {
        id: 'services',
        label: 'Services',
        icon: Package,
        path: '/client/browse-services'
      },
      {
        id: 'jobs',
        label: 'Jobs',
        icon: Briefcase,
        path: '/jobseeker/browse-jobs'
      }
    ],
    jobseeker: [
      {
        id: 'jobs',
        label: 'Jobs',
        icon: Briefcase,
        path: '/jobseeker/browse-jobs'
      },
      {
        id: 'services',
        label: 'Services',
        icon: Package,
        path: '/client/browse-services'
      }
    ],
    freelancer: [
      {
        id: 'my-services',
        label: 'My Services',
        icon: Package,
        path: '/freelancer/dashboard'
      }
    ],
    jobprovider: [
      {
        id: 'my-jobs',
        label: 'My Jobs',
        icon: Briefcase,
        path: '/jobprovider/dashboard'
      }
    ]
  }

  const items = navItems[userRole] || []

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 mb-6">
      <div className="flex gap-1 p-2">
        {items.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200
                ${active
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
