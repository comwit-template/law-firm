import { fn } from 'storybook/test'
import { matches } from '../../../src/lib/firm'
import { sampleData } from '../../../src/lib/sample-firm'
import type { AdminContentAPI, ContentKind } from '../../../src/services/admin/api/content'

const items = { practice: sampleData.practices, person: sampleData.people, column: sampleData.columns }

const findAll = async (kind: ContentKind, { search }: { search: string }, { page, limit }: { page: number; limit: number }) => {
  const found = items[kind].filter((item) => matches('name' in item ? item.name : item.title, search))
  return { items: found.slice((page - 1) * limit, page * limit), total: found.length, page, limit, totalPages: Math.ceil(found.length / limit) }
}

export const adminContent = {
  findAll: fn(findAll) as unknown as AdminContentAPI['findAll'],
  save: fn(async () => undefined) as unknown as AdminContentAPI['save'],
  move: fn<AdminContentAPI['move']>(async () => undefined),
  remove: fn<AdminContentAPI['remove']>(async () => undefined),
} satisfies AdminContentAPI
