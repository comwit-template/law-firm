'use client'

import Link from 'next/link'
import { practicesOf } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Missing, Photo, RelatedColumns, bigButton, useDetailId } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

export default function PersonDetail() {
  const id = useDetailId()
  const firm = useFirm((state) => ({ directory: state.directory.suspend() }))
  const { practices, people } = firm.directory.data
  const person = people.find((item) => item.id === id)
  if (!person) return <Missing href="/people" label="구성원 모두 보기" />
  const mine = practicesOf(practices, person)

  return (
    <article className="pb-20 sm:pb-32">
      <div className="grid lg:grid-cols-2">
        <Photo image={person.scene} alt={`${person.name} ${person.role}`} sizes="(min-width: 1024px) 50vw, 100vw" eager className="aspect-square w-full object-[50%_24%] sm:aspect-[3/2] lg:sticky lg:top-20 lg:aspect-auto lg:h-[calc(100dvh-5rem)] lg:object-[50%_35%]" />
        <div className="px-5 pt-9 sm:px-10 lg:max-w-[42rem] lg:py-20 lg:pl-16 xl:pl-20">
          <h1 className="font-serif text-[2.5rem] leading-tight font-medium tracking-[-0.03em] sm:text-[3.5rem]">
            {person.name}
            <span className="ml-3 font-sans text-title-md font-normal tracking-normal text-soft-foreground">{person.role}</span>
          </h1>
          {person.specialtyOn ? <p className="mt-3 text-label font-semibold text-primary">대한변호사협회 등록 전문분야: {person.specialty}</p> : null}
          <p className="mt-7 font-serif text-[1.5rem] leading-[1.55] font-medium tracking-[-0.025em] text-pretty text-primary sm:text-[1.75rem]">{person.line}</p>
          <p className="mt-6 text-body leading-[1.85] text-pretty whitespace-pre-line text-soft-foreground">{person.intro}</p>

          <h2 className="mt-12 border-b border-foreground pb-3 text-title-md">맡는 일</h2>
          <ul className="divide-y divide-border border-b border-border">
            {mine.map((practice) => (
              <li key={practice.id}>
                <Link href={`/practice/${practice.id}`} className={cn('block py-4', focusRing)}>
                  <span className="ink-line font-serif text-title-lg font-medium">{practice.title}</span>
                  <span className="mt-1.5 block text-label text-soft-foreground">{practice.summary}</span>
                </Link>
              </li>
            ))}
          </ul>

          {person.career.length ? (
            <>
              <h2 className="mt-12 text-title-md">약력</h2>
              <ul className="mt-3 space-y-1.5 text-body text-soft-foreground">
                {person.career.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </>
          ) : null}
          {person.days.length || person.email ? (
            <dl className="mt-10 border-t border-border text-body">
              {person.days.length ? (
                <div className="flex gap-6 border-b border-border py-4">
                  <dt className="w-24 shrink-0 text-soft-foreground">상담하는 날</dt>
                  <dd>{person.days.join(' · ')}</dd>
                </div>
              ) : null}
              {person.email ? (
                <div className="flex gap-6 border-b border-border py-4">
                  <dt className="w-24 shrink-0 text-soft-foreground">이메일</dt>
                  <dd><a href={`mailto:${person.email}`} className="break-all underline-offset-4 hover:underline">{person.email}</a></dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <Button asChild className={cn(bigButton, 'mt-10')}>
            <Link href={`/consult${mine[0] ? `?practice=${mine[0].id}` : ''}`}>상담 신청</Link>
          </Button>
        </div>
      </div>
      <RelatedColumns key={person.id} title={`${person.name} ${person.role}가 쓴 글`} authorId={person.id} limit={5} />
    </article>
  )
}
