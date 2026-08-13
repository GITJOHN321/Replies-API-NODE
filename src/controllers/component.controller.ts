import type { Request, Response } from 'express'
import { Prisma } from '@prisma/client'
import { prisma } from '../lib/prisma'

export async function getComponents(req: Request, res: Response) {
  const vaultId = req.params.vaultId as string
  const filter = { vault: { id_vault: vaultId, userId: req.userId } }
  const components = await prisma.component.findMany({
    where: filter,
    include: { attachments: true, tags: { include: { tag: true } } },
    orderBy: { position: 'asc' },
  })
  res.json(components)
}

export async function createComponent(req: Request, res: Response) {
  const vaultId = req.params.vaultId as string
  const vaultFilter = { id_vault: vaultId, userId: req.userId }
  const vault = await prisma.vault.findFirst({ where: vaultFilter })
  if (!vault) {
    res.status(404).json({ error: 'Vault not found', details: null })
    return
  }

  const component = await prisma.component.create({ data: { ...req.body, data: req.body.data as Prisma.InputJsonValue, vaultId } })
  res.status(201).json(component)
}

export async function updateComponent(req: Request, res: Response) {
  const componentId = req.params.componentId as string
  const componentFilter = { id: componentId, vault: { userId: req.userId } }
  const component = await prisma.component.findFirst({ where: componentFilter })
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const whereUnique = { id: componentId }
  const updated = await prisma.component.update({
    where: whereUnique,
    data: { ...req.body, data: req.body.data as Prisma.InputJsonValue | undefined },
  })
  res.json(updated)
}

export async function deleteComponent(req: Request, res: Response) {
  const componentId = req.params.componentId as string
  const componentFilter = { id: componentId, vault: { userId: req.userId } }
  const component = await prisma.component.findFirst({ where: componentFilter })
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const whereUnique = { id: componentId }
  await prisma.component.delete({ where: whereUnique })
  res.json({ message: 'Component deleted' })
}

export async function toggleComponentTag(req: Request, res: Response) {
  const componentId = req.params.componentId as string
  const { tagId } = req.body as { tagId: string }

  const componentFilter = { id: componentId, vault: { userId: req.userId } }
  const component = await prisma.component.findFirst({ where: componentFilter })
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const tag = await prisma.tag.findFirst({ where: { id_tag: tagId, userId: req.userId } })
  if (!tag) {
    res.status(404).json({ error: 'Tag not found', details: null })
    return
  }

  const compTagFilter = { componentId_tagId: { componentId, tagId } }
  const existing = await prisma.componentTag.findUnique({ where: compTagFilter })
  if (existing) {
    await prisma.componentTag.delete({ where: compTagFilter })
  } else {
    await prisma.componentTag.create({ data: { componentId, tagId } })
  }

  res.json({ message: 'Toggled' })
}