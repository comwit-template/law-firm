import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { inquiryPath, type Person, type Practice } from '@/lib/firm'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Found } from './found'
import { Photo } from './photo'

export function PersonTile({ person, practices, practiceId, sizes, word = '', className }: { person: Person; practiceId?: string; practices: Practice[]; sizes: string; word?: string; className?: string }) {
  return (
    <Link href={inquiryPath('/people/' + person.id, practiceId)} className={cn('group flex h-full items-center gap-4 border-t border-border-strong py-6', focusRing, className)}>
      {person.portrait ? <Photo image={person.portrait} alt="" sizes={sizes} className="aspect-[4/5] w-[4.5rem] shrink-0 object-[50%_22%]" /> : null}
      <span>
        <span className="ink-line font-serif text-[1.45rem] font-medium"><Found text={person.name} word={word} /></span>
        <span className="ml-2 text-label text-soft-foreground">{person.role}</span>
        <span className="mt-2 block text-body leading-relaxed text-soft-foreground">{practices.map(({ title }) => title).join(', ')}</span>
        {person.days.length ? <span className="mt-1 block text-label text-muted-foreground">상담 · {person.days.join(' · ')}</span> : null}
      </span>
      <ArrowRightIcon className="ml-auto size-4 shrink-0 text-primary" />
    </Link>
  )
}
