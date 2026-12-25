import 'server-only'
import { z } from 'zod'
import {
  dayLabel,
  firmSchema,
  personSchema,
  practiceSchema,
  type Column,
  type Directory,
  type Firm,
  type Person,
  type Practice,
} from '@/lib/firm'
import { ActionError } from '@/lib/utils'
import type { ColumnRow } from '@/server/repository/column'
import type { EntryRow } from '@/server/repository/entry'
import type { Pageable } from '@/server/repository/types'

export const presentPractice = ({ id, content }: EntryRow): Practice => ({ ...practiceSchema.parse(JSON.parse(content)), id })
export const presentPerson = ({ id, content }: EntryRow): Person => ({ ...personSchema.parse(JSON.parse(content)), id })

export const presentDirectory = (rows: EntryRow[]): Directory => ({
  practices: rows.filter((row) => row.kind === 'practice').map(presentPractice),
  people: rows.filter((row) => row.kind === 'person').map(presentPerson),
})

export const presentColumn = ({ id, title, category, summary, body, practiceId, authorId, postedOn, pinned, reviewedOn, note, image }: ColumnRow): Column => ({
  id, title, summary, body, practiceId, authorId, postedOn, pinned, reviewedOn, note,
  category: category as Column['category'],
  image: image ? (JSON.parse(image) as Column['image']) : null,
  dateLabel: dayLabel(postedOn),
})

export function presentFirm(content: string | null): Firm {
  if (!content) throw new ActionError('사무소 정보가 아직 없어요. 견본을 먼저 옮겨 주세요.')
  return firmSchema.parse(JSON.parse(content))
}

export const mapPage = <T, U>(page: Pageable<T>, present: (item: T) => U): Pageable<U> => ({
  ...page,
  items: page.items.map(present),
})

export const pageRequest = z.object({
  page: z.number().int().min(1).max(10000),
  limit: z.number().int().min(1).max(50),
})

/** 입력 오류는 사람이 읽는 말로, 나머지 오류는 내용을 숨기고 돌려준다. SQL 오류에는 보낸 내용이 섞일 수 있다. */
export async function firmAction<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work()
  } catch (error) {
    if (error instanceof ActionError) throw error
    if (error instanceof z.ZodError)
      throw new ActionError(error.issues[0]?.message ?? '입력한 내용을 확인해 주세요.')
    throw new ActionError('요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.')
  }
}
