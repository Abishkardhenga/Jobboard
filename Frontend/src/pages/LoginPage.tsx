import { useState, useEffect, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Layout } from "@/components/ui/layout"
import { useAuthStore } from "@/hooks/useAuthStore"
import { usePlatformStore } from "@/hooks/usePlatformStore"
import { useLogin } from "@/hooks/useAuthApi"
import Cookies from "js-cookie"

interface FormData {
  email: string
  password: string
}

interface FormErrors {
  email?: string
  password?: string
}

export function LoginPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, login } = useAuthStore()
  const { selectRole, selectPlatform } = usePlatformStore()
  const { mutate: loginMutate, isPending } = useLogin()
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  // If already authenticated, redirect based on existing role
  useEffect(() => {
    if (!isAuthenticated || !user?.role) return

    const dashboardPaths: Record<string, string> = {
      freelancer: "/freelancer/dashboard",
      client: "/client/browse-services",
      jobseeker: "/jobseeker/dashboard",
      jobprovider: "/jobprovider/dashboard",
    }

    navigate(dashboardPaths[user.role] || "/onboarding/platform")
  }, [isAuthenticated, user?.role, navigate])

  const validateEmail = (email: string): string | undefined => {
    if (!email.trim()) {
      return "Email is required"
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address"
    }
    return undefined
  }

  const validatePassword = (password: string): string | undefined => {
    if (!password) {
      return "Password is required"
    }
    if (password.length < 6) {
      return "Password must be at least 6 characters"
    }
    return undefined
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    const emailError = validateEmail(formData.email)
    if (emailError) newErrors.email = emailError

    const passwordError = validatePassword(formData.password)
    if (passwordError) newErrors.password = passwordError

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    loginMutate(
      {
        email: formData.email,
        password: formData.password,
      },
      {
        onSuccess: (response) => {
          // Save token to cookies
          Cookies.set("access_token", response.accessToken, { expires: 7 })

          // Set user in auth store
          const user = {
            name: response.user.name,
            email: response.user.email,
            role: response.user.role,
            platform: response.user.platform,
          }
          login(user)

          // Sync with platform store
          if (response.user.platform) selectPlatform(response.user.platform)
          if (response.user.role) selectRole(response.user.role)

          // Redirect based on role (client goes to browse services)
          const dashboardPaths: Record<string, string> = {
            freelancer: "/freelancer/dashboard",
            client: "/client/browse-services",
            jobseeker: "/jobseeker/dashboard",
            jobprovider: "/jobprovider/dashboard",
          }

          navigate(
            dashboardPaths[response.user.role as string] ||
              "/onboarding/platform"
          )
        },
      }
    )
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border ${
      hasError
        ? "border-red-500 dark:border-red-500"
        : "border-slate-200 dark:border-slate-800"
    } bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
      hasError
        ? "focus:ring-red-500/30 focus:border-red-500"
        : "focus:ring-primary/30 focus:border-primary"
    }`

  return (
    <Layout className="flex min-h-screen items-center justify-center py-16">
      <Card className="w-full max-w-xl shadow-lg">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-primary font-semibold">
              Welcome back
            </p>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Log in to JobBoard
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Continue where you left off on the freelancing or job portal
              platforms.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </label>
              <input
                className={inputClass(!!errors.email)}
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                disabled={isPending}
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <input
                className={inputClass(!!errors.password)}
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                disabled={isPending}
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base"
              disabled={isPending}
            >
              {isPending ? "Logging in..." : "Log in"}
            </Button>
          </form>

          <div className="text-sm text-slate-600 dark:text-slate-400">
            New here?{" "}
            <Link
              to="/signup"
              className="text-primary font-medium hover:underline"
            >
              Create an account
            </Link>
          </div>
        </div>
      </Card>
    </Layout>
  )
}
