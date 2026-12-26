'use client'

import { InboxIcon } from '@comwit/ui/icons'
import { CONSULT_STATUSES, type ConsultStatus } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { AdminPage, AdminPageHeader, adminCard } from '@/services/admin/_components'
import { useAdminConsult } from '@/services/admin/state/consult'
import { useAdminContent } from '@/services/admin/state/content'
import { ConsultSheet } from './consult-sheet'
import { StatusChip } from './status-chip'

const every = { search: '', page: 1 }

export default function AdminConsults() {
  const consult = useAdminConsult((state) => ({ arg: state.arg, list: state.list.load(state.arg), actions: state.actions }))
  const content = useAdminContent((state) => ({ practices: state.practice.load(every) }))
  const { items, counts, page, totalPages } = consult.list.data
  const practiceName = (id: string) => content.practices.data.items.find((practice) => practice.id === id)?.title ?? '분야 모름'
  return (
    <AdminPage>
      <AdminPageHeader title="상담 신청" />
      <SegmentedControl<ConsultStatus | null>
        aria-label="상태"
        value={consult.arg.status}
        onValueChange={(status) => consult.actions.show({ status })}
        options={[
          { label: '전체', value: null },
          ...Object.entries(CONSULT_STATUSES).map(([value, label]) => ({ label, value: value as ConsultStatus, count: counts[value as ConsultStatus] })),
        ]}
      />
      {consult.list.isError ? <p role="alert" className="text-body text-destructive">{consult.list.error}</p> : null}
      {!consult.list.isSuccess && !consult.list.isError ? <Skeleton className="h-80 w-full rounded-card" /> : null}
      {consult.list.isSuccess && !items.length ? <EmptyState icon={<InboxIcon />} title={consult.arg.status ? '이 상태의 신청이 없어요' : '아직 들어온 신청이 없어요'} /> : null}
      {items.length ? (
        <ul className={cn(adminCard, 'divide-y divide-border overflow-hidden')} aria-busy={consult.list.isFetching}>
          {items.map((item) => (
            <li key={item.id}>
              <Button
                variant="plain"
                size="none"
                className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-4 py-4 text-left whitespace-normal hover:bg-accent active:scale-100 sm:px-5 lg:grid-cols-[5.5rem_6rem_9.5rem_minmax(0,1fr)_9rem]"
                onClick={() => consult.actions.open(item.id)}
              >
                <span className="flex"><StatusChip status={item.status} /></span>
                <span className="text-title-sm">{item.name}</span>
                <span className="text-body-sm text-soft-foreground max-lg:col-start-2 max-lg:row-start-2">{practiceName(item.practiceId)}{item.lawyerName ? <span className="block font-medium text-primary">{item.lawyerName} 희망</span> : null}</span>
                <span className="truncate text-body-sm text-muted-foreground max-lg:col-span-2 max-lg:col-start-2 max-lg:row-start-3">{item.preview}</span>
                <span className="text-right text-label text-muted-foreground tabular-nums max-lg:col-start-3 max-lg:row-start-1">{item.createdLabel}</span>
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
      <Pager page={page} totalPages={totalPages} onChange={(next) => consult.actions.show({ page: next })} />
      <ConsultSheet practiceName={practiceName} />
    </AdminPage>
  )
}
