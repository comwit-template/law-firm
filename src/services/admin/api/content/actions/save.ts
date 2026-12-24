'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { recordId } from '@/lib/firm'
import { firmAction } from '@/server/firm'
import { contents } from '@/server/firm/content'
import type { AdminContentAPI, ContentKind } from '../types'

const _save = ((kind: ContentKind, id: string | null, input: unknown) =>
  firmAction(async () => {
    await requireAdmin()
    await contents[kind].save(recordId.nullable().parse(id), input)
  })) as AdminContentAPI['save']

export const save = createAction(_save)
