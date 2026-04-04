import { z } from 'zod'

const jobTypeEnum = z.enum([
  'full-time',
  'part-time',
  'contract',
  'freelance',
  'internship',
])

const experienceEnum = z.enum(['entry', 'intermediate', 'senior', 'lead'])

const salaryTypeEnum = z.enum(['yearly', 'monthly', 'hourly'])

export const postJobSchema = z.object({
  title: z.string().trim().min(1, 'Job title is required').max(200),
  company: z.string().trim().min(1, 'Company name is required'),
  location: z.string().trim().min(1, 'Location is required'),
  job_type: jobTypeEnum,
  experienceLevel: experienceEnum,
  salary: z
    .string()
    .min(1, 'Salary is required')
    .refine(
      (s) => {
        const n = parseFloat(s.replace(/[^0-9.]/g, ''))
        return !Number.isNaN(n) && n > 0
      },
      { message: 'Enter a valid salary' }
    ),
  salaryType: salaryTypeEnum,
  description: z
    .string()
    .trim()
    .min(20, 'Description must be at least 20 characters'),
  requirements: z.string().optional(),
  benefits: z.string().optional(),
})

export type PostJobFormInput = z.infer<typeof postJobSchema>
