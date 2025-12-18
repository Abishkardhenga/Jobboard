import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { User, LayoutDashboard, LogOut, Briefcase } from 'lucide-react'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import { useAuthStore } from '@/hooks/useAuthStore'

interface NavbarProps {
  user?: {
    name: string
    email: string
    role?: 'freelancer' | 'client' | 'jobseeker' | 'jobprovider'
  } | null
}

export function Navbar({ user }: NavbarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const { role: platformRole, reset: resetPlatform } = usePlatformStore()
  const { logout: logoutAuth } = useAuthStore()

  // Use user's role from auth store, otherwise fallback to platform store
  const role = user?.role || platformRole

  // Check if we're on an auth page
  const isLoginPage = location.pathname === '/login'
  const isSignupPage = location.pathname === '/signup'

  const handleLogout = () => {
    resetPlatform()
    logoutAuth()
    navigate('/login')
  }

  const getDashboardPath = () => {
    switch (role) {
      case 'freelancer':
        return '/freelancer/dashboard'
      case 'client':
        return '/client/dashboard'
      case 'jobseeker':
        return '/jobseeker/dashboard'
      case 'jobprovider':
        return '/jobprovider/dashboard'
      default:
        return '/onboarding/platform'
    }
  }

  const getRoleLabel = () => {
    switch (role) {
      case 'freelancer':
        return 'Freelancer'
      case 'client':
        return 'Client'
      case 'jobseeker':
        return 'Job Seeker'
      case 'jobprovider':
        return 'Job Provider'
      default:
        return 'User'
    }
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Briefcase className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              JobBoard
            </span>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <ModeToggle />

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 px-3 py-2 h-auto"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="hidden md:flex flex-col items-start">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        {user.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {getRoleLabel()}
                      </span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{user.name}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {user.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate(getDashboardPath())}>
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                {/* Show context-aware auth buttons */}
                {isSignupPage ? (
                  // On signup page, only show login button
                  <Button variant="ghost" onClick={() => navigate('/login')}>
                    Log in
                  </Button>
                ) : isLoginPage ? (
                  // On login page, only show signup button
                  <Button onClick={() => navigate('/signup')}>Sign up</Button>
                ) : (
                  // On other pages, show both buttons
                  <>
                    <Button variant="ghost" onClick={() => navigate('/login')}>
                      Log in
                    </Button>
                    <Button onClick={() => navigate('/signup')}>Sign up</Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
