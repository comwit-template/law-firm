import type { Query } from '@comwit/state'
import type { ConsultStatus } from '@/lib/firm'
import type { AdminConsultAPI, ConsultView } from '@/services/admin/api/consult'

export type ConsultArg = { status: ConsultStatus | null; page: number }

export type AdminConsultState = {
  list: Query<Awaited<ReturnType<AdminConsultAPI['findAll']>>, ConsultArg>
  arg: ConsultArg
  /** 열어 본 신청 하나 */
  detail: Query<ConsultView | null, string>
  /** 마지막에 연 신청. 창이 닫히는 동안에도 내용이 남게 지우지 않는다. */
  openId: string | null
  sheetOpen: boolean
  saving: boolean
}
export type AdminConsultActions = {
  show(change: Partial<ConsultArg>): void
  open(id: string): void
  close(): void
  setStatus(id: string, status: ConsultStatus): Promise<void>
  remove(id: string): Promise<void>
}
