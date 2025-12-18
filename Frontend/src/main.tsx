import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { ThemeProvider } from "@/components/theme-provider"
import { PlatformProvider } from '@/hooks/usePlatformStore'
import { AuthProvider } from '@/hooks/useAuthStore'
import { router } from './router'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AuthProvider>
        <PlatformProvider>
          <RouterProvider router={router} />
        </PlatformProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
)
