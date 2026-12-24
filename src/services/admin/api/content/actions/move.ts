'use server'

import { z } from 'zod'
import { recordId } from '@/lib/firm'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { firmAction } from '@/server/firm'
import { entryRepository } from '@/server/repository'
import type { AdminContentAPI } from '../types'

const _move: AdminContentAPI['move'] = (kind, id, step) =>
  firmAction(async () => {
    await requireAdmin()
    await entryRepository.move(
      z.enum(['practice', 'person']).parse(kind),
      recordId.parse(id),
      z.union([z.literal(-1), z.literal(1)]).parse(step),
    )
  })

export const move = createAction(_move)
