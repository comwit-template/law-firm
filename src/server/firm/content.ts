import 'server-only'
import type { z } from 'zod'
import { columnSchema, personSchema, practiceSchema } from '@/lib/firm'
import { ActionError } from '@/lib/utils'
import { config } from '@/server/config'
import { columnRepository, entryRepository } from '@/server/repository'
import type { EntryKind, EntryRow } from '@/server/repository/entry'
import type { PageRequest, Pageable } from '@/server/repository/types'
import { mapPage, presentColumn, presentPerson, presentPractice } from '.'

/** 올린 파일만 저장한다. 다른 사이트의 사진 주소는 받지 않는다. */
export function assertUploaded(value: unknown): void {
  if (Array.isArray(value)) return value.forEach(assertUploaded)
  if (!value || typeof value !== 'object') return
  const base = config.COMWIT_STORAGE_PUBLIC_BASE_URL?.replace(/\/$/, '')
  for (const [key, child] of Object.entries(value)) {
    if ((key === 'url' || key === 'thumb') && typeof child === 'string') {
      if (!base || !child.startsWith(`${base}/`))
        throw new ActionError('올린 파일만 쓸 수 있어요. 파일을 다시 올려 주세요.')
    } else assertUploaded(child)
  }
}

type Store<Row, Input> = {
  findAll(filter: { search?: string }, pageable: PageRequest): Promise<Pageable<Row>>
  create(input: Input): Promise<Row | null>
  update(id: string, input: Input): Promise<Row | null>
  remove(id: string): Promise<void>
}

function editable<Row, Input, View>(schema: z.ZodType<Input>, store: Store<Row, Input>, present: (row: Row) => View) {
  return {
    findAll: async (filter: { search: string }, pageable: PageRequest) =>
      mapPage(await store.findAll(filter, pageable), present),
    async save(id: string | null, input: unknown) {
      const content = schema.parse(input)
      assertUploaded(content)
      const saved = id ? await store.update(id, content) : await store.create(content)
      if (!saved) throw new ActionError('이미 지워진 내용이에요. 목록을 새로 열어 주세요.')
    },
    remove: store.remove,
  }
}

const entry = <Input>(kind: EntryKind, label: (input: Input) => string): Store<EntryRow, Input> => ({
  findAll: (filter, pageable) => entryRepository.findAll(kind, filter, pageable),
  create: (input) => entryRepository.create(kind, label(input), JSON.stringify(input)),
  update: (id, input) => entryRepository.update(kind, id, label(input), JSON.stringify(input)),
  remove: (id) => entryRepository.remove(kind, id),
})

export const contents = {
  practice: editable(practiceSchema, entry('practice', ({ title }) => title), presentPractice),
  person: editable(personSchema, entry('person', ({ name }) => name), presentPerson),
  column: editable(columnSchema, columnRepository, presentColumn),
}
