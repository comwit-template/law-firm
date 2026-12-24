'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { firmAction, presentFirm } from '@/server/firm'
import { firmRepository } from '@/server/repository'
import type { AdminFirmAPI } from '../types'

const _find: AdminFirmAPI['find'] = () =>
  firmAction(async () => {
    await requireAdmin()
    return presentFirm(await firmRepository.find())
  })

export const find = createAction(_find)
