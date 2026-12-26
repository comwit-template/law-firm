'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { COLUMN_CATEGORIES } from '@/lib/firm'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/lib/components/ui/select'
import { cn } from '@/lib/utils'
import { ColumnRow, PageTitle, container } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

const ALL = 'all'

/** 고른 조건을 주소에 남긴다. 뒤로 가도, 주소를 보내도 같은 목록이 열린다. */
export default function Columns() {
  const router = useRouter()
  const params = useSearchParams()
  const category = params.get('category') ?? ''
  const practiceId = params.get('practice') ?? ''
  const page = Math.max(1, Number(params.get('page')) || 1)
  const firm = useFirm((state) => ({
    directory: state.directory.suspend(),
    list: state.columns.suspend({ category, practiceId, page }),
  }))
  const { practices, people } = firm.directory.data
  const { items, totalPages } = firm.list.data

  function show(change: Record<string, string>) {
    const next = new URLSearchParams(params)
    next.delete('page')
    for (const [key, value] of Object.entries(change)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    router.push(`/columns${next.size ? `?${next}` : ''}`, { scroll: false })
  }

  return (
    <>
      <PageTitle title="칼럼·소식">
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <SegmentedControl
            aria-label="종류"
            size="md"
            className="rounded-control"
            value={category}
            onValueChange={(value) => show({ category: value })}
            options={[{ label: '전체', value: '' }, ...COLUMN_CATEGORIES.map((value) => ({ label: value, value: value as string }))]}
          />
          <Select value={practiceId || ALL} onValueChange={(value) => show({ practice: value === ALL ? '' : value })}>
            <SelectTrigger aria-label="업무분야" className="h-11 w-48 bg-card text-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>모든 업무분야</SelectItem>
              {practices.map(({ id, title }) => <SelectItem key={id} value={id}>{title}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </PageTitle>
      <section className={cn(container, 'pb-24')} aria-busy={firm.list.isFetching}>
        {items.length ? (
          <ul className="divide-y divide-border border-y border-t-foreground border-b-border">
            {items.map((column) => (
              <ColumnRow key={column.id} column={column} author={people.find(({ id }) => id === column.authorId)} />
            ))}
          </ul>
        ) : (
          <p className="border-t border-foreground py-16 text-title-md font-normal text-soft-foreground">조건에 맞는 글이 없습니다.</p>
        )}
        <Pager page={page} totalPages={totalPages} onChange={(next) => { show({ page: next > 1 ? String(next) : '' }); scrollTo(0, 0) }} className="mt-10" />
      </section>
    </>
  )
}
