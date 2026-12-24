'use server'

import { consultStatus, recordId } from '@/lib/firm'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { firmAction } from '@/server/firm'
import { consultRepository } from '@/server/repository'
import type { AdminConsultAPI } from '../types'

const _setStatus: AdminConsultAPI['setStatus'] = (id, status) =>
  firmAction(async () => {
    await requireAdmin()
    await consultRepository.setStatus(recordId.parse(id), consultStatus.parse(status))
  })

export const setStatus = createAction(_setStatus)
