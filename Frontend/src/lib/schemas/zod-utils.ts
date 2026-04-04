import { z } from 'zod'

/** Map Zod `flatten().fieldErrors` to a single string per field (first issue). */
export function zodErrorsToFieldMap(
  error: z.ZodError
): Record<string, string> {
  const fieldErrors = error.flatten().fieldErrors
  const out: Record<string, string> = {}
  for (const [key, messages] of Object.entries(fieldErrors)) {
    if (messages?.[0]) out[key] = messages[0]
  }
  return out
}
