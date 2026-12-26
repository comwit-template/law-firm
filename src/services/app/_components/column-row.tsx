import Link from 'next/link'
import { inquiryPath, readingMinutes, type Column, type Person } from '@/lib/firm'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Found } from './found'
import { Photo } from './photo'

/** 칼럼과 소식 한 줄. 글은 글로 보여 주고, 쓴 사람의 얼굴만 작게 둔다. */
export function ColumnRow({ column, author, lawyerId, word = '' }: { column: Column; lawyerId?: string; author?: Person; word?: string }) {
  return (
    <li>
      <Link href={inquiryPath('/columns/' + column.id, undefined, lawyerId)} className={cn('group grid gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center', focusRing)}>
        <span className="min-w-0">
          <span className="block font-serif text-title-lg leading-snug font-medium tracking-[-0.02em] text-pretty group-hover:text-primary">
            <Found text={column.title} word={word} />
          </span>
          <span className="mt-1.5 block text-body text-pretty text-soft-foreground">
            <Found text={column.summary} word={word} />
          </span>
        </span>
        <span className="flex items-center gap-3 text-label text-muted-foreground md:w-64 md:justify-end">
          {author ? (
            <>
              {author.portrait ? <Photo image={author.portrait} alt="" sizes="40px" className="size-10 rounded-full object-[50%_24%] md:order-last" /> : null}
              <span className="md:text-right">
                <span className="block font-semibold text-foreground">{author.name} {author.role}</span>
                {column.dateLabel} · {readingMinutes(column.body)}분
              </span>
            </>
          ) : (
            <span className="md:text-right">
              <span className="block font-semibold text-foreground">{column.category}</span>
              {column.dateLabel}
            </span>
          )}
        </span>
      </Link>
    </li>
  )
}
