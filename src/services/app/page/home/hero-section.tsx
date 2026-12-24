'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { homeSituations, type Directory, type Firm } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo, textLink } from '@/services/app/_components'

type Situation = ReturnType<typeof homeSituations>[number]

/** 방문자가 하는 말을 고르면 맞은편에 앉은 변호사와 첫마디가 바뀐다. */
export function HeroSection({ firm, directory }: { firm: Firm; directory: Directory }) {
  const situations = homeSituations(directory)
  const [chosen, setChosen] = useState(0)
  const now = situations[chosen]

  return (
    <section className="mx-auto grid max-w-[1680px] lg:min-h-[min(calc(100dvh-5rem),54rem)] lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)]">
      <div className="relative order-first aspect-[3/2] overflow-hidden bg-secondary sm:aspect-[2/1] lg:order-last lg:aspect-auto">
        {situations.length ? (
          situations.map(({ person, practice }, index) => (
            <Photo
              key={practice.id}
              image={person.scene}
              alt={index === chosen ? `${person.name} ${person.role}` : ''}
              sizes="(min-width: 1024px) 50vw, 100vw"
              eager={index === 0}
              className={cn('absolute inset-0 size-full object-[50%_17%] transition-opacity duration-slower lg:object-[50%_30%]', index === chosen ? 'opacity-100' : 'opacity-0')}
            />
          ))
        ) : (
          <Photo image={firm.welcome.image} alt="" sizes="(min-width: 1024px) 50vw, 100vw" eager className="absolute inset-0 size-full" />
        )}
        {now ? <Answer situation={now} className="absolute bottom-0 left-0 hidden w-[min(27rem,86%)] bg-card p-8 pt-7 lg:block" /> : null}
      </div>

      <div className="flex flex-col justify-center px-5 pt-8 pb-12 sm:px-10 lg:py-12 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] min-[1680px]:lg:pl-10">
        <h1 className="font-serif text-[2.375rem] leading-[1.2] font-medium tracking-[-0.045em] text-balance sm:text-[3.5rem] xl:text-[4.25rem]">{firm.welcome.question}</h1>
        <ul className="mt-6 border-t border-border lg:mt-9">
          {situations.map((situation, index) => {
            const on = index === chosen
            return (
              <li key={situation.practice.id} className="border-b border-border">
                <Button
                  variant="plain"
                  size="none"
                  aria-pressed={on}
                  onClick={() => setChosen(index)}
                  className={cn('flex min-h-[3.375rem] w-full justify-start py-2 text-left text-title-md whitespace-normal active:scale-100 lg:min-h-[3.25rem] lg:text-title-lg', on ? 'font-semibold text-primary' : 'font-normal text-soft-foreground hover:text-foreground')}
                >
                  <span className="ink-line">{situation.text}</span>
                </Button>
                {on ? <Answer situation={situation} className="pt-1 pb-6 lg:hidden" /> : null}
              </li>
            )
          })}
        </ul>
        <Link href="/practice" className={cn(textLink, 'mt-4 self-start')}>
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
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Link href={`/people/${person.id}`} className={cn('text-body font-semibold underline-offset-4 hover:underline', focusRing)}>
          {person.name} {person.role}
        </Link>
        <Button asChild className="h-12 px-5 text-body">
          <Link href={`/practice/${practice.id}`}>
            {practice.title} <ArrowRightIcon className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
