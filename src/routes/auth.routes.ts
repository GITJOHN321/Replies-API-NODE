import { Router } from 'express'
import { register, login, me, logout, changePassword } from '../controllers/auth.controller'
import { authMiddleware } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { registerSchema, loginSchema, changePasswordSchema } from '../schemas/auth.schema'

const router = Router()

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.get('/me', authMiddleware, me)
router.post('/logout', authMiddleware, logout)
router.put('/change-password', authMiddleware, validate(changePasswordSchema), changePassword)

export default router