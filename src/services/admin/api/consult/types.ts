import type { ConsultStatus } from '@/lib/firm'
import type { PageRequest, Pageable } from '@/server/repository/types'

/** 목록에는 앞부분만 싣는다. 전체 내용과 연락처는 하나씩 열 때만 읽는다. */
export type ConsultRowView = {
  id: string
  name: string
  practiceId: string
  lawyerName: string
  preview: string
  status: ConsultStatus
  createdLabel: string
}
export type ConsultView = Omit<ConsultRowView, 'preview'> & {
  story: string
  method: string
  contact: string
  times: string[]
}

export interface AdminConsultAPI {
  /** status 가 null 이면 전체 */
  findAll: (
    status: ConsultStatus | null,
    pageable: PageRequest,
  ) => Promise<Pageable<ConsultRowView> & { counts: Record<ConsultStatus, number> }>
  find: (id: string) => Promise<ConsultView | null>
  setStatus: (id: string, status: ConsultStatus) => Promise<void>
  /** 되돌릴 수 없게 완전히 지운다. */
  remove: (id: string) => Promise<void>
}
