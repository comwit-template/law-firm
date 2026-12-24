'use client'

import Link from 'next/link'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { PageTitle, Photo, container } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

const VIEWS = [
  { value: 'situation', label: '상황으로 찾기' },
  { value: 'field', label: '분야로 찾기' },
] as const

export default function Practices() {
  const firm = useFirm((state) => ({ directory: state.directory.suspend(), view: state.practiceView, actions: state.actions }))
  const { practices } = firm.directory.data
  return (
    <>
      <PageTitle title="업무분야">
        <SegmentedControl aria-label="찾는 방법" options={[...VIEWS]} value={firm.view} size="md" onValueChange={firm.actions.setPracticeView} className="mt-6 rounded-control" />
      </PageTitle>
      <section className={cn(container, 'pb-24')}>
        {firm.view === 'situation' ? (
          <div className="grid gap-x-16 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {practices.map((practice) => (
              <div key={practice.id}>
                <h2 className="border-b border-foreground pb-3 text-label font-semibold text-soft-foreground">{practice.title}</h2>
                <ul className="divide-y divide-border border-b border-border">
                  {practice.situations.map((situation, index) => (
                    <li key={index}>
                      <Link href={`/practice/${practice.id}`} className={cn('flex min-h-14 items-center py-3 text-title-md font-normal', focusRing)}>
                        <span className="ink-line">{situation.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="divide-y divide-border border-y border-t-foreground border-b-border">
            {practices.map((practice) => (
              <li key={practice.id}>
                <Link href={`/practice/${practice.id}`} className={cn('group grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-10', focusRing)}>
                  <Photo image={practice.image} alt="" sizes="180px" className="aspect-[3/2] w-full" />
                  <span>
                    <span className="ink-line font-serif text-[1.375rem] font-medium tracking-[-0.025em] sm:text-[1.625rem]">{practice.title}</span>
                    <span className="mt-2 block text-label leading-relaxed text-soft-foreground">{practice.summary}</span>
                  </span>
                  <span className="hidden text-body leading-relaxed text-muted-foreground sm:block">{practice.works.join(', ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
