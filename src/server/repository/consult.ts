import 'server-only'
import { and, count, desc, eq, gte } from 'drizzle-orm'
import type { ConsultInput, ConsultStatus } from '@/lib/firm'
import { getDb } from '@/server/db'
import { consults } from '@/server/db/schema'
import { uuid } from './id'
import { toPage } from './page'
import type { PageRequest } from './types'

export type ConsultRow = typeof consults.$inferSelect

export async function findAll(filter: { status: ConsultStatus | null }, pageable: PageRequest) {
  const db = await getDb()
  const where = filter.status ? eq(consults.status, filter.status) : undefined
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(consults)
      .where(where)
      .orderBy(desc(consults.createdAt), desc(consults.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(consults).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function findById(id: string): Promise<ConsultRow | null> {
  const db = await getDb()
  const [row] = await db.select().from(consults).where(eq(consults.id, id))
  return row ?? null
}

export async function countByStatus(): Promise<Record<ConsultStatus, number>> {
  const db = await getDb()
  const rows = await db.select({ status: consults.status, total: count() }).from(consults).groupBy(consults.status)
  return { new: 0, contacted: 0, done: 0, ...Object.fromEntries(rows.map(({ status, total }) => [status, total])) }
}

/** 장난 신청을 막을 때 센다. contact 가 없으면 전체를 센다. */
export async function countSince(since: Date, contact?: string): Promise<number> {
  const db = await getDb()
  const [{ total }] = await db
    .select({ total: count() })
    .from(consults)
    .where(and(gte(consults.createdAt, since), contact ? eq(consults.contact, contact) : undefined))
  return total
}

export async function create({ privacyConsent: _agreed, times, ...input }: ConsultInput, lawyerName: string): Promise<void> {
  const db = await getDb()
  const now = new Date()
  await db
    .insert(consults)
    .values({ id: uuid(), ...input, lawyerName, times: times.join(','), consentedAt: now, createdAt: now, updatedAt: now })
}

export async function setStatus(id: string, status: ConsultStatus): Promise<void> {
  const db = await getDb()
  await db.update(consults).set({ status, updatedAt: new Date() }).where(eq(consults.id, id))
}

/** 개인정보라 삭제 표시로 남기지 않고 줄을 지운다. */
export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.delete(consults).where(eq(consults.id, id))
}
