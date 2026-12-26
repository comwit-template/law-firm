'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import type { Firm } from '@/lib/firm'
import { cn } from '@/lib/utils'
import { Photo, container, textLink, useInquiry } from '@/services/app/_components'

export function HeroSection({ firm }: { firm: Firm }) {
  const { feesUrl } = useInquiry()
  return (
    <section className="relative isolate overflow-hidden bg-primary-strong text-primary-foreground">
      <Photo image={firm.welcome.image} alt="" sizes="100vw" eager className="absolute inset-0 -z-20 size-full object-[65%_51%]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-strong/95 via-primary-strong/55 to-primary-strong/5 md:via-primary-strong/40" />
      <div className={cn(container, 'flex min-h-[14rem] flex-col justify-center py-7 sm:min-h-[21rem] sm:py-12')}>
        <h1 className="max-w-[9.8em] font-serif text-[2rem] leading-[1.36] font-medium tracking-[-0.04em] text-balance whitespace-pre-line sm:text-[3.375rem] lg:text-[3.75rem]">{firm.welcome.question}</h1>
        <nav aria-label="법인 소개" className="mt-4 flex flex-wrap gap-x-8 sm:mt-7">
          <Link href={feesUrl} className={cn(textLink, 'gap-3 font-semibold text-primary-foreground')}>수임 절차와 비용 <ArrowRightIcon /></Link>
          <Link href="/about" className={cn(textLink, 'gap-3 font-medium text-primary-foreground')}>사무소 소개 <ArrowRightIcon /></Link>
        </nav>
      </div>
    </section>
  )
}
