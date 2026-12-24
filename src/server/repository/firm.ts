import 'server-only'
import { eq } from 'drizzle-orm'
import type { Firm } from '@/lib/firm'
import { getDb } from '@/server/db'
import { firmSettings } from '@/server/db/schema'

const ID = 'firm'

/** 저장된 사무소 정보 JSON. 아직 없으면 null. */
export async function find(): Promise<string | null> {
  const db = await getDb()
  const [row] = await db.select().from(firmSettings).where(eq(firmSettings.id, ID))
  return row?.content ?? null
}

export async function save(firm: Firm): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const content = JSON.stringify(firm)
  await db
    .insert(firmSettings)
    .values({ id: ID, content, createdAt: now, updatedAt: now })
    .onConflictDoUpdate({ target: firmSettings.id, set: { content, updatedAt: now } })
}
