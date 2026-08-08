import { Router } from 'express'
import {
  getComponents,
  createComponent,
  updateComponent,
  deleteComponent,
  toggleComponentTag,
} from '../controllers/component.controller'
import {
  getAttachments,
  createAttachment,
  updateAttachment,
  deleteAttachment,
} from '../controllers/attachment.controller'
import { authMiddleware } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { validateComponentData } from '../middleware/validateComponentData'
import { createComponentSchema, updateComponentSchema, toggleTagSchema } from '../schemas/component.schema'
import { createAttachmentSchema, updateAttachmentSchema } from '../schemas/attachment.schema'

const router = Router()
router.use(authMiddleware)

router.get('/:vaultId/components', getComponents)
router.post('/:vaultId/components', validate(createComponentSchema), validateComponentData, createComponent)
router.put('/:vaultId/components/:componentId', validate(updateComponentSchema), validateComponentData, updateComponent)
router.delete('/:vaultId/components/:componentId', deleteComponent)

router.get('/:vaultId/components/:componentId/attachments', getAttachments)
router.post('/:vaultId/components/:componentId/attachments', validate(createAttachmentSchema), createAttachment)
router.put('/:vaultId/components/:componentId/attachments/:attachmentId', validate(updateAttachmentSchema), updateAttachment)
router.delete('/:vaultId/components/:componentId/attachments/:attachmentId', deleteAttachment)

router.post('/:vaultId/components/:componentId/toggle-tag', validate(toggleTagSchema), toggleComponentTag)

export default router