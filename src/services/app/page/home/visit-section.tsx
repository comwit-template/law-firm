'use client'


import type { Firm } from '@/lib/firm'
import { cn } from '@/lib/utils'
import { Photo, container, sectionTitle } from '@/services/app/_components'

/** 신청하고 나서 무슨 일이 생기는지 */
export function VisitSection({ visit }: { visit: Firm['visit'] }) {
  return (
    <section className={cn(container, 'grid gap-10 py-16 sm:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20')}>
      <Photo image={visit.image} alt="상담하는 모습" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[3/2] w-full self-start" />
      <div>
        <h2 className={sectionTitle}>{visit.title}</h2>
        <ol className="mt-6 sm:mt-8">
          {visit.steps.map((step, index) => (
            <li key={index} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-t border-border py-5">
              <span className="font-serif text-title-lg font-medium text-primary">{step.title}</span>
              <span className="text-body leading-relaxed text-pretty text-soft-foreground">{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
