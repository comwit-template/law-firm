'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { practicesOf, type Directory } from '@/lib/firm'
import { cn } from '@/lib/utils'
import { PersonTile, container, sectionTitle, textLink } from '@/services/app/_components'

export function PeopleSection({ directory }: { directory: Directory }) {
  return (
    <section className={container}>
      <div className="flex items-end justify-between gap-6 pb-6">
        <h2 className={sectionTitle}>변호사 소개</h2>
        <Link href="/people" className={cn(textLink, 'shrink-0')}>모두 보기 <ArrowRightIcon className="size-4" /></Link>
      </div>
      <ul className="grid gap-x-10 sm:grid-cols-2 xl:grid-cols-4">
        {directory.people.slice(0, 8).map((person) => (
          <li key={person.id}>
            <PersonTile person={person} practices={practicesOf(directory.practices, person)} sizes="90px" />
          </li>
        ))}
      </ul>
    </section>
  )
}
