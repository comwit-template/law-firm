'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { inquiryPath, practicesOf } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Missing, Portrait, showPortrait, RelatedColumns, bigButton, container, sceneAt, textLink, useDetailId, useInquiry } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

export default function PersonDetail() {
  const id = useDetailId()
  const { practice, consultUrl, feesUrl } = useInquiry()
  const firm = useFirm((state) => ({ directory: state.directory.suspend() }))
  const { practices, people } = firm.directory.data
  const person = people.find((item) => item.id === id)
  if (!person) return <Missing href="/people" label="구성원 모두 보기" />
  const photo = person.scene ?? person.portrait
  const withPhoto = showPortrait(photo)
  const mine = practicesOf(practices, person)

  return (
    <article className="pb-20 sm:pb-28">
      <div className="border-b border-border bg-secondary">
        <div className={cn(container, 'grid items-center gap-x-5 gap-y-5 py-8 sm:gap-x-10 sm:py-14 lg:gap-x-16', withPhoto ? 'grid-cols-[6rem_1fr] sm:grid-cols-[30%_1fr] lg:grid-cols-[24%_1fr]' : 'sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]')}>
          <Portrait image={photo} sizes="(min-width: 640px) 330px, 96px" eager style={sceneAt(person)} className="scene aspect-[4/5] w-full sm:row-span-2" />
          <div className={withPhoto ? 'sm:self-end' : 'sm:self-start'}>
            <h1 className="font-serif text-[2rem] leading-tight font-medium tracking-[-0.03em] sm:text-[3rem]">
              {person.name}
              <span className="ml-2 inline-block font-sans text-label tracking-normal text-soft-foreground sm:ml-4 sm:text-title-md">{person.role}</span>
            </h1>
            {person.specialtyOn && person.specialty ? <p className="mt-3 text-label font-semibold text-primary">대한변호사협회 등록 전문분야 · {person.specialty}</p> : null}
            <p className="mt-3 font-serif text-body font-medium text-primary sm:text-title-lg">{person.line}</p>
          </div>
          <div className={cn('max-w-3xl sm:self-start', withPhoto && 'max-sm:col-span-2')}>
            <p className="text-body leading-[1.8] text-pretty whitespace-pre-line text-soft-foreground">{person.intro}</p>
            {person.career.length ? <p className="mt-4 text-label leading-relaxed"><strong>약력</strong>　{person.career.join(' · ')}</p> : null}
            {person.days.length ? <p className="mt-4 text-label"><strong>상담 요일</strong>　{person.days.join(' · ')}</p> : null}
            {person.email ? <a href={`mailto:${person.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline">{person.email}</a> : null}
            {practice ? (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Button asChild className={cn(bigButton, 'h-auto min-h-13 max-w-full px-4 py-3 whitespace-normal')}>
                  <Link href={consultUrl}>{practice.title} · {person.name} 변호사 상담 신청</Link>
                </Button>
                <Link href={feesUrl} className={textLink}>수임 안내 <ArrowRightIcon className="size-4" /></Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {mine.length ? (
        <section className={cn(container, 'pt-10 sm:pt-14')}>
          <h2 className="border-b border-foreground pb-4 font-serif text-[1.625rem] font-medium">담당 업무</h2>
          <ul className="divide-y divide-border border-b border-border">
            {mine.map((item) => (
              <li key={item.id} className="grid gap-x-6 py-3 sm:grid-cols-[1fr_auto] sm:items-center">
                <Link href={inquiryPath('/practice/' + item.id, undefined, person.id)} className={cn('grid gap-x-6 gap-y-2 py-2 lg:grid-cols-[14rem_1fr] lg:items-center', focusRing)}>
                  <span className="ink-line w-fit text-title-md">{item.title}</span>
                  <span className="text-body leading-relaxed text-soft-foreground">{item.summary}</span>
                </Link>
                <Link href={inquiryPath('/consult', item.id, person.id)} aria-label={item.title + ' 상담 신청'} className={cn(textLink, 'text-label')}>상담 신청 <ArrowRightIcon className="size-4" /></Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <RelatedColumns key={person.id} title={person.name + ' ' + person.role + '의 칼럼'} authorId={person.id} limit={5} />
    </article>
  )
}
