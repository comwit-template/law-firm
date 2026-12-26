'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import type { Firm } from '@/lib/firm'
import { cn } from '@/lib/utils'
import { container, sectionTitle, textLink, useInquiry } from '@/services/app/_components'

/** 비용을 정하는 세 줄. 자세한 것은 수임 안내에 있다. */
export function FeeSection({ fees }: { fees: Firm['fees'] }) {
  const { feesUrl } = useInquiry()
  if (!fees.rules.length) return null
  return (
    <section className={cn(container, 'pb-16 sm:pb-28')}>
      <div className="flex items-end justify-between gap-6">
        <h2 className={sectionTitle}>수임료 산정 절차</h2>
        <Link href={feesUrl} className={cn(textLink, 'shrink-0')}>
          수임 안내 <ArrowRightIcon className="size-4" />
        </Link>
      </div>
      <ol className="mt-6 grid gap-x-14 border-t border-foreground sm:mt-8 lg:grid-cols-3">
        {fees.rules.slice(0, 3).map((rule, index) => (
          <li key={index} className="border-b border-border py-6">
            <h3 className="font-serif text-[1.375rem] leading-snug font-medium tracking-[-0.025em]">{rule.title}</h3>
            <p className="mt-2.5 text-body leading-relaxed text-pretty text-soft-foreground">{rule.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
