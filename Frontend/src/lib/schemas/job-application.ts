import { z } from 'zod'

/** Modal fields + CV file content (data URL) validated together on submit. */
export const jobApplyModalSchema = z.object({
  coverLetter: z
    .string()
    .max(1000, 'Cover letter must be at most 1000 characters'),
  cvDataUrl: z
    .string()
    .min(1, 'Please upload your CV (PDF or Word, max 5MB)'),
})

export type JobApplyModalInput = z.infer<typeof jobApplyModalSchema>
