'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { inquiryContext } from '@/lib/firm'
import { useFirm } from '@/services/app/state/firm'

export function useInquiry() {
  const pathname = usePathname()
  const params = useSearchParams()
  const articleId = /^\/columns\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1]
  const firm = useFirm((state) => ({
    directory: state.directory.suspend(),
    column: articleId ? state.column.suspend(articleId).data : null,
  }))
  return inquiryContext(firm.directory.data, pathname, params, firm.column)
}
