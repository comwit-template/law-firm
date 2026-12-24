'use client'

import { CONSULT_STATUSES, type ConsultStatus } from '@/lib/firm'
import { Chip } from '@/lib/components/ui/chip'

const looks = {
  new: { variant: 'solid', tone: 'brand' },
  contacted: { variant: 'soft', tone: 'brand' },
  done: { variant: 'soft', tone: 'neutral' },
} as const

export function StatusChip({ status }: { status: ConsultStatus }) {
  return <Chip size="sm" {...looks[status]}>{CONSULT_STATUSES[status]}</Chip>
}
