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

/** 낮은 화면(1136×710, 1280×600)에서는 여섯 줄만 보인다. 나머지는 '다른 상황도 볼게요'에 있다. */
const FEW = 6

/** 방문자가 하는 말을 고르면 맞은편에 앉은 변호사와 첫마디가 바뀐다. 첫마디는 얼굴과 손을 가리지 않게 사진 아래에 놓는다. */
export function HeroSection({ firm, directory }: { firm: Firm; directory: Directory }) {
  const situations = homeSituations(directory)
  const [chosen, setChosen] = useState(0)
  const now = situations[chosen]

  return (
    <section className="grid lg:min-h-[min(calc(100dvh-5rem),54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)]">
      <div className="flex min-w-0 flex-col">
        <div className="relative h-[clamp(12.5rem,36svh,18.75rem)] overflow-hidden bg-secondary sm:h-[24rem] lg:h-auto lg:flex-1">
          {situations.length ? (
            situations.map(({ person, practice }, index) => (
              <Photo
                key={practice.id}
                image={person.scene}
                alt={index === chosen ? `${person.name} ${person.role}` : ''}
                sizes="(min-width: 1024px) 50vw, 100vw"
                eager={index === 0}
                style={sceneAt(person)}
                className={cn('scene absolute inset-0 size-full transition-opacity duration-slow motion-reduce:transition-none', index === chosen ? 'opacity-100' : 'opacity-0')}
              />
            ))
          ) : (
            <Photo image={firm.welcome.image} alt="" sizes="(min-width: 1024px) 50vw, 100vw" eager className="absolute inset-0 size-full" />
          )}
        </div>
        {now ? <Answer situation={now} className="hidden min-h-[8.5rem] py-5 pr-10 pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:block low:lg:min-h-0 low:lg:py-3.5" /> : null}
      </div>

      <div className="flex flex-col justify-center px-5 pt-8 pb-12 sm:px-10 lg:py-10 low:lg:py-5 lg:pr-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pl-16">
        <h1 className="font-serif text-[2.375rem] leading-[1.2] font-medium tracking-[-0.045em] text-balance sm:text-[3.5rem] lg:text-[3rem] xl:text-[3.5rem] low:lg:text-[2.75rem]">{firm.welcome.question}</h1>
        <ul className="mt-6 border-t border-border lg:mt-7 low:lg:mt-4">
          {situations.map((situation, index) => {
            const on = index === chosen
            return (
              <li key={situation.practice.id} className={cn('border-b border-border', index >= FEW && 'low:lg:hidden')}>
                <Button
                  variant="plain"
                  size="none"
                  aria-pressed={on}
                  onClick={() => setChosen(index)}
                  className={cn('flex h-auto min-h-[3.375rem] w-full justify-start py-2 text-left text-[1.1875rem] leading-snug tracking-[-0.025em] whitespace-normal active:scale-100 lg:min-h-[3.625rem] lg:text-[1.5rem] low:lg:min-h-[2.6875rem] low:lg:py-1 low:lg:text-[1.25rem]', on ? 'font-semibold text-primary' : 'font-normal text-soft-foreground hover:text-foreground')}
                >
                  <span className="ink-line">{situation.text}</span>
                </Button>
                {on ? <Answer situation={situation} className="pt-1 pb-6 lg:hidden" /> : null}
              </li>
            )
          })}
        </ul>
        <Link href="/practice" className={cn(textLink, 'mt-4 self-start low:lg:mt-1')}>
          다른 상황도 볼게요 <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  )
}

function Answer({ situation: { answer, person, practice }, className }: { situation: Situation; className?: string }) {
  return (
    <div className={className} aria-live="polite">
      <p className="font-serif text-title-lg leading-[1.6] font-medium tracking-[-0.02em] text-pretty">{answer}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 lg:mt-2.5 low:lg:mt-1.5">
        <Link href={`/people/${person.id}`} className={cn('text-body font-semibold underline-offset-4 hover:underline', focusRing)}>
          {person.name} {person.role}
        </Link>
        <Button asChild className="h-12 px-5 text-body lg:h-11">
          <Link href={`/practice/${practice.id}`}>
            {practice.title} <ArrowRightIcon className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
