import type { ConsultInput } from '@/lib/firm'

export type ConsultState = { sending: boolean; error: string | null; sent: boolean }

export type ConsultActions = {
  send(input: ConsultInput): Promise<void>
  /** 다시 쓰기. 견본에서는 이 브라우저에 남은 내용도 지운다. */
  reset(): void
}
