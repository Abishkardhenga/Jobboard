import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import './index.css'
import { ThemeProvider } from "@/components/theme-provider"
import { PlatformProvider } from '@/hooks/usePlatformStore'
import { AuthProvider } from '@/hooks/useAuthStore'
import { ToasterProvider } from "@/components/Toaster"
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { router } from './router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    },
  },
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <AuthProvider>
            <PlatformProvider>
              <ToasterProvider />
              <RouterProvider router={router} />
            </PlatformProvider>
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>
)
