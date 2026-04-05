import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
})

export type LoginFormInput = z.infer<typeof loginSchema>

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters'),
    email: z.string().trim().email('Please enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    phone: z.string().refine(
      (val) => /^\d{10}$/.test(val.replace(/\D/g, '')),
      'Please enter a valid 10-digit phone number'
    ),
    profile_type: z.enum(['Individual', 'Company'], {
      message: 'Please select a profile type',
    }),
    platform: z.enum(['freelancing', 'jobportal'], {
      message: 'Please select a platform',
    }),
    role: z.string().min(1, 'Please select a role'),
    interests: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
  .superRefine((data, ctx) => {
    if (data.role === 'jobseeker' && !data.interests.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please add at least one interest',
        path: ['interests'],
      })
    }
  })

export type SignUpFormInput = z.infer<typeof signUpSchema>
