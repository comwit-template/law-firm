'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { useInquiry, PageTitle, bigButton, container, sectionTitle } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

const rowTitle = 'font-serif text-[1.375rem] leading-snug font-medium tracking-[-0.025em]'

/** 비용이 무엇이고 어떻게 정하는지. 금액을 적지 않은 칸은 계약서에 적는다고 알린다. */
export default function Fees() {
  const { consultUrl, lawyer, practice } = useInquiry()
  const firm = useFirm((state) => ({ info: state.info.suspend() }))
  if (!firm.info.data) return null
  const { fees, contact } = firm.info.data
  return (
    <>
      <PageTitle title="수임 안내">
        {practice ? (
          <Link href={consultUrl} className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
            {practice.title}{lawyer ? ' · ' + lawyer.name + ' 변호사' : ''} 상담 신청
          </Link>
        ) : null}
        {fees.lead ? <p className="mt-5 max-w-[42rem] text-body leading-[1.8] text-pretty text-soft-foreground">{fees.lead}</p> : null}
      </PageTitle>

      {fees.items.length ? (
        <section className={container} aria-label="비용의 종류">
          <dl className="border-t border-foreground">
            {fees.items.map((item, index) => (
              <div key={index} className="grid gap-x-10 gap-y-2 border-b border-border py-6 md:grid-cols-[10rem_minmax(0,1fr)] md:py-8 lg:grid-cols-[14rem_minmax(0,1fr)_minmax(0,19rem)]">
                <dt className="font-serif text-[1.5rem] leading-snug font-medium tracking-[-0.03em] text-primary md:text-[1.625rem]">{item.name}</dt>
                <dd className="text-body leading-[1.75] text-pretty text-soft-foreground">{item.text}</dd>
                <dd className="text-body leading-[1.75] font-semibold text-pretty md:col-start-2 lg:col-start-auto lg:text-right">{item.amount || '위임계약서에 명시합니다.'}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {fees.rules.length ? (
        <section className={cn(container, 'pt-16 sm:pt-28')}>
          <h2 className={sectionTitle}>수임료 산정 절차</h2>
          <ol className="mt-6 grid gap-x-14 border-t border-foreground sm:mt-8 lg:grid-cols-3">
            {fees.rules.map((rule, index) => (
              <li key={index} className="border-b border-border py-6">
                <span className="font-serif text-[1.625rem] leading-none font-medium text-primary" aria-hidden="true">{index + 1}</span>
                <h3 className={cn('mt-4', rowTitle)}>{rule.title}</h3>
                <p className="mt-2.5 text-body leading-[1.75] text-pretty text-soft-foreground">{rule.text}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {fees.questions.length ? (
        <section className={cn(container, 'grid gap-x-14 gap-y-6 pt-16 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]')}>
          <h2 className={sectionTitle}>자주 묻는 질문</h2>
          <dl className="border-t border-foreground">
            {fees.questions.map((item, index) => (
              <div key={index} className="border-b border-border py-6">
                <dt className={rowTitle}>{item.question}</dt>
                <dd className="mt-2.5 max-w-[44rem] text-body leading-[1.75] text-pretty text-soft-foreground">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section className={cn(container, 'flex flex-wrap items-center gap-x-8 gap-y-5 pt-12 pb-20 sm:pt-16 sm:pb-32')}>
        <Button asChild className={bigButton}><Link href={consultUrl}>상담 신청</Link></Button>
        <p className="text-body text-soft-foreground">
          비용 문의 <a href={`tel:${contact.phone}`} className="font-semibold whitespace-nowrap text-foreground underline-offset-4 hover:underline">{contact.phone}</a>
        </p>
      </section>
    </>
  )
}
