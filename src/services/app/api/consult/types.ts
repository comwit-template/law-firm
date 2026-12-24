import type { ConsultInput } from '@/lib/firm'

export interface ConsultAPI {
  /** 상담 신청을 접수한다. 관리자만 볼 수 있다. */
  create: (input: ConsultInput) => Promise<void>
}
