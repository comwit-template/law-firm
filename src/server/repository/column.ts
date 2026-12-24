import 'server-only'
import { and, count, desc, eq, isNull, like, or, sql } from 'drizzle-orm'
import type { ColumnInput } from '@/lib/firm'
import { getDb } from '@/server/db'
import { columns } from '@/server/db/schema'
import { uuid } from './id'
import { contains, toPage } from './page'
import type { PageRequest } from './types'

export type ColumnRow = typeof columns.$inferSelect
export type ColumnFilter = { search?: string; category?: string; practiceId?: string; authorId?: string }

export async function findAll(filter: ColumnFilter, pageable: PageRequest) {
  const db = await getDb()
  const word = contains(filter.search)
  const where = and(
    isNull(columns.deletedAt),
    filter.category ? eq(columns.category, filter.category) : undefined,
    filter.practiceId ? eq(columns.practiceId, filter.practiceId) : undefined,
    filter.authorId ? eq(columns.authorId, filter.authorId) : undefined,
    word
      ? or(like(sql`replace(${columns.title}, ' ', '')`, word), like(sql`replace(${columns.summary}, ' ', '')`, word))
      : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(columns)
      .where(where)
      .orderBy(desc(columns.pinned), desc(columns.postedOn), desc(columns.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(columns).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function findById(id: string): Promise<ColumnRow | null> {
  const db = await getDb()
  const [row] = await db.select().from(columns).where(and(eq(columns.id, id), isNull(columns.deletedAt)))
  return row ?? null
}

const values = (input: ColumnInput) => ({ ...input, image: input.image && JSON.stringify(input.image) })

/** id 는 견본을 옮길 때만 준다. 이미 쓴 id 면 아무것도 바꾸지 않고 null 을 돌려준다. */
export async function create(input: ColumnInput, id: string = uuid()): Promise<ColumnRow | null> {
  const db = await getDb()
  const now = new Date()
  const [row] = await db
    .insert(columns)
    .values({ id, ...values(input), createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: columns.id })
    .returning()
  return row ?? null
}

export async function update(id: string, input: ColumnInput): Promise<ColumnRow | null> {
  const db = await getDb()
  const [row] = await db
    .update(columns)
    .set({ ...values(input), updatedAt: new Date() })
    .where(and(eq(columns.id, id), isNull(columns.deletedAt)))
    .returning()
  return row ?? null
}

export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(columns).set({ deletedAt: new Date() }).where(eq(columns.id, id))
}
