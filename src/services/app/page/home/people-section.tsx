'use client'


import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { practicesOf, type Directory } from '@/lib/firm'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo, container, sectionTitle, textLink } from '@/services/app/_components'

/** 같은 벽 앞에 나란히 선 얼굴들. 사이를 띄우지 않아 한 장면처럼 이어진다. */
export function PeopleSection({ directory }: { directory: Directory }) {
  return (
    <section>
      <div className={cn(container, 'flex items-end justify-between gap-6 pb-8')}>
        <h2 className={sectionTitle}>맞은편에 앉을 사람들</h2>
        <Link href="/people" className={cn(textLink, 'shrink-0')}>
          모두 보기 <ArrowRightIcon className="size-4" />
        </Link>
      </div>
      <ul className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:grid lg:auto-cols-fr lg:grid-flow-col lg:overflow-visible">
        {directory.people.slice(0, 8).map((person) => (
          <li key={person.id} className="w-[44vw] shrink-0 snap-start sm:w-[26vw] lg:w-auto">
            <Link href={`/people/${person.id}`} className={cn('group block', focusRing)}>
              <Photo image={person.portrait} alt="" sizes="(min-width: 1024px) 13vw, 44vw" className="aspect-[3/4] w-full object-[50%_20%]" />
              <span className="block px-4 pt-4 pb-1 lg:px-3 xl:px-4">
                <span className="ink-line font-serif text-title-lg font-medium">{person.name}</span>
                <span className="mt-1.5 block text-label text-soft-foreground">{practicesOf(directory.practices, person)[0]?.title ?? person.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
