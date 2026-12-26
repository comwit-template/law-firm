'use server'

import { recordId } from '@/lib/firm'
import { kstDateTime } from '@/lib/kst'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { firmAction } from '@/server/firm'
import { consultRepository } from '@/server/repository'
import type { AdminConsultAPI } from '../types'

const _find: AdminConsultAPI['find'] = (id) =>
  firmAction(async () => {
    await requireAdmin()
    const row = await consultRepository.findById(recordId.parse(id))
    if (!row) return null
    const { name, practiceId, lawyerName, story, method, contact, times, status, createdAt } = row
    return { id: row.id, name, practiceId, lawyerName, story, method, contact, status, times: times.split(','), createdLabel: kstDateTime(createdAt) }
  })

export const find = createAction(_find)
