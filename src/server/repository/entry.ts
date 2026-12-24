import 'server-only'
import { and, asc, count, eq, isNull, like, max, sql } from 'drizzle-orm'
import { getDb } from '@/server/db'
import { entries } from '@/server/db/schema'
import { uuid } from './id'
import { contains, toPage } from './page'
import type { PageRequest } from './types'

export type EntryRow = typeof entries.$inferSelect
export type EntryKind = EntryRow['kind']

const alive = (kind: EntryKind) => and(eq(entries.kind, kind), isNull(entries.deletedAt))
const order = [asc(entries.sort), asc(entries.id)]

/** 공개 화면에 쓰는 전체. 정해 둔 순서대로. */
export async function findEvery(): Promise<EntryRow[]> {
  const db = await getDb()
  return db.select().from(entries).where(isNull(entries.deletedAt)).orderBy(...order)
}

export async function findAll(kind: EntryKind, filter: { search?: string }, pageable: PageRequest) {
  const db = await getDb()
  const word = contains(filter.search)
  const where = and(alive(kind), word ? like(sql`replace(${entries.label}, ' ', '')`, word) : undefined)
  const [items, [{ total }]] = await Promise.all([
    db.select().from(entries).where(where).orderBy(...order).limit(pageable.limit).offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(entries).where(where),
  ])
  return toPage(items, total, pageable)
}

/** 맨 뒤에 더한다. id 는 견본을 옮길 때만 주고, 이미 쓴 id 면 아무것도 바꾸지 않고 null 을 돌려준다. */
export async function create(kind: EntryKind, label: string, content: string, id: string = uuid()): Promise<EntryRow | null> {
  const db = await getDb()
  const now = new Date()
  const [{ last }] = await db.select({ last: max(entries.sort) }).from(entries).where(eq(entries.kind, kind))
  const [row] = await db
    .insert(entries)
    .values({ id, kind, label, content, sort: (last ?? 0) + 1, createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: entries.id })
    .returning()
  return row ?? null
}

export async function update(kind: EntryKind, id: string, label: string, content: string): Promise<EntryRow | null> {
  const db = await getDb()
  const [row] = await db
    .update(entries)
    .set({ label, content, updatedAt: new Date() })
    .where(and(eq(entries.id, id), alive(kind)))
    .returning()
  return row ?? null
}

/** 한 칸 앞(-1)이나 뒤(1)로 옮긴다. 끝이면 그대로 둔다. */
export async function move(kind: EntryKind, id: string, step: -1 | 1): Promise<void> {
  const db = await getDb()
  const rows = await db.select({ id: entries.id, sort: entries.sort }).from(entries).where(alive(kind)).orderBy(...order)
  const from = rows.findIndex((row) => row.id === id)
  const [one, other] = [rows[from], rows[from + step]]
  if (!one || !other) return
  await db.batch([
    db.update(entries).set({ sort: other.sort }).where(eq(entries.id, one.id)),
    db.update(entries).set({ sort: one.sort }).where(eq(entries.id, other.id)),
  ])
}

export async function remove(kind: EntryKind, id: string): Promise<void> {
  const db = await getDb()
  await db.update(entries).set({ deletedAt: new Date() }).where(and(eq(entries.id, id), alive(kind)))
}
