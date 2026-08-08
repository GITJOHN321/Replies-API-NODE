import { Router } from 'express'
import { getTags, createTag, updateTag, deleteTag } from '../controllers/tag.controller'
import { authMiddleware } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { createTagSchema, updateTagSchema } from '../schemas/tag.schema'

const router = Router()
router.use(authMiddleware)

router.get('/', getTags)
router.post('/', validate(createTagSchema), createTag)
router.put('/:id', validate(updateTagSchema), updateTag)
router.delete('/:id', deleteTag)

export default router