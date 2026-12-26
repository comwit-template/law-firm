import Link from 'next/link'
import type { Firm } from '@/lib/firm'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, textLink } from '@/services/app/_components'
import { usePathname } from 'next/navigation'
import { menu, consultHref } from './menu'

/** 광고책임변호사의 이름은 모든 화면에 나와야 하므로 여기에 둔다(변호사 광고에 관한 규정 제3조 제2항). */
export function Footer({ firm }: { firm: Firm }) {
  const pathname = usePathname()
  const { contact, location } = firm
  return (
    <footer className="mt-auto bg-secondary">
      <div className={cn(container, 'py-12 sm:py-16')}>
        <div className="grid gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-serif text-title-lg font-semibold tracking-[-0.02em]">{firm.name}</p>
            <address className="mt-4 space-y-1 text-body text-soft-foreground not-italic">
              <p>{location.address}</p>
              <p>
                <a href={`tel:${contact.phone}`} className="font-semibold text-foreground underline-offset-4 hover:underline">{contact.phone}</a>
                {contact.hours ? <span className="block sm:ml-3 sm:inline">{contact.hours}</span> : null}
              </p>
              {contact.email ? <p>{contact.email}</p> : null}
            </address>
          </div>
          <nav aria-label="아래 메뉴" className="flex flex-wrap content-start gap-x-7">
            {[...menu, { href: consultHref(pathname), label: '상담 신청' }].map((item) => (
              <Link key={item.href} href={item.href} className={textLink}>{item.label}</Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 space-y-2 border-t border-border-strong/50 pt-6 text-label leading-relaxed text-muted-foreground">
          {firm.notice ? <p className="text-soft-foreground">{firm.notice}</p> : null}
          <p>
            {[contact.registration && `사업자등록번호 ${contact.registration}`, contact.adLawyer && `광고책임변호사 ${contact.adLawyer}`].filter(Boolean).join(' · ')}
          </p>
          {sampleSite ? <p>사무소와 구성원, 연락처, 글은 모두 견본이며 사진은 AI로 만들었습니다.</p> : null}
        </div>
      </div>
    </footer>
  )
}
