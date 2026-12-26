'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { homeSituations, type Directory, type Firm } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo, sceneAt, textLink } from '@/services/app/_components'

type Situation = ReturnType<typeof homeSituations>[number]

/** 낮은 화면(1136×710, 1280×600)에서는 여섯 줄만 보인다. 나머지는 '전체 업무분야 보기'에 있다. */
const FEW = 6

/** 방문자가 하는 말을 고르면 맞은편에 앉은 변호사와 첫마디가 바뀐다. 선택한 질문 아래에 답변을 표시한다. */
export function HeroSection({ firm, directory }: { firm: Firm; directory: Directory }) {
  const situations = homeSituations(directory)
  const [chosen, setChosen] = useState(0)

  return (
    <section className="grid lg:min-h-[min(calc(100dvh-5rem),54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)]">
      <div className="hidden min-w-0 flex-col lg:flex">
        <div className="relative flex-1 overflow-hidden bg-secondary">
          {situations.length ? (
            situations.map(({ person, practice }, index) => (
              <Photo
                key={practice.id}
                image={person.scene}
                alt={index === chosen ? `${person.name} ${person.role}` : ''}
                sizes="(min-width: 1024px) 50vw, 1px"
                eager={index === 0}
                style={sceneAt(person)}
                className={cn('scene absolute inset-0 size-full transition-opacity duration-slow motion-reduce:transition-none', index === chosen ? 'opacity-100' : 'opacity-0')}
              />
            ))
          ) : (
            <Photo image={firm.welcome.image} alt="" sizes="(min-width: 1024px) 50vw, 1px" eager className="absolute inset-0 size-full" />
          )}
        </div>
      </div>

      <div className="flex flex-col justify-center px-5 pt-8 pb-12 sm:px-10 lg:py-6 low:lg:py-4 lg:pr-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pl-16">
        <h1 className="font-serif text-[2.375rem] leading-[1.2] font-medium tracking-[-0.045em] text-balance sm:text-[3.5rem] lg:text-[3rem] xl:text-[3.5rem] low:lg:text-[2.75rem]">{firm.welcome.question}</h1>
        <ul className="mt-6 border-t border-border lg:mt-5 low:lg:mt-3">
          {situations.map((situation, index) => {
            const on = index === chosen
            return (
              <li key={situation.practice.id} className={cn('border-b border-border', index >= FEW && 'low:lg:hidden')}>
                <Button
                  variant="plain"
                  size="none"
                  aria-expanded={on}
                  onClick={(event) => {
                    const button = event.currentTarget
                    setChosen(index)
                    requestAnimationFrame(() => {
                      const box = button.parentElement?.getBoundingClientRect()
                      if (box && (box.top < 80 || box.bottom > window.innerHeight - 68)) {
                        button.scrollIntoView({ block: 'start' })
                      }
                    })
                  }}
                  className={cn('flex h-auto min-h-[3.375rem] scroll-mt-24 w-full justify-start py-2 text-left text-[1.1875rem] leading-snug tracking-[-0.025em] whitespace-normal active:scale-100 lg:min-h-[3.25rem] lg:text-[1.375rem] low:lg:min-h-11 low:lg:py-1 low:lg:text-[1.25rem]', on ? 'font-semibold text-primary' : 'font-normal text-soft-foreground hover:text-foreground')}
                >
                  <span className="ink-line">{situation.text}</span>
                </Button>
                {on ? <Answer situation={situation} /> : null}
              </li>
            )
          })}
        </ul>
        <Link href="/practice" className={cn(textLink, 'mt-4 self-start low:lg:mt-1')}>
          전체 업무분야 보기 <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  )
}

function Answer({ situation: { answer, person, practice } }: { situation: Situation }) {
  return (
    <div className="pb-5 lg:pb-4 low:lg:pb-2" aria-live="polite">
      <div className="flex items-start gap-4">
        <Photo image={person.portrait} alt="" sizes="76px" className="h-24 w-[4.75rem] shrink-0 rounded-sm object-[50%_22%] lg:hidden" />
        <p className="text-body leading-relaxed text-pretty text-soft-foreground lg:text-[1.125rem] low:lg:text-body">{answer}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 low:lg:mt-1">
        <Link href={`/people/${person.id}`} className={cn('inline-flex min-h-11 items-center text-body font-semibold underline-offset-4 hover:underline', focusRing)}>
          {person.name} {person.role}
        </Link>
        <Button asChild className="h-auto min-h-11 max-w-full px-4 text-body whitespace-normal">
          <Link href={`/practice/${practice.id}`}>
            {practice.title} 안내 <ArrowRightIcon className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
