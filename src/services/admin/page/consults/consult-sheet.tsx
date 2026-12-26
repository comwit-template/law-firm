'use client'

import { MailIcon, PhoneIcon, Trash2Icon } from '@comwit/ui/icons'
import { CONSULT_STATUSES, type ConsultStatus } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/lib/components/ui/sheet'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { useAdminConsult } from '@/services/admin/state/consult'

export function ConsultSheet({ practiceName }: { practiceName(id: string): string }) {
  const consult = useAdminConsult((state) => ({ openId: state.openId, sheetOpen: state.sheetOpen, actions: state.actions }))
  return (
    <Sheet open={consult.sheetOpen} onOpenChange={(open) => !open && consult.actions.close()}>
      <SheetContent side="right" glassVariant="frosted" className="flex w-full flex-col gap-0 overflow-y-auto bg-background p-0 sm:max-w-lg">
        {consult.openId ? <ConsultDetail id={consult.openId} practiceName={practiceName} /> : null}
      </SheetContent>
    </Sheet>
  )
}

/** 신청 하나의 전체 내용. 열 때만 읽는다. */
function ConsultDetail({ id, practiceName }: { id: string; practiceName(id: string): string }) {
  const consult = useAdminConsult((state) => ({ detail: state.detail.load(id), saving: state.saving, actions: state.actions }))
  const item = consult.detail.data
  return (
    <>
      <SheetHeader className="border-b border-border px-6 py-5">
        <SheetTitle className="text-display-sm">{item?.name ?? '상담 신청'}</SheetTitle>
        <SheetDescription className="text-label text-muted-foreground">{item ? `${practiceName(item.practiceId)} · ${item.createdLabel}` : '불러오는 중'}</SheetDescription>
      </SheetHeader>
      {consult.detail.isError ? <p role="alert" className="p-6 text-body text-destructive">{consult.detail.error}</p> : null}
      {!item && !consult.detail.isError ? <Skeleton className="m-6 h-60" /> : null}
      {item ? (
        <div className="flex flex-1 flex-col gap-7 px-6 py-6">
          <SegmentedControl<ConsultStatus>
            aria-label="상태 바꾸기"
            size="md"
            className="self-start"
            value={item.status}
            disabled={consult.saving}
            onValueChange={(status) => consult.actions.setStatus(item.id, status)}
            options={Object.entries(CONSULT_STATUSES).map(([value, label]) => ({ label, value: value as ConsultStatus }))}
          />
          <dl className="flex gap-4 border-y border-border py-4 text-body">
            <dt className="text-soft-foreground">희망 변호사</dt>
            <dd className="font-semibold">{item.lawyerName || '미지정'}</dd>
          </dl>
          <p className="text-title-md leading-[1.8] font-normal whitespace-pre-line">{item.story}</p>
          <div>
            <p className="text-label text-soft-foreground">{item.method} · {item.times.join(', ')}</p>
            <Button asChild className="mt-3 h-12 w-full text-body">
              {item.method === '이메일' ? (
                <a href={`mailto:${item.contact}`}><MailIcon /> {item.contact}</a>
              ) : (
                <a href={`tel:${item.contact}`}><PhoneIcon /> {item.contact}</a>
              )}
            </Button>
          </div>
          <Button type="button" variant="ghost" className="mt-auto h-11 self-start text-muted-foreground" onClick={() => consult.actions.remove(item.id)}>
            <Trash2Icon /> 완전히 지우기
          </Button>
        </div>
      ) : null}
    </>
  )
}
