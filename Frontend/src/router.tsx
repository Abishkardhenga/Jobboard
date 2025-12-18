import { createBrowserRouter } from 'react-router-dom'
import { LandingPage } from '@/pages/LandingPage'
import { PlatformSelectionPage } from '@/pages/PlatformSelectionPage'
import { RoleSelectionPage } from '@/pages/RoleSelectionPage'
import { LoginPage } from '@/pages/LoginPage'
import { SignUpPage } from '@/pages/SignUpPage'
import { FreelancerDashboard } from '@/pages/FreelancerDashboard'
import { ClientDashboard } from '@/pages/ClientDashboard'
import { JobSeekerDashboard } from '@/pages/JobSeekerDashboard'
import { JobProviderDashboard } from '@/pages/JobProviderDashboard'
import { PostServicePage } from '@/pages/PostServicePage'
import { PostJobPage } from '@/pages/PostJobPage'
import { BrowseServicesPage } from '@/pages/BrowseServicesPage'
import { BrowseJobsPage } from '@/pages/BrowseJobsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/onboarding/platform',
    element: <PlatformSelectionPage />,
  },
  {
    path: '/onboarding/role',
    element: <RoleSelectionPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/signup',
    element: <SignUpPage />,
  },
  {
    path: '/freelancer/dashboard',
    element: <FreelancerDashboard />,
  },
  {
    path: '/freelancer/post-service',
    element: <PostServicePage />,
  },
  {
    path: '/client/dashboard',
    element: <ClientDashboard />,
  },
  {
    path: '/client/browse-services',
    element: <BrowseServicesPage />,
  },
  {
    path: '/jobseeker/dashboard',
    element: <JobSeekerDashboard />,
  },
  {
    path: '/jobseeker/browse-jobs',
    element: <BrowseJobsPage />,
  },
  {
    path: '/jobprovider/dashboard',
    element: <JobProviderDashboard />,
  },
  {
    path: '/jobprovider/post-job',
    element: <PostJobPage />,
  },
])
