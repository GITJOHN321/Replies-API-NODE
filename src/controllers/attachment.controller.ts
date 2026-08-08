import type { Request, Response } from 'express'
import { Prisma } from '@prisma/client'
import { prisma } from '../lib/prisma'

async function getOwnedComponent(req: Request) {
  const componentId = req.params.componentId as string
  return prisma.component.findFirst({ where: { id: componentId, vault: { userId: req.userId } } })
}

export async function getAttachments(req: Request, res: Response) {
  const componentId = req.params.componentId as string
  const component = await getOwnedComponent(req)
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const attachments = await prisma.attachment.findMany({
    where: { componentId },
    orderBy: { createdAt: 'asc' },
  })
  res.json(attachments)
}

export async function createAttachment(req: Request, res: Response) {
  const componentId = req.params.componentId as string
  const component = await getOwnedComponent(req)
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const attachment = await prisma.attachment.create({ data: { ...req.body, metadata: req.body.metadata as Prisma.InputJsonValue | undefined, componentId } })
  res.status(201).json(attachment)
}

export async function updateAttachment(req: Request, res: Response) {
  const attachmentId = req.params.attachmentId as string
  const component = await getOwnedComponent(req)
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const attachmentFilter = { id: attachmentId, componentId: component.id }
  const attachment = await prisma.attachment.findFirst({ where: attachmentFilter })
  if (!attachment) {
    res.status(404).json({ error: 'Attachment not found', details: null })
    return
  }

  const updated = await prisma.attachment.update({ where: { id: attachmentId }, data: { ...req.body, metadata: req.body.metadata as Prisma.InputJsonValue | undefined } })
  res.json(updated)
}

export async function deleteAttachment(req: Request, res: Response) {
  const attachmentId = req.params.attachmentId as string

  const component = await getOwnedComponent(req)
  if (!component) {
    res.status(404).json({ error: 'Component not found', details: null })
    return
  }

  const attachmentFilter = { id: attachmentId, componentId: component.id }
  const attachment = await prisma.attachment.findFirst({ where: attachmentFilter })
  if (!attachment) {
    res.status(404).json({ error: 'Attachment not found', details: null })
    return
  }

  await prisma.attachment.delete({ where: { id: attachmentId } })
  res.json({ message: 'Attachment deleted' })
}