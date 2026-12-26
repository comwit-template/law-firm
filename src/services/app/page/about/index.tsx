'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { PageTitle, Photo, container, sectionTitle, textLink } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

const gap = 'pt-16 sm:pt-28'

/** 사무소 사진과 사건 처리 원칙, 사람들, 등록 정보. 설립 연도나 수상, 처리 건수는 두지 않는다. */
export default function About() {
  const firm = useFirm((state) => ({ info: state.info.suspend(), directory: state.directory.suspend() }))
  if (!firm.info.data) return null
  const { name, about, location, contact } = firm.info.data
  const { people } = firm.directory.data
  const [lead, ...others] = about.photos
  const facts = [
    ['이름', name],
    ['주사무소', location.address],
    ['업무 시간', contact.hours],
    ['전화', contact.phone],
    ['이메일', contact.email],
    ['광고책임변호사', contact.adLawyer],
    ['사업자등록번호', contact.registration],
  ].filter(([, value]) => value)
  return (
    <>
      <PageTitle title="사무소">
        {about.lead ? <p className="mt-5 max-w-[42rem] text-body leading-[1.8] text-pretty text-soft-foreground">{about.lead}</p> : null}
      </PageTitle>
      {lead ? (
        <div className={container}>
          <Photo image={lead.image} alt={lead.alt} sizes="(min-width: 1440px) 1328px, 100vw" eager className="aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-[2/1]" />
        </div>
      ) : null}

      {about.ways.length ? (
        <section className={cn(container, gap, 'grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]')}>
          <h2 className={sectionTitle}>사건 처리 원칙</h2>
          <ol className="border-t border-foreground">
            {about.ways.map((way, index) => (
              <li key={index} className="grid gap-x-10 gap-y-2 border-b border-border py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:py-7">
                <h3 className="font-serif text-[1.375rem] leading-snug font-medium tracking-[-0.025em]">{way.title}</h3>
                <p className="text-body leading-[1.75] text-pretty text-soft-foreground">{way.text}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {others.length ? (
        <div className={cn(container, gap, 'grid gap-3 sm:grid-cols-2 md:gap-6')}>
          {others.map((photo, index) => (
            <Photo key={index} image={photo.image} alt={photo.alt} sizes="(min-width: 640px) 46vw, 100vw" className="aspect-[3/2] w-full" />
          ))}
        </div>
      ) : null}

      {people.length ? (
        <section className={cn(container, gap)}>
          <div className="flex items-end justify-between gap-6">
            <h2 className={sectionTitle}>구성원</h2>
            <Link href="/people" className={cn(textLink, 'shrink-0 text-label')}>
              모두 보기 <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-4 gap-x-3 gap-y-6 border-t border-foreground pt-6 sm:mt-8 md:pt-8 lg:grid-cols-8 lg:gap-x-5">
            {people.map((person) => (
              <li key={person.id}>
                <Link href={`/people/${person.id}`} className={cn('group block', focusRing)}>
                  <Photo image={person.portrait} alt="" sizes="(min-width: 1024px) 150px, 22vw" className="aspect-[4/5] w-full object-[50%_22%]" />
                  <span className="mt-2.5 block text-label font-semibold underline-offset-4 group-hover:underline">{person.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={cn(container, gap, 'grid gap-x-14 gap-y-6 pb-20 sm:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]')}>
        <div>
          <h2 className={sectionTitle}>등록 정보</h2>
          <Link href="/location" className={cn(textLink, 'mt-2 text-label md:mt-4')}>
            오시는 길 <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <dl className="border-t border-foreground">
          {facts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-border py-4 text-body md:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="text-soft-foreground">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
