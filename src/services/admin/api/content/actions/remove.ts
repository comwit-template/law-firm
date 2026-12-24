'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { recordId } from '@/lib/firm'
import { firmAction } from '@/server/firm'
import { contents } from '@/server/firm/content'
import type { AdminContentAPI } from '../types'

const _remove: AdminContentAPI['remove'] = (kind, id) =>
  firmAction(async () => {
    await requireAdmin()
    await contents[kind].remove(recordId.parse(id))
  })

export const remove = createAction(_remove)
