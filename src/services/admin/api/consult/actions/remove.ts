'use server'

import { recordId } from '@/lib/firm'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { firmAction } from '@/server/firm'
import { consultRepository } from '@/server/repository'
import type { AdminConsultAPI } from '../types'

const _remove: AdminConsultAPI['remove'] = (id) =>
  firmAction(async () => {
    await requireAdmin()
    await consultRepository.remove(recordId.parse(id))
  })

export const remove = createAction(_remove)
