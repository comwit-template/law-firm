'use client'


import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import type { Column, Person } from '@/lib/firm'
import { cn } from '@/lib/utils'
import { ColumnRow, container, sectionTitle, textLink } from '@/services/app/_components'

export function ColumnSection({ columns, people }: { columns: Column[]; people: Person[] }) {
  if (!columns.length) return null
  return (
    <section className={cn(container, 'pb-16 sm:pb-28')}>
      <div className="flex items-end justify-between gap-6">
        <h2 className={sectionTitle}>칼럼·소식</h2>
        <Link href="/columns" className={cn(textLink, 'shrink-0')}>
          모두 보기 <ArrowRightIcon className="size-4" />
        </Link>
      </div>
      <ul className="mt-6 divide-y divide-border border-y border-t-foreground border-b-border sm:mt-8">
        {columns.map((column) => (
          <ColumnRow key={column.id} column={column} author={people.find(({ id }) => id === column.authorId)} />
        ))}
      </ul>
    </section>
  )
}
