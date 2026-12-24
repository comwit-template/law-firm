'use client'

import { useDeferredValue, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { SearchIcon, XIcon } from '@comwit/ui/icons'
import { findPeople, findPractices, practicesOf } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { ColumnRow, Found, PersonTile, container } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

const heading = 'text-title-md text-soft-foreground'

/** 업무분야, 구성원, 칼럼을 한 번에 찾는다. */
export default function Search() {
  const params = useSearchParams()
  const [typed, setTyped] = useState(params.get('q') ?? '')
  const word = useDeferredValue(typed.trim())
  const firm = useFirm((state) => ({
    directory: state.directory.suspend(),
    columns: state.related.load({ search: word, limit: 20 }),
  }))
  const directory = firm.directory.data
  const practices = word ? findPractices(directory, word) : []
  const people = word ? findPeople(directory, word) : []
  const columns = word ? firm.columns.data.items : []
  const empty = word && firm.columns.isSuccess && !practices.length && !people.length && !columns.length

  function type(value: string) {
    setTyped(value)
    // 기록을 늘리지 않고 주소만 맞춘다. 결과를 보고 뒤로 와도 찾던 말이 남는다.
    history.replaceState(null, '', value.trim() ? `/search?q=${encodeURIComponent(value.trim())}` : '/search')
  }

  return (
    <div className={cn(container, 'min-h-[70dvh] pt-9 pb-24 sm:pt-16')}>
      <h1 className="sr-only">전체 검색</h1>
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-0 size-7 -translate-y-1/2 text-primary sm:size-8" />
        <Input
          type="search"
          autoFocus
          aria-label="찾을 말"
          value={typed}
          onChange={(event) => type(event.target.value)}
          placeholder="보증금, 월급, 서이든"
          className="h-20 rounded-none border-0 border-b-2 border-foreground bg-transparent pr-12 pl-11 font-serif text-[1.75rem] font-medium tracking-[-0.03em] focus-visible:border-primary focus-visible:ring-0 sm:h-24 sm:pl-14 sm:text-[2.5rem] [&::-webkit-search-cancel-button]:hidden"
        />
        {typed ? (
          <Button type="button" variant="ghost" size="icon" onClick={() => type('')} aria-label="지우기" className="absolute top-1/2 right-0 size-11 -translate-y-1/2">
            <XIcon className="size-6" />
          </Button>
        ) : null}
      </div>

      <div className="mt-10 space-y-14" aria-live="polite">
        {!word ? (
          <section>
            <h2 className={heading}>이런 일로 많이 찾아요</h2>
            <ul className="mt-3 grid gap-x-14 border-t border-border md:grid-cols-2">
              {directory.practices.map((practice) => (
                <li key={practice.id} className="border-b border-border">
                  <Link href={`/practice/${practice.id}`} className={cn('flex min-h-14 items-center py-3 text-title-md font-normal', focusRing)}>
                    <span className="ink-line">{practice.situations[0].text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {practices.length ? (
          <section>
            <h2 className={heading}>업무분야 {practices.length}</h2>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {practices.map(({ practice, situation }) => (
                <li key={practice.id}>
                  <Link href={`/practice/${practice.id}`} className={cn('block py-5', focusRing)}>
                    <span className="font-serif text-title-lg font-medium"><Found text={practice.title} word={word} /></span>
                    <span className="mt-1.5 block text-body text-soft-foreground"><Found text={situation ?? practice.works.join(', ')} word={word} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {people.length ? (
          <section>
            <h2 className={heading}>구성원 {people.length}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-8 lg:grid-cols-5">
              {people.map((person) => (
                <li key={person.id}>
                  <PersonTile person={person} practices={practicesOf(directory.practices, person)} word={word} sizes="(min-width: 1024px) 18vw, 45vw" />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {columns.length ? (
          <section>
            <h2 className={heading}>칼럼·소식 {columns.length}</h2>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {columns.map((column) => (
                <ColumnRow key={column.id} column={column} word={word} author={directory.people.find(({ id }) => id === column.authorId)} />
              ))}
            </ul>
          </section>
        ) : null}
        {empty ? (
          <p className="text-title-md leading-relaxed font-normal text-soft-foreground">
            ‘{word}’(으)로 찾은 것이 없어요. 짧은 낱말로 다시 찾거나 <Link href="/consult" className="font-semibold text-primary underline underline-offset-4">상담 신청</Link>에 상황을 적어 주세요.
          </p>
        ) : null}
      </div>
    </div>
  )
}
