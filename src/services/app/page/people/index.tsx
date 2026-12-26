'use client'

import { SearchIcon } from '@comwit/ui/icons'
import { findPeople, practicesOf } from '@/lib/firm'
import { Chip } from '@/lib/components/ui/chip'
import { Input } from '@/lib/components/ui/input'
import { cn } from '@/lib/utils'
import { PageTitle, PersonTile, container } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

export default function People() {
  const firm = useFirm((state) => ({ directory: state.directory.suspend(), arg: state.peopleArg, actions: state.actions }))
  const { practices } = firm.directory.data
  const { word, practiceId } = firm.arg
  const found = findPeople(firm.directory.data, word, practiceId)
  return (
    <>
      <PageTitle title="구성원" className="pb-6 sm:pb-8" />
      <div className={cn(container, 'pb-10')}>
        <label className="relative block max-w-md">
          <span className="sr-only">구성원 찾기</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" value={word} onChange={(event) => firm.actions.findPeople({ word: event.target.value })} placeholder="이름이나 초성 (ㅅㅇㄷ)" className="h-[3.375rem] bg-card pl-12 text-body" />
        </label>
        <div role="group" aria-label="업무분야" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ id: '', title: '전체' }, ...practices].map(({ id, title }) => (
            <Chip key={id} variant={id === practiceId ? 'solid' : 'outline'} tone={id === practiceId ? 'brand' : 'neutral'} aria-pressed={id === practiceId} onClick={() => firm.actions.findPeople({ practiceId: id })} className="h-11 px-4 text-label">
              {title}
            </Chip>
          ))}
        </div>
      </div>
      <section className={cn(container, 'pb-24')} aria-live="polite">
        {found.length ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-14">
            {found.map((person) => (
              <li key={person.id}>
                <PersonTile practiceId={practiceId} person={person} practices={practicesOf(practices, person)} word={word} sizes="(min-width: 1024px) 22vw, 45vw" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-16 text-title-md font-normal text-soft-foreground">조건에 맞는 구성원이 없습니다. 이름이나 업무분야를 다시 확인해 주세요.</p>
        )}
      </section>
    </>
  )
}
