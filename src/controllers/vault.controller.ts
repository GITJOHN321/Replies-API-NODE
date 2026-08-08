import type { Request, Response } from 'express'
import { prisma } from '../lib/prisma'

export async function getVaults(req: Request, res: Response) {
  const filter = { userId: req.userId }
  const vaults = await prisma.vault.findMany({
    where: filter,
    include: { components: { include: { attachments: true, tags: { include: { tag: true } } } } },
    orderBy: { createdAt: 'asc' },
  })
  res.json(vaults)
}

export async function getVault(req: Request, res: Response) {
  const id = req.params.id as string
  const filter = { id_vault: id, userId: req.userId }
  const vault = await prisma.vault.findFirst({
    where: filter,
    include: { components: { include: { attachments: true, tags: { include: { tag: true } } } } },
  })
  if (!vault) {
    res.status(404).json({ error: 'Vault not found', details: null })
    return
  }
  res.json(vault)
}

export async function createVault(req: Request, res: Response) {
  const data = { vaultname: (req.body as { vaultname: string }).vaultname, userId: req.userId! }
  const vault = await prisma.vault.create({ data })
  res.status(201).json(vault)
}

export async function updateVault(req: Request, res: Response) {
  const id = req.params.id as string
  const where = { id_vault: id, userId: req.userId }
  const vault = await prisma.vault.findFirst({ where })
  if (!vault) {
    res.status(404).json({ error: 'Vault not found', details: null })
    return
  }

  const whereUnique = { id_vault: id }
  const updated = await prisma.vault.update({ where: whereUnique, data: req.body })
  res.json(updated)
}

export async function deleteVault(req: Request, res: Response) {
  const id = req.params.id as string
  const where = { id_vault: id, userId: req.userId }
  const vault = await prisma.vault.findFirst({ where })
  if (!vault) {
    res.status(404).json({ error: 'Vault not found', details: null })
    return
  }

  const whereUnique = { id_vault: id }
  await prisma.vault.delete({ where: whereUnique })
  res.json({ message: 'Vault deleted' })
}
