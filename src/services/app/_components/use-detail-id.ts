'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'

/** 주소의 id. 뒤로 가며 화면이 물러나는 동안 주소가 먼저 바뀌어도 보던 내용을 그대로 둔다. */
export function useDetailId(): string | undefined {
  const { id } = useParams<{ id?: string }>()
  const [kept, keep] = useState(id)
  if (id && id !== kept) keep(id)
  return id ?? kept
}
