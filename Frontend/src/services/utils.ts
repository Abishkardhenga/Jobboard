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

// Toast notifications (placeholder for toaster from UI library)
// Import from your actual toaster component when available
interface ToasterOptions {
  title: string
  description?: string
  closable?: boolean
}

// Simple console-based toaster for now (replace with actual toaster when UI library provides it)
const createToaster = () => ({
  success: (options: ToasterOptions) => {
    console.log('✅ Success:', options.title, options.description)
  },
  error: (options: ToasterOptions) => {
    console.error('❌ Error:', options.title, options.description)
  },
  info: (options: ToasterOptions) => {
    console.info('ℹ️ Info:', options.title, options.description)
  },
  warning: (options: ToasterOptions) => {
    console.warn('⚠️ Warning:', options.title, options.description)
  },
})

export const toaster = createToaster()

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
