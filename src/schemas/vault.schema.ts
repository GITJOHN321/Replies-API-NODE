import { z } from 'zod'

export const createVaultSchema = z.object({
  vaultname: z.string().min(1).max(100),
})

export const updateVaultSchema = z.object({
  vaultname: z.string().min(1).max(100).optional(),
})
