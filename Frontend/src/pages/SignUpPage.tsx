import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Layout } from '@/components/ui/layout'
import { useAuthStore } from '@/hooks/useAuthStore'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import { useRegister } from "@/hooks/useAuthApi"
import Cookies from "js-cookie"

interface FormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  phone: string
  profile_type: string
  platform: string
  role: string
  interests: string
}

interface FormErrors {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
  phone?: string
  profile_type?: string
  platform?: string
  role?: string
  interests?: string
}

export function SignUpPage() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const { selectRole, selectPlatform } = usePlatformStore()
  const { mutate: registerMutate, isPending } = useRegister()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    profile_type: "",
    platform: "",
    role: "",
    interests: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validateName = (name: string): string | undefined => {
    if (!name.trim()) {
      return "Full name is required"
    }
    if (name.trim().length < 2) {
      return "Name must be at least 2 characters"
    }
    return undefined
  }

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
    if (password.length < 8) {
      return "Password must be at least 8 characters"
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter"
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter"
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number"
    }
    return undefined
  }

  const validateConfirmPassword = (
    confirmPassword: string,
    password: string
  ): string | undefined => {
    if (!confirmPassword) {
      return "Please confirm your password"
    }
    if (confirmPassword !== password) {
      return "Passwords do not match"
    }
    return undefined
  }

  const validatePlatform = (platform: string): string | undefined => {
    if (!platform) {
      return "Please select a platform"
    }
    return undefined
  }

  const validatePhone = (phone: string): string | undefined => {
    if (!phone.trim()) {
      return "Phone number is required"
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      return "Please enter a valid 10-digit phone number"
    }
    return undefined
  }

  const validateProfileType = (profileType: string): string | undefined => {
    if (!profileType) {
      return "Please select a profile type"
    }
    return undefined
  }

  const validateRole = (role: string): string | undefined => {
    if (!role) {
      return "Please select a role"
    }
    return undefined
  }
  const validateInterests = (
    interests: string,
    role: string
  ): string | undefined => {
    if (role === "jobseeker" && !interests.trim()) {
      return "Please add at least one interest"
    }
    return undefined
  }

  const getRoleOptions = (
    platform: string
  ): { label: string; value: string }[] => {
    if (platform === "freelancing") {
      return [
        { label: "Client", value: "client" },
        { label: "Freelancer", value: "freelancer" },
      ]
    } else if (platform === "jobportal") {
      return [
        { label: "Job Seeker", value: "jobseeker" },
        { label: "Job Provider", value: "jobprovider" },
      ]
    }
    return []
  }
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    const nameError = validateName(formData.name)
    if (nameError) newErrors.name = nameError

    const emailError = validateEmail(formData.email)
    if (emailError) newErrors.email = emailError

    const passwordError = validatePassword(formData.password)
    if (passwordError) newErrors.password = passwordError

    const confirmPasswordError = validateConfirmPassword(
      formData.confirmPassword,
      formData.password
    )
    if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError

    const phoneError = validatePhone(formData.phone)
    if (phoneError) newErrors.phone = phoneError

    const profileTypeError = validateProfileType(formData.profile_type)
    if (profileTypeError) newErrors.profile_type = profileTypeError

    const platformError = validatePlatform(formData.platform)
    if (platformError) newErrors.platform = platformError

    const roleError = validateRole(formData.role)
    if (roleError) newErrors.role = roleError

    const interestsError = validateInterests(formData.interests, formData.role)
    if (interestsError) newErrors.interests = interestsError

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    
    // If platform changes, clear role and interests
    if (name === 'platform') {
      setFormData((prev) => ({ ...prev, [name]: value, role: '', interests: '' }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }

    if (name === "password" && formData.confirmPassword) {
      if (errors.confirmPassword) {
        setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
      }
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    registerMutate(
      {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        profile_type: formData.profile_type as "Individual" | "Company",
        platform: formData.platform as "freelancing" | "jobportal",
        role: formData.role as
          | "freelancer"
          | "client"
          | "jobseeker"
          | "jobprovider",
        interests:
          formData.role === "jobseeker" && formData.interests
            ? formData.interests
                .split(",")
                .map((i) => i.trim())
                .filter((i) => i.length > 0)
            : undefined,
      },
      {
        onSuccess: (response) => {
          // Save token to cookies
          Cookies.set("access_token", response.accessToken, { expires: 7 })
          if (response.refreshToken) {
            Cookies.set("refresh_token", response.refreshToken, {
              expires: 30,
            })
          }

          // Set user in auth store with form data
          const user = {
            name: response.user.name,
            email: response.user.email,
            role: formData.role as
              | "freelancer"
              | "client"
              | "jobseeker"
              | "jobprovider",
            platform: formData.platform as "freelancing" | "jobportal",
          }
          login(user)

          // Sync with platform store
          selectPlatform(formData.platform as "freelancing" | "jobportal")
          selectRole(
            formData.role as
              | "freelancer"
              | "client"
              | "jobseeker"
              | "jobprovider"
          )

          // Navigate to dashboard based on selected role
          const dashboardPaths: Record<string, string> = {
            freelancer: "/freelancer/dashboard",
            client: "/client/dashboard",
            jobseeker: "/jobseeker/dashboard",
            jobprovider: "/jobprovider/dashboard",
          }

          navigate(
            dashboardPaths[formData.role as string] || "/onboarding/platform"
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
              Get Started
            </p>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Create your JobBoard account
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Sign up to start hiring, freelancing, or landing your next role.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Full name
                </label>
                <input
                  className={inputClass(!!errors.name)}
                  name="name"
                  placeholder="Alex Johnson"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isPending}
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                )}
              </div>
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Password
                </label>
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
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Confirm password
                </label>
                <input
                  className={inputClass(!!errors.confirmPassword)}
                  type="password"
                  name="confirmPassword"
                  placeholder="Repeat password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={isPending}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Phone number *
                </label>
                <input
                  className={inputClass(!!errors.phone)}
                  type="tel"
                  name="phone"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isPending}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Profile type *
                </label>
                <select
                  className={inputClass(!!errors.profile_type)}
                  name="profile_type"
                  value={formData.profile_type}
                  onChange={handleChange}
                  disabled={isPending}
                >
                  <option value="" disabled>
                    Select profile type
                  </option>
                  <option value="Individual">Individual</option>
                  <option value="Company">Company</option>
                </select>
                {errors.profile_type && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.profile_type}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Preferred platform
                </label>
                <select
                  className={inputClass(!!errors.platform)}
                  name="platform"
                  value={formData.platform}
                  onChange={handleChange}
                  disabled={isPending}
                >
                  <option value="" disabled>
                    Select platform
                  </option>
                  <option value="freelancing">Freelancing Platform</option>
                  <option value="jobportal">Job Portal</option>
                </select>
                {errors.platform && (
                  <p className="text-xs text-red-500 mt-1">{errors.platform}</p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Role *
                </label>
                <select
                  className={inputClass(!!errors.role)}
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={isPending || !formData.platform}
                >
                  <option value="" disabled>
                    Choose a role
                  </option>
                  {getRoleOptions(formData.platform).map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.role && (
                  <p className="text-xs text-red-500 mt-1">{errors.role}</p>
                )}
              </div>
            </div>

            {/* Interests field - only show for job seekers */}
            {formData.role === "jobseeker" && (
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Interests (for job matching) *
                </label>
                <textarea
                  className={inputClass(!!errors.interests)}
                  name="interests"
                  placeholder="Enter your interests separated by commas (e.g., React, Node.js, Python, Web Development)"
                  value={formData.interests}
                  onChange={handleChange}
                  disabled={isPending}
                  rows={3}
                />
                {errors.interests && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.interests}
                  </p>
                )}
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                  Add your technical skills and interests to help match with
                  relevant jobs
                </p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-12 text-base"
              disabled={isPending}
            >
              {isPending ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <div className="text-sm text-slate-600 dark:text-slate-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-medium hover:underline"
            >
              Log in
            </Link>
          </div>
        </div>
      </Card>
    </Layout>
  )
}
