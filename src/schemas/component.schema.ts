import { z } from 'zod'

export const componentTypeSchema = z.enum(['NOTE', 'CALENDAR', 'CHECKLIST'])

export const noteDataSchema = z.object({
  plainText: z.string(),
  richText: z.string(),
  images: z.array(z.string()).optional(),
})

export const dataSchemaByType: Partial<Record<z.infer<typeof componentTypeSchema>, z.ZodType>> = {
  NOTE: noteDataSchema,
}

export const toggleTagSchema = z.object({
  tagId: z.string().min(1),
})

export const createComponentSchema = z.object({
  name: z.string().min(1).max(255),
  type: componentTypeSchema.optional().default('NOTE'),
  data: z.record(z.string(), z.unknown()).optional().default({}),
  pin_up: z.boolean().optional(),
  position: z.number().int().optional(),
  color: z.string().optional(),
  status: z.string().optional(),
  favorite: z.boolean().optional(),
})

export const updateComponentSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  type: componentTypeSchema.optional(),
  data: z.record(z.string(), z.unknown()).optional(),
  pin_up: z.boolean().optional(),
  position: z.number().int().optional(),
  color: z.string().optional(),
  status: z.string().optional(),
  favorite: z.boolean().optional(),
})