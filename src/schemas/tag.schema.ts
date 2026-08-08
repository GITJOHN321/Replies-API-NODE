import { z } from 'zod'

export const createTagSchema = z.object({
  tagname: z.string().min(1).max(50),
  color: z.string().optional().default('#6366f1'),
})

export const updateTagSchema = z.object({
  tagname: z.string().min(1).max(50).optional(),
  color: z.string().optional(),
})
