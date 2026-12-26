'use client'


import Link from 'next/link'
import type { Firm } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { Photo, bigButton, sectionTitle, useInquiry } from '@/services/app/_components'

export function WaySection({ firm }: { firm: Firm }) {
  const { consultUrl } = useInquiry()
  return (
    <section className="grid bg-primary-strong text-primary-foreground md:grid-cols-2">
      <Photo image={firm.location.image} alt="사무소가 있는 건물" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2] size-full" />
      <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-20">
        <h2 className={sectionTitle}>{firm.location.address}</h2>
        <p className="mt-4 text-body leading-relaxed text-primary-foreground/80">{firm.location.guides[0]?.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="secondary" className={cn(bigButton, 'bg-card text-foreground')}>
            <Link href={consultUrl}>상담 신청</Link>
          </Button>
          <Button asChild variant="ghost" className={cn(bigButton, 'border border-primary-foreground/40 hover:bg-primary-foreground/10 hover:text-primary-foreground')}>
            <Link href="/location">오시는 길</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
