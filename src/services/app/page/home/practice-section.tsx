'use client'


import Link from 'next/link'
import type { Practice } from '@/lib/firm'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, sectionTitle } from '@/services/app/_components'

/** 분야 이름을 알고 온 사람을 위한 차례 */
export function PracticeSection({ practices }: { practices: Practice[] }) {
  return (
    <section className={cn(container, 'py-16 sm:py-28')}>
      <h2 className={sectionTitle}>업무분야</h2>
      <ul className="mt-8 grid gap-x-14 border-t border-foreground sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {practices.map((practice) => (
          <li key={practice.id} className="border-b border-border">
            <Link href={`/practice/${practice.id}`} className={cn('group block h-full py-5', focusRing)}>
              <span className="ink-line font-serif text-[1.375rem] font-medium tracking-[-0.025em]">{practice.title}</span>
              <span className="mt-2 block text-label leading-relaxed text-soft-foreground">{practice.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
