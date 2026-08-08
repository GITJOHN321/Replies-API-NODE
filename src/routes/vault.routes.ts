import { Router } from 'express'
import { getVaults, getVault, createVault, updateVault, deleteVault } from '../controllers/vault.controller'
import { authMiddleware } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { createVaultSchema, updateVaultSchema } from '../schemas/vault.schema'

const router = Router()
router.use(authMiddleware)

router.get('/', getVaults)
router.get('/:id', getVault)
router.post('/', validate(createVaultSchema), createVault)
router.put('/:id', validate(updateVaultSchema), updateVault)
router.delete('/:id', deleteVault)

export default router