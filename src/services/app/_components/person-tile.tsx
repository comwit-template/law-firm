import Link from 'next/link'
import type { Person, Practice } from '@/lib/firm'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Found } from './found'
import { Photo } from './photo'

/** 얼굴, 이름, 맡는 분야. 모든 얼굴을 같은 높이에 맞춘다. */
export function PersonTile({ person, practices, sizes, word = '', className }: { person: Person; practices: Practice[]; sizes: string; word?: string; className?: string }) {
  return (
    <Link href={`/people/${person.id}`} className={cn('group block', focusRing, className)}>
      <span className="block overflow-hidden">
        <Photo image={person.portrait} alt="" sizes={sizes} className="aspect-[4/5] w-full object-[50%_22%] transition-transform duration-slower ease-out group-hover:scale-[1.025]" />
      </span>
      <span className="mt-4 block font-serif text-title-lg font-medium">
        <Found text={person.name} word={word} />
        <span className="ml-2 font-sans text-label font-normal text-muted-foreground">{person.role}</span>
      </span>
      <span className="mt-1 block text-label leading-relaxed text-soft-foreground">
        {practices.map(({ title }) => title).join(', ')}
      </span>
    </Link>
  )
}
