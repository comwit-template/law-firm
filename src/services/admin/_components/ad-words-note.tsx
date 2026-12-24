'use client'

import { adWords } from '@/lib/firm'

/** 변호사 광고 규정에서 문제가 되기 쉬운 말이 있으면 저장하기 전에 알려 준다. 저장은 막지 않는다. */
export function AdWordsNote({ value }: { value: unknown }) {
  const words = adWords(value)
  if (!words.length) return null
  return (
    <p role="status" className="rounded-control bg-warning-surface px-4 py-3 text-label leading-relaxed text-warning-surface-foreground">
      변호사 광고 규정에 걸릴 수 있는 말이 있어요: {words.map((word) => `‘${word}’`).join(', ')}. 써도 되는지 확인해 주세요.
    </p>
  )
}
