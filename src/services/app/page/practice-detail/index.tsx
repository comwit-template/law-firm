'use client'

import Link from 'next/link'
import { peopleFor, inquiryPath } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { Missing, Photo, Portrait, showPortrait, RelatedColumns, bigButton, container, sectionTitle, useDetailId, useInquiry, textLink } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'
import { Materials } from './materials'

export default function PracticeDetail() {
  const id = useDetailId()
  const { lawyer, consultUrl, feesUrl } = useInquiry()
  const firm = useFirm((state) => ({ directory: state.directory.suspend(), info: state.info.suspend() }))
  const { practices, people } = firm.directory.data
  const practice = practices.find((item) => item.id === id)
  if (!practice) return <Missing href="/practice" label="업무분야 모두 보기" />
  const fees = firm.info.data?.fees
  const consultationFee = fees?.items.find(({ name }) => name === '상담료')
  const team = peopleFor(people, practice.id)

  return (
    <article>
      <header className="bg-primary-strong text-primary-foreground">
        <div className={cn(container, 'grid items-center gap-8 py-9 sm:py-12 md:grid-cols-[minmax(0,1fr)_35%] lg:gap-16')}>
          <div>
            <h1 className="font-serif text-[2.375rem] leading-tight font-medium tracking-[-0.04em] sm:text-[3.25rem]">{practice.title}</h1>
            <p className="mt-4 text-title-md leading-relaxed font-normal text-pretty">{practice.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild variant="secondary" className={cn(bigButton, 'bg-card text-foreground')}>
                <Link href={consultUrl}>{lawyer ? lawyer.name + ' 변호사 ' : ''}상담 신청</Link>
              </Button>
              <a href="#preparation" className={cn(textLink, 'font-medium text-primary-foreground underline underline-offset-4')}>상담 준비와 비용 보기</a>
            </div>
          </div>
          <Photo image={practice.image} alt="" sizes="440px" eager className="hidden aspect-[2/1] w-full md:block" />
        </div>
      </header>

      {team.length ? (
        <section className={cn(container, 'pt-10 sm:pt-14')}>
          <h2 className={sectionTitle}>담당 변호사</h2>
          <ul className="mt-6 grid gap-x-12 border-t border-foreground lg:grid-cols-2">
            {team.map((person) => (
              <li key={person.id} className={cn('border-b border-border py-5', showPortrait(person.portrait) && 'grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[7rem_minmax(0,1fr)]')}>
                <Portrait image={person.portrait} sizes="125px" className="aspect-[4/5] w-full object-[50%_22%]" />
                <div>
                  <Link className="inline-flex min-h-11 items-center gap-3" href={inquiryPath('/people/' + person.id, practice.id)}>
                    <span className="ink-line font-serif text-title-lg font-medium">{person.name}</span>
                    <span className="text-label text-soft-foreground">{person.role}</span>
                  </Link>
                  {person.practiceIds[0] === practice.id ? <p className="mb-2 text-body">{person.line}</p> : null}
                  {person.days.length ? <p className="text-label text-soft-foreground">상담 요일 · {person.days.join(' · ')}</p> : null}
                  <div className="mt-1 flex flex-wrap gap-x-5">
                    <Link className={cn(textLink, 'text-label underline underline-offset-4')} href={inquiryPath('/people/' + person.id, practice.id)}>프로필 보기</Link>
                    <Link className={cn(textLink, 'text-label')} href={inquiryPath('/consult', practice.id, person.id)}>{person.name} 변호사 상담 신청</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={cn(container, 'pt-10 sm:pt-16')}>
        <h2 className={sectionTitle}>주요 문의와 검토 사항</h2>
        <ul className="mt-6 divide-y divide-border border-y border-t-foreground border-b-border sm:mt-8">
          {practice.situations.map((situation, index) => (
            <li key={index} className="grid gap-x-16 gap-y-2 py-6 md:grid-cols-2">
              <p className="font-serif text-title-lg font-medium tracking-[-0.02em] text-primary">{situation.text}</p>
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
            {consultationFee || fees?.lead ? <h2 className="font-serif text-title-lg font-medium">상담료와 수임료</h2> : null}
            {consultationFee ? <p className="mt-3 text-body leading-relaxed">상담료 · {consultationFee.text} {consultationFee.amount}</p> : null}
            {fees?.lead ? <p className="mt-2 text-body leading-relaxed text-soft-foreground">{fees.lead}</p> : null}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button asChild className={bigButton}>
                <Link href={consultUrl}>{lawyer ? lawyer.name + ' 변호사' : '이 분야'} 상담 신청</Link>
              </Button>
              <Link href={feesUrl} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">수임 안내 보기</Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedColumns key={practice.id} title="관련 칼럼" practiceId={practice.id} limit={3} />
      <div className="h-20 sm:h-32" />
    </article>
  )
}
