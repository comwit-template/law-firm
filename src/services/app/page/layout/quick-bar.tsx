'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileTextIcon, FolderIcon, PencilIcon, SearchIcon, UsersIcon } from '@comwit/ui/icons'
import { cn } from '@/lib/utils'
import { useInquiry } from '@/services/app/_components'

const items = [
  { href: '/practice', label: '업무분야', icon: FolderIcon },
  { href: '/people', label: '구성원', icon: UsersIcon },
  { href: '/consult', label: '상담 신청', icon: PencilIcon },
  { href: '/columns', label: '칼럼', icon: FileTextIcon },
  { href: '/search', label: '검색', icon: SearchIcon },
]

/** 휴대폰과 세로 태블릿에서 늘 아래에 있는 다섯 가지. 글을 쓰는 화면에서는 키보드와 겹치지 않게 숨긴다. */
export function QuickBar() {
  const { consultUrl } = useInquiry()
  const pathname = usePathname()
  if (pathname === '/consult') return null
  return (
    <>
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-secondary xl:hidden" />
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-sticky border-t border-border bg-card pb-[env(safe-area-inset-bottom)] xl:hidden">
        <ul className="grid grid-cols-5">
          {items.map(({ href, label, icon: Icon }) => {
            const current = pathname === href || pathname.startsWith(`${href}/`)
            return (
              <li key={href}>
                <Link
                  href={href === '/consult' ? consultUrl : href}
                  aria-current={current ? 'page' : undefined}
                  className={cn('flex h-16 flex-col items-center justify-center gap-1 text-caption font-semibold', current ? 'text-primary' : 'text-muted-foreground', href === '/consult' && 'bg-primary text-primary-foreground')}
                >
                  <Icon className="size-[1.375rem]" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
