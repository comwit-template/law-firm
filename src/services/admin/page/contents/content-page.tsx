'use client'

import { useState } from 'react'
import { ArrowDownIcon, ArrowUpIcon, ImageIcon, PencilIcon, PlusIcon, SearchIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Pager } from '@/lib/components/ui/pager'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/lib/components/ui/sheet'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { fieldErrors } from '@/lib/form-errors'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { AdWordsNote, AdminPage, AdminPageHeader, adminCard } from '@/services/admin/_components'
import { useAdminContent, type ContentKind, type ContentMap, type OrderedKind } from '@/services/admin/state/content'
import type { z } from 'zod'

export type FormProps<K extends ContentKind> = {
  value: ContentMap[K]['input']
  set(change: Partial<ContentMap[K]['input']>): void
  errors: Record<string, string>
}

type Props<K extends ContentKind> = {
  kind: K
  title: string
  noun: string
  schema: z.ZodType
  blank(): ContentMap[K]['input']
  /** 화면에 보이는 순서를 바꿀 수 있는 종류 */
  ordered?: K & OrderedKind
  /** 목록 한 줄에 보일 사진과 설명 */
  row(item: ContentMap[K]['view']): { title: string; image: ImageAsset | null; meta: string; date?: string; portrait?: boolean }
  Form: React.ComponentType<FormProps<K>>
}

/** 구성원, 업무분야, 칼럼이 함께 쓰는 목록과 고치기 화면 */
export function ContentPage<K extends ContentKind>({ kind, title, noun, schema, blank, ordered, row, Form }: Props<K>) {
  const content = useAdminContent((state) => ({
    arg: state.args[kind],
    list: state[kind as ContentKind].load(state.args[kind]),
    saving: state.saving,
    actions: state.actions,
  }))
  const [editing, setEditing] = useState<{ id: string | null; value: ContentMap[K]['input'] } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { items, page, totalPages, total } = content.list.data

  function open(item?: ContentMap[K]['view']) {
    setErrors({})
    if (!item) return setEditing({ id: null, value: blank() })
    const { id, dateLabel: _dateLabel, ...value } = item as typeof item & { dateLabel?: string }
    setEditing({ id, value: value as unknown as ContentMap[K]['input'] })
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (!editing) return
    const found = fieldErrors(schema, editing.value)
    setErrors(found ?? {})
    if (!found && (await content.actions.save(kind, editing.id, editing.value))) setEditing(null)
  }

  return (
    <AdminPage>
      <AdminPageHeader
        title={title}
        action={
          <Button type="button" className="h-11 px-5" onClick={() => open()}>
            <PlusIcon /> {noun} 올리기
          </Button>
        }
      />
      <label className="relative block max-w-sm">
        <span className="sr-only">{title} 찾기</span>
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input type="search" value={content.arg.search} onChange={(event) => content.actions.find(kind, { search: event.target.value })} placeholder={`${title} 찾기`} className="h-11 bg-card pl-10" />
      </label>

      {content.list.isError ? <p role="alert" className="text-body text-destructive">{content.list.error}</p> : null}
      <ul className={cn(adminCard, 'divide-y divide-border overflow-hidden')} aria-busy={content.list.isFetching}>
        {!content.list.isSuccess && !content.list.isError
          ? Array.from({ length: 5 }, (_, index) => (
              <li key={index} className="flex items-center gap-4 p-4">
                <Skeleton className="h-16 w-24 rounded-lg" />
                <Skeleton className="h-5 w-56" />
              </li>
            ))
          : null}
        {(items as ContentMap[K]['view'][]).map((item, index) => {
          const { title: name, image, meta, date, portrait } = row(item)
          return (
            <li key={item.id} className="flex items-center gap-4 p-3 sm:p-4">
              {image ? (
                <img src={image.thumb ?? image.url} alt="" className={cn('shrink-0 rounded-lg border border-border object-cover', portrait ? 'h-20 w-14' : 'h-16 w-24')} />
              ) : (
                <span className="grid h-16 w-24 shrink-0 place-items-center rounded-lg bg-secondary text-muted-foreground">
                  <ImageIcon className="size-6" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-title-md">{name}</p>
                <p className="mt-1 truncate text-body-sm text-muted-foreground">{meta}</p>
                {date ? <p className="text-body-sm text-muted-foreground tabular-nums sm:hidden">{date}</p> : null}
              </div>
              {date ? <p className="hidden shrink-0 text-body-sm text-muted-foreground tabular-nums sm:block">{date}</p> : null}
              <div className="flex shrink-0">
                {ordered && !content.arg.search ? (
                  <span className="hidden sm:flex">
                    <Button type="button" variant="ghost" size="icon" className="size-11" disabled={index === 0} onClick={() => content.actions.move(ordered, item.id, -1)} aria-label={`${name} 앞으로`}>
                      <ArrowUpIcon className="size-5" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="size-11" disabled={index === items.length - 1} onClick={() => content.actions.move(ordered, item.id, 1)} aria-label={`${name} 뒤로`}>
                      <ArrowDownIcon className="size-5" />
                    </Button>
                  </span>
                ) : null}
                <Button type="button" variant="ghost" size="icon" className="size-11" onClick={() => open(item)} aria-label={`${name} 고치기`}>
                  <PencilIcon className="size-5" />
                </Button>
                <Button type="button" variant="ghost" size="icon" className="size-11" onClick={() => content.actions.remove(kind, item.id, name)} aria-label={`${name} 지우기`}>
                  <Trash2Icon className="size-5" />
                </Button>
              </div>
            </li>
          )
        })}
        {content.list.isSuccess && total === 0 ? <li className="py-16 text-center text-body text-muted-foreground">아직 올린 {noun}이(가) 없어요.</li> : null}
      </ul>
      <Pager page={page} totalPages={totalPages} onChange={(next) => content.actions.find(kind, { page: next })} />

      <Sheet open={editing !== null} onOpenChange={(next) => !next && setEditing(null)}>
        <SheetContent side="right" glassVariant="frosted" className="flex w-full flex-col gap-0 bg-background p-0 sm:max-w-2xl">
          <SheetHeader className="border-b border-border px-6 py-5">
            <SheetTitle className="text-display-sm">{editing?.id ? `${noun} 고치기` : `${noun} 올리기`}</SheetTitle>
            <SheetDescription className="sr-only">저장하면 사이트에 바로 보여요.</SheetDescription>
          </SheetHeader>
          {editing ? (
            <form onSubmit={save} noValidate className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <Form
                  value={editing.value}
                  errors={errors}
                  set={(change) => {
                    setErrors({})
                    setEditing((now) => now && { ...now, value: { ...now.value, ...change } })
                  }}
                />
                {errors[''] ? <p role="alert" className="text-label text-destructive">{errors['']}</p> : null}
              </div>
              <div className="space-y-3 border-t border-border px-6 py-4">
                <AdWordsNote value={editing.value} />
                <div className="flex gap-3">
                <Button type="submit" disabled={content.saving} className="h-12 flex-1">{content.saving ? '저장하는 중…' : '저장'}</Button>
                <Button type="button" variant="outline" className="h-12 px-6" onClick={() => setEditing(null)}>닫기</Button>
                </div>
              </div>
            </form>
          ) : null}
        </SheetContent>
      </Sheet>
    </AdminPage>
  )
}
