import { z } from 'zod'

export const createAttachmentSchema = z.object({
  type: z.string().min(1).max(50),
  url: z.string().min(1),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const updateAttachmentSchema = z.object({
  type: z.string().min(1).max(50).optional(),
  url: z.string().min(1).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
})