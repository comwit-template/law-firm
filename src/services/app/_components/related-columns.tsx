'use client'

import { Suspense } from 'react'
import { useFirm } from '@/services/app/state/firm'
import { cn } from '@/lib/utils'
import { RowBones } from './bones'
import { ColumnRow } from './column-row'
import { container, sectionTitle } from './styles'

type Props = { title: string; practiceId?: string; authorId?: string; limit: number }

/** 업무분야와 구성원 아래에 붙는 글. 글을 기다리느라 위쪽 내용이 늦지 않게 따로 읽는다. */
export function RelatedColumns(props: Props) {
  return (
    <Suspense fallback={<div className={cn(container, 'pt-16 sm:pt-28')}><RowBones count={2} /></div>}>
      <Rows {...props} />
    </Suspense>
  )
}

function Rows({ title, ...arg }: Props) {
  const firm = useFirm((state) => ({ people: state.directory.data.people, columns: state.related.suspend(arg) }))
  const { items } = firm.columns.data
  if (!items.length) return null
  return (
    <section className={cn(container, 'pt-16 sm:pt-28')}>
      <h2 className={sectionTitle}>{title}</h2>
      <ul className="mt-6 divide-y divide-border border-y border-t-foreground border-b-border sm:mt-8">
        {items.map((column) => (
          <ColumnRow key={column.id} column={column} author={firm.people.find(({ id }) => id === column.authorId)} />
        ))}
      </ul>
    </section>
  )
}
