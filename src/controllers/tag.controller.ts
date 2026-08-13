import type { Request, Response } from 'express'
import { Prisma } from '@prisma/client'
import { prisma } from '../lib/prisma'

export async function getTags(req: Request, res: Response) {
  const filter = { userId: req.userId }
  const tags = await prisma.tag.findMany({ where: filter, orderBy: { createdAt: 'asc' } })
  res.json(tags)
}

export async function createTag(req: Request, res: Response) {
  const data = { ...(req.body as { tagname: string; color?: string }), userId: req.userId! }
  try {
    const tag = await prisma.tag.create({ data })
    res.status(201).json(tag)
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      res.status(409).json({ error: 'Tag name already exists', details: null })
      return
    }
    throw err
  }
}

export async function updateTag(req: Request, res: Response) {
  const id = req.params.id as string
  const where = { id_tag: id, userId: req.userId }
  const tag = await prisma.tag.findFirst({ where })
  if (!tag) {
    res.status(404).json({ error: 'Tag not found', details: null })
    return
  }

  const whereUnique = { id_tag: id }
  const updated = await prisma.tag.update({ where: whereUnique, data: req.body })
  res.json(updated)
}

export async function deleteTag(req: Request, res: Response) {
  const id = req.params.id as string
  const where = { id_tag: id, userId: req.userId }
  const tag = await prisma.tag.findFirst({ where })
  if (!tag) {
    res.status(404).json({ error: 'Tag not found', details: null })
    return
  }

  const whereUnique = { id_tag: id }
  await prisma.tag.delete({ where: whereUnique })
  res.json({ message: 'Tag deleted' })
}
