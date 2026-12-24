'use server'

import { createAction } from '@/lib/utils'
import { firmSchema } from '@/lib/firm'
import { requireAdmin } from '@/server/auth'
import { firmAction } from '@/server/firm'
import { assertUploaded } from '@/server/firm/content'
import { firmRepository } from '@/server/repository'
import type { AdminFirmAPI } from '../types'

const _save: AdminFirmAPI['save'] = (input) =>
  firmAction(async () => {
    await requireAdmin()
    const firm = firmSchema.parse(input)
    assertUploaded(firm)
    await firmRepository.save(firm)
  })

export const save = createAction(_save)
