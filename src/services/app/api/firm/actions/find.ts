'use server'

import { createAction } from '@/lib/utils'
import { firmAction, presentFirm } from '@/server/firm'
import { firmRepository } from '@/server/repository'
import type { FirmAPI } from '../types'

const _find: FirmAPI['find'] = () => firmAction(async () => presentFirm(await firmRepository.find()))

export const find = createAction(_find)
