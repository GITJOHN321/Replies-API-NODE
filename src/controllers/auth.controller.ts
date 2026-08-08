import type { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import { prisma } from '../lib/prisma'
import { signToken } from '../lib/jwt'

export async function register(req: Request, res: Response) {
  const { username, email, password } = req.body as { username: string; email: string; password: string }
  const exists = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } })
  if (exists) {
    res.status(409).json({ error: 'Email or username already in use', details: null })
    return
  }

  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({ data: { username, email, password: hashed } })
  console.log('register', { username, email })

  res.status(201).json({ id_user: user.id_user, username: user.username, email: user.email })
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string }
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401).json({ error: 'Invalid credentials', details: null })
    return
  }

  const token = signToken({ id_user: user.id_user })
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 * 1000 })
  console.log('user login')

  res.json({ id_user: user.id_user, username: user.username, email: user.email })
}

export async function me(req: Request, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id_user: req.userId },
    select: { id_user: true, username: true, email: true, status: true, type: true, configuration: true, createdAt: true },
  })
  if (!user) {
    res.status(404).json({ error: 'User not found', details: null })
    return
  }
  res.json(user)
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie('token')
  console.log('Login finish')
  res.json({ message: 'Logged out' })
}

export async function changePassword(req: Request, res: Response) {
  const { currentPassword, newPassword } = req.body as { currentPassword: string; newPassword: string }
  const user = await prisma.user.findUnique({ where: { id_user: req.userId } })
  if (!user) {
    res.status(404).json({ error: 'User not found', details: null })
    return
  }

  const valid = await bcrypt.compare(currentPassword, user.password)
  if (!valid) {
    res.status(401).json({ error: 'Current password is incorrect', details: null })
    return
  }

  const hashed = await bcrypt.hash(newPassword, 10)
  await prisma.user.update({ where: { id_user: req.userId }, data: { password: hashed } })

  res.json({ message: 'Password updated' })
}
