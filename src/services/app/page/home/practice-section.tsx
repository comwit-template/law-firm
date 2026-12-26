'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowRightIcon, ChevronRightIcon, ChevronLeftIcon } from '@comwit/ui/icons'
import { homeSituations, peopleFor, type Column, type Directory } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo, container, sectionTitle, textLink } from '@/services/app/_components'

export function PracticeSection({ directory, columns }: { directory: Directory; columns: Column[] }) {
  const tabs = useRef<HTMLDivElement>(null)
  const move = (direction: number) => {
    const list = tabs.current
    if (list) list.scrollBy({ left: direction * list.clientWidth * 0.75 })
  }
  const active = useSearchParams().get('practice')
  const fields = homeSituations(directory)
  const current = fields.find(({ practice }) => practice.id === active) ?? fields[0]
  if (!current) return null
  const { practice, person } = current
  const article = columns.find((item) => item.category === '법률 칼럼' && item.practiceId === practice.id && item.authorId === person.id)
  const team = peopleFor(directory.people, practice.id)
  return (
    <section className={cn(container, 'py-7 sm:pt-12 sm:pb-20')}>
      <div className="flex flex-wrap items-center justify-between">
        <h2 className={sectionTitle}>업무분야</h2>
        <div className="flex items-center gap-1">
          {fields.length > 2 ? (
            <div className="mr-2 flex items-center xl:hidden">
              <Button variant="plain" size="none" className="size-11" aria-label="이전 분야 보기" onClick={() => move(-1)}><ChevronLeftIcon className="size-5" /></Button>
              <Button variant="plain" size="none" className="size-11" aria-label="다음 분야 보기" onClick={() => move(1)}><ChevronRightIcon className="size-5" /></Button>
            </div>
          ) : null}
          <Link href="/practice" className={cn(textLink, 'gap-3 font-medium')}>전체 분야 <ArrowRightIcon className="size-4" /></Link>
        </div>
      </div>
      <div ref={tabs} className="mt-3 flex justify-between gap-x-6 overflow-x-auto border-b border-border-strong [scrollbar-width:thin] sm:mt-5" role="group" aria-label="분야 선택">
        {fields.map(({ practice: item }) => (
          <Button variant="plain" size="none" key={item.id} aria-pressed={item.id === practice.id}
            className="min-h-12 rounded-none border-b-[3px] border-transparent text-[1rem] font-medium text-soft-foreground focus-visible:ring-inset aria-pressed:border-brass aria-pressed:font-bold aria-pressed:text-primary sm:min-h-15 sm:text-[1.125rem]"
            onClick={(event) => {
              history.replaceState(null, '', '/?practice=' + item.id)
              event.currentTarget.scrollIntoView({ inline: 'nearest', block: 'nearest' })
            }}>
            {item.title}
          </Button>
        ))}
      </div>
      <div aria-live="polite" className="grid gap-6 pt-5 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
        <div>
          <p className="max-w-xl font-serif text-[1.25rem] leading-[1.55] font-medium tracking-[-0.03em] text-pretty sm:text-[1.6rem]">{practice.summary}</p>
          <Link className={cn(textLink, 'mt-1 gap-3 font-medium sm:mt-3')} href={'/practice/' + practice.id}>진행 절차와 준비 자료 <ArrowRightIcon className="size-4" /></Link>
          {article ? (
            <Link className={cn('group mt-2 flex min-h-11 items-baseline gap-4 border-t border-border pt-4 text-body sm:mt-5', focusRing)} href={'/columns/' + article.id}>
              <span className="shrink-0 text-label font-semibold text-brass">법률 칼럼</span>
              <span className="ink-line">{article.title}</span>
            </Link>
          ) : null}
        </div>
        <div className="lg:border-l lg:border-border lg:pl-12">
          <h3 className="text-label font-semibold tracking-wide text-brass">담당 변호사</h3>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-7">
            {team.slice(0, 2).map((member) => (
              <li key={member.id}>
                <Link href={'/people/' + member.id + '?practice=' + practice.id} className={cn('group flex items-center gap-4', focusRing)}>
                  {member.portrait ? <Photo image={member.portrait} alt="" sizes="110px" className="aspect-[4/5] w-[4.5rem] shrink-0 object-[50%_20%] sm:w-[6.5rem]" /> : null}
                  <span>
                    <span className="ink-line font-serif text-[1.55rem] font-medium">{member.name}</span>
                    <span className="ml-2 text-label text-soft-foreground">{member.role}</span>
                    <span className="mt-1.5 block text-label leading-relaxed text-soft-foreground">{member.practiceIds[0] === practice.id ? member.line : practice.title}</span>
                    {member.days.length ? <span className="mt-1 block text-label text-muted-foreground">상담 · {member.days.join(' · ')}</span> : null}
                  </span>
                  <ArrowRightIcon className="ml-auto size-4 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
          {team.length > 2 ? <Link href={'/practice/' + practice.id} className={textLink}>담당 변호사 전체 보기</Link> : null}
        </div>
      </div>
    </section>
  )
}
