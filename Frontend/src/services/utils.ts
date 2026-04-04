// Password strength calculation
export function calculatePasswordStrength(password: string): number {
  let strength = 0
  if (password.length >= 8) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[a-z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[^A-Za-z0-9]/.test(password)) strength++
  return strength
}

export function getStrengthLabel(strength: number) {
  if (strength <= 2) return { color: 'red-500', label: 'Weak' }
  if (strength <= 4) return { color: 'yellow-500', label: 'Moderate' }
  return { color: 'green-500', label: 'Strong' }
}

// Toast notifications using react-hot-toast
import toast from 'react-hot-toast'

interface ToasterOptions {
  title: string
  description?: string
  closable?: boolean
}

export const toaster = {
  success: (options: ToasterOptions) => {
    const message = options.description ? `${options.title}\n${options.description}` : options.title
    toast.success(message)
  },
  error: (options: ToasterOptions) => {
    const message = options.description ? `${options.title}\n${options.description}` : options.title
    toast.error(message)
  },
  info: (options: ToasterOptions) => {
    const message = options.description ? `${options.title}\n${options.description}` : options.title
    toast(message)
  },
  warning: (options: ToasterOptions) => {
    const message = options.description ? `${options.title}\n${options.description}` : options.title
    toast(message)
  },
}

export const handleSuccess = (title: string, description: string) => {
  toaster.success({
    title,
    description,
  })
}

export const handleError = (title: string, error?: Error) => {
  console.error(error)
  toaster.error({
    title,
    description: error?.message,
    closable: true,
  })
}
