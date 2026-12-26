'use client'

import Link from 'next/link'
import { peopleFor } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { Missing, Photo, RelatedColumns, bigButton, container, sectionTitle, useDetailId } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'
import { Materials } from './materials'

export default function PracticeDetail() {
  const id = useDetailId()
  const firm = useFirm((state) => ({ directory: state.directory.suspend(), info: state.info.suspend() }))
  const { practices, people } = firm.directory.data
  const practice = practices.find((item) => item.id === id)
  if (!practice) return <Missing href="/practice" label="업무분야 모두 보기" />
  const fees = firm.info.data?.fees
  const consultationFee = fees?.items.find(({ name }) => name === '상담료')
  const team = peopleFor(people, practice.id)

  return (
    <article>
      <header className="grid md:grid-cols-2">
        <div className="order-last flex flex-col justify-center px-5 pt-8 pb-4 sm:px-10 md:order-first md:py-16 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]">
          <h1 className="font-serif text-[2.375rem] leading-tight font-medium tracking-[-0.04em] sm:text-[3.5rem]">{practice.title}</h1>
          <p className="mt-4 max-w-md text-title-md leading-relaxed font-normal text-pretty text-soft-foreground">{practice.summary}</p>
          <Button asChild variant="outline" className={cn(bigButton, 'mt-6 self-start')}>
            <a href="#preparation">상담 준비와 비용 보기</a>
          </Button>
        </div>
        <Photo image={practice.image} alt="" sizes="(min-width: 768px) 50vw, 100vw" eager className="aspect-[3/2] w-full" />
      </header>

      <section className={cn(container, 'pt-14 sm:pt-24')}>
        <h2 className={sectionTitle}>상황별 상담 안내</h2>
        <ul className="mt-6 divide-y divide-border border-y border-t-foreground border-b-border sm:mt-8">
          {practice.situations.map((situation, index) => (
            <li key={index} className="grid gap-x-16 gap-y-2 py-6 md:grid-cols-2">
              <p className="font-serif text-title-lg font-medium tracking-[-0.02em] text-primary">“{situation.text}”</p>
              <p className="text-body leading-relaxed text-pretty text-soft-foreground">{situation.answer}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-body leading-relaxed text-soft-foreground">
          <span className="mr-3 font-semibold text-foreground">주요 업무</span>
          {practice.works.join(', ')}
        </p>
      </section>

      <section className={cn(container, 'grid gap-14 pt-16 sm:pt-28 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20')}>
        {practice.steps.length ? (
          <div>
            <h2 className={sectionTitle}>진행 순서</h2>
            <ol className="mt-6 sm:mt-8">
              {practice.steps.map((step, index) => (
                <li key={index} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-border py-6 first:border-foreground sm:grid-cols-[4rem_minmax(0,1fr)]">
                  <span className="font-serif text-[1.625rem] leading-none font-medium text-primary">{index + 1}</span>
                  <div>
                    <h3 className="text-title-lg">{step.title}</h3>
                    <p className="mt-1.5 text-body leading-relaxed text-pretty text-soft-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-2 text-label text-muted-foreground">사건에 따라 절차와 소요 기간이 다릅니다.</p>
          </div>
        ) : null}
        <div id="preparation" className="scroll-mt-20 sm:scroll-mt-24">
          {practice.materials.length ? <Materials key={practice.id} items={practice.materials} /> : null}
          <div className="mt-6 sm:mt-8">
            <h2 className="font-serif text-title-lg font-medium">상담료와 수임료</h2>
            {consultationFee?.amount ? <p className="mt-3 text-body leading-relaxed">상담료 · {consultationFee.amount}</p> : null}
            {fees?.lead ? <p className="mt-2 text-body leading-relaxed text-soft-foreground">{fees.lead}</p> : null}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button asChild className={bigButton}>
                <Link href={`/consult?practice=${practice.id}`}>이 분야 상담 신청</Link>
              </Button>
              <Link href={`/fees?practice=${practice.id}`} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">수임 안내 보기</Link>
            </div>
          </div>
        </div>
      </section>

      {team.length ? (
        <section className={cn(container, 'pt-16 sm:pt-28')}>
          <h2 className={sectionTitle}>담당 변호사</h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-2">
            {team.map((person) => (
              <li key={person.id}>
                <Link href={`/people/${person.id}`} className="group grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8">
                  <Photo image={person.portrait} alt="" sizes="210px" className="aspect-[4/5] w-full object-[50%_22%]" />
                  <span>
                    <span className="block font-serif text-title-lg leading-[1.6] font-medium tracking-[-0.02em] text-pretty">{person.line}</span>
                    <span className="mt-4 block text-body"><span className="ink-line font-semibold">{person.name}</span> <span className="text-soft-foreground">{person.role}</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <RelatedColumns key={practice.id} title="관련 칼럼" practiceId={practice.id} limit={3} />
      <div className="h-20 sm:h-32" />
    </article>
  )
}
