'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { bigButton, container } from '@/services/app/_components'

/** 보낸 뒤 화면. 견본에서는 접수되지 않았다고 분명히 말한다. */
export function Sent({ practiceId, onAgain }: { practiceId: string; onAgain(): void }) {
  // 긴 양식의 맨 아래에서 보내므로 결과가 보이는 맨 위로 올린다.
  useEffect(() => scrollTo(0, 0), [])
  return (
    <section className={cn(container, 'py-24 sm:py-36')} role="status">
      <h1 className="font-serif text-[2.25rem] leading-tight font-medium tracking-[-0.035em] text-balance sm:text-[3.5rem]">{sampleSite ? '견본 신청을 마쳤습니다.' : '상담 신청을 접수했습니다.'}</h1>
      <p className="mt-5 max-w-xl text-title-md leading-relaxed font-normal text-pretty text-soft-foreground">
        {sampleSite ? '사무소에 접수하지 않았습니다. 이 브라우저에 저장한 내용은 아래에서 지울 수 있습니다.' : '변호사가 내용을 검토한 뒤 희망하신 시간대에 연락드립니다. 상담 일정은 그때 정합니다.'}
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild className={bigButton}>
          <Link href={practiceId ? `/practice/${practiceId}#preparation` : '/practice'} onClick={onAgain}>{practiceId ? '상담 준비와 비용 보기' : '업무분야 보기'}</Link>
        </Button>
        <Button type="button" variant="outline" className={cn(bigButton, 'bg-card')} onClick={onAgain}>
          {sampleSite ? '지우고 다시 쓰기' : '새 상담 신청'}
        </Button>
      </div>
    </section>
  )
}
