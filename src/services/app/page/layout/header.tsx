'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PhoneIcon, SearchIcon } from '@comwit/ui/icons'
import type { Firm } from '@/lib/firm'
import { BrandMark } from '@/lib/components/brand-mark'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { useInquiry, container } from '@/services/app/_components'
import { menu } from './menu'

export function Header({ firm }: { firm: Firm }) {
  const { consultUrl, feesUrl } = useInquiry()
  const pathname = usePathname()
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-sticky border-b border-border bg-background">
      <div className={cn(container, 'flex min-h-16 items-center gap-1 sm:min-h-20')}>
        <Link href="/" className={cn('mr-auto flex min-h-11 shrink-0 max-w-[75%] items-center gap-2.5 text-primary', focusRing)}>
          <BrandMark size={30} />
          <span className="font-serif text-[1.25rem] leading-none font-semibold tracking-[-0.03em] text-foreground sm:text-[1.375rem]">{firm.name}</span>
        </Link>

        <nav aria-label="주요 메뉴" className="hidden xl:block">
          <ul className="flex items-center xl:gap-1">
            {menu.map((item) => (
              <li key={item.href}>
                <Link href={item.href === '/fees' ? feesUrl : item.href} aria-current={isCurrent(item.href) ? 'page' : undefined} className={cn('flex h-11 items-center px-2.5 text-body font-medium whitespace-nowrap xl:px-3.5', focusRing)}>
                  <span className="ink-line">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild variant="ghost" size="icon" className="hidden size-11 xl:ml-1 xl:inline-flex">
          <Link href="/search" aria-label="전체 검색">
            <SearchIcon className="size-5" />
          </Link>
        </Button>
        <Button asChild variant="ghost" size="icon" className="-mr-2 size-11 xl:hidden">
          <a href={`tel:${firm.contact.phone}`} aria-label={`전화하기 ${firm.contact.phone}`}>
            <PhoneIcon className="size-5" />
          </a>
        </Button>
        <Button asChild className="ml-3 hidden h-11 px-5 text-body xl:inline-flex">
          <Link href={consultUrl}>상담 신청</Link>
        </Button>
      </div>
    </header>
  )
}
