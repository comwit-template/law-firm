'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { bigButton, container } from '@/services/app/_components'

/** 보낸 뒤 화면. 견본에서는 접수되지 않았다고 분명히 말한다. */
export function Sent({ onAgain }: { onAgain(): void }) {
  // 긴 양식의 맨 아래에서 보내므로 결과가 보이는 맨 위로 올린다.
  useEffect(() => scrollTo(0, 0), [])
  return (
    <section className={cn(container, 'py-24 sm:py-36')} role="status">
      <h1 className="font-serif text-[2.25rem] leading-tight font-medium tracking-[-0.035em] text-balance sm:text-[3.5rem]">{sampleSite ? '여기까지가 신청 과정이에요' : '잘 받았어요'}</h1>
      <p className="mt-5 max-w-xl text-title-md leading-relaxed font-normal text-pretty text-soft-foreground">
        {sampleSite ? '실제로 접수되지 않았고, 적은 내용은 이 브라우저에만 남아 있어요.' : '맡을 변호사가 읽어 보고 골라 주신 때에 연락드릴게요. 기다리시는 동안 업무분야에서 준비할 자료를 살펴보세요.'}
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild className={bigButton}>
          <Link href="/practice" onClick={onAgain}>준비할 자료 보기</Link>
        </Button>
        <Button type="button" variant="outline" className={cn(bigButton, 'bg-card')} onClick={onAgain}>
          {sampleSite ? '지우고 다시 쓰기' : '하나 더 보내기'}
        </Button>
      </div>
    </section>
  )
}
