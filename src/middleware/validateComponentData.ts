import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { componentTypeSchema, dataSchemaByType } from '../schemas/component.schema'

export async function validateComponentData(req: Request, res: Response, next: NextFunction) {
  let type = req.body.type as z.infer<typeof componentTypeSchema> | undefined

  if (!type) {
    const componentId = req.params.componentId as string
    const component = await prisma.component.findFirst({
      where: { id: componentId, vault: { userId: req.userId } },
    })
    if (!component) {
      res.status(404).json({ error: 'Component not found', details: null })
      return
    }
    type = component.type
  }

  if (req.body.data === undefined) {
    next()
    return
  }

  const schema = dataSchemaByType[type]
  if (!schema) {
    res.status(400).json({ error: 'Validation failed', details: `No validation defined for type ${type}` })
    return
  }

  const result = schema.safeParse(req.body.data)
  if (!result.success) {
    res.status(400).json({ error: 'Validation failed', details: result.error.flatten().fieldErrors })
    return
  }

  req.body.data = result.data
  next()
}