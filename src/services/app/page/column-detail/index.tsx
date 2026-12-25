'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { COLUMN_NOTE, dayLabel, readingMinutes } from '@/lib/firm'
import { MarkdownViewer } from '@/lib/components/ui/markdown-viewer'
import { focusRing } from '@/lib/interaction'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import { Missing, Photo, container, textLink } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

export default function ColumnDetail() {
  const { id } = useParams<{ id: string }>()
  const firm = useFirm((state) => ({ directory: state.directory.suspend(), column: state.column.suspend(id ?? keepPreviousKey) }))
  const column = firm.column.data
  if (id == null && !column && !firm.column.isSuccess) return null
  if (!column) return <Missing href="/columns" label="칼럼·소식 보기" />
  const { practices, people } = firm.directory.data
  const author = people.find((person) => person.id === column.authorId)
  const practice = practices.find((item) => item.id === column.practiceId)
  const note = column.note || (column.category === '법률 칼럼' ? COLUMN_NOTE : '')

  return (
    <article className={cn(container, 'pt-9 pb-20 sm:pt-20 sm:pb-32')}>
      <header className="mx-auto max-w-[46rem]">
        <p className="text-label text-soft-foreground">
          {column.category}
          <span className="mx-2.5 text-border-strong" aria-hidden="true">|</span>
          {column.dateLabel}
          <span className="mx-2.5 text-border-strong" aria-hidden="true">|</span>
          읽는 데 {readingMinutes(column.body)}분
        </p>
        <h1 className="mt-4 font-serif text-[2rem] leading-[1.35] font-medium tracking-[-0.04em] text-balance sm:text-[3rem]">{column.title}</h1>
        {author ? (
          <Link href={`/people/${author.id}`} className={cn('mt-7 inline-flex items-center gap-3.5 text-body', focusRing)}>
            <Photo image={author.portrait} alt="" sizes="48px" className="size-12 rounded-full object-[50%_24%]" />
            <span className="ink-line font-semibold">{author.name} {author.role}</span>
          </Link>
        ) : null}
      </header>
      {column.image ? <Photo image={column.image} alt="" sizes="(min-width: 1024px) 960px, 100vw" eager className="mx-auto mt-9 aspect-[3/2] w-full max-w-[60rem] sm:mt-12" /> : null}
      <div className="mx-auto mt-10 max-w-[46rem] sm:mt-14">
        <MarkdownViewer
          value={column.body}
          className="text-[1.0625rem] leading-[1.9] text-foreground sm:text-[1.1875rem] [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-[1.5rem] [&_h2]:font-medium [&_h2]:tracking-[-0.03em] sm:[&_h2]:text-[1.75rem] [&_li]:my-1.5 [&_p]:my-4"
        />
        {note || column.reviewedOn ? (
          <div className="mt-12 space-y-1 border-t border-border pt-5 text-label leading-relaxed text-soft-foreground">
            {column.reviewedOn ? <p>{dayLabel(column.reviewedOn)}에 다시 읽고 고쳤어요.</p> : null}
            {note ? <p>{note}</p> : null}
          </div>
        ) : null}
        {practice ? (
          <Link href={`/practice/${practice.id}`} className={cn('group mt-10 flex items-center gap-6 bg-card p-5 shadow-card sm:p-6', focusRing)}>
            <Photo image={practice.image} alt="" sizes="160px" className="aspect-[3/2] w-28 shrink-0 sm:w-40" />
            <span className="min-w-0">
              <span className="ink-line font-serif text-title-lg font-medium">{practice.title}</span>
              <span className="mt-1.5 block text-label leading-relaxed text-soft-foreground">진행 순서와 준비할 자료 보기</span>
            </span>
            <ArrowRightIcon className="ml-auto size-5 shrink-0 text-primary" />
          </Link>
        ) : null}
        <Link href="/columns" className={cn(textLink, 'mt-8')}>칼럼·소식 목록</Link>
      </div>
    </article>
  )
}
