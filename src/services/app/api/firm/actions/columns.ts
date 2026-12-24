'use server'

import { z } from 'zod'
import { recordId } from '@/lib/firm'
import { createAction } from '@/lib/utils'
import { firmAction, mapPage, pageRequest, presentColumn } from '@/server/firm'
import { columnRepository } from '@/server/repository'
import type { FirmAPI } from '../types'

const word = z.string().max(100).optional()
const filterSchema = z.object({ search: word, category: word, practiceId: word, authorId: word })

const _findColumns: FirmAPI['findColumns'] = (filter, pageable) =>
  firmAction(async () =>
    mapPage(await columnRepository.findAll(filterSchema.parse(filter), pageRequest.parse(pageable)), presentColumn),
  )

const _findColumn: FirmAPI['findColumn'] = (id) =>
  firmAction(async () => {
    if (!recordId.safeParse(id).success) return null
    const row = await columnRepository.findById(id)
    return row && presentColumn(row)
  })

export const findColumns = createAction(_findColumns)
export const findColumn = createAction(_findColumn)
