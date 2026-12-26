'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CONTACT_METHODS, CONTACT_TIMES, consultSchema, peopleFor, type ConsultInput } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Chip } from '@/lib/components/ui/chip'
import { Input } from '@/lib/components/ui/input'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { fieldErrors } from '@/lib/form-errors'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { PageTitle, Photo, bigButton, container } from '@/services/app/_components'
import { useConsult } from '@/services/app/state/consult'
import { useFirm } from '@/services/app/state/firm'
import { Sent } from './sent'

type Draft = Omit<ConsultInput, 'privacyConsent'> & { privacyConsent: boolean }
const blank = (practiceId: string): Draft => ({ practiceId, story: '', name: '', method: '전화', contact: '', times: [], privacyConsent: false })

function Pick({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="text-label font-semibold">{label}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">{children}</div>
      {error ? <p role="alert" className="mt-2 text-label text-destructive-strong">{error}</p> : null}
    </div>
  )
}
const Choice = ({ on, onClick, children }: { on: boolean; onClick(): void; children: React.ReactNode }) => (
  <Chip variant={on ? 'solid' : 'outline'} tone={on ? 'brand' : 'neutral'} aria-pressed={on} onClick={onClick} className={cn('h-12 px-4 text-body', !on && 'bg-card font-medium')}>
    {children}
  </Chip>
)

export default function Consult() {
  const params = useSearchParams()
  const firm = useFirm((state) => ({ info: state.info.suspend(), directory: state.directory.suspend() }))
  const consult = useConsult((state) => ({ sending: state.sending, error: state.error, sent: state.sent, actions: state.actions }))
  const { practices, people } = firm.directory.data
  const asked = params.get('practice') ?? ''
  const [draft, setDraft] = useState(() => blank(practices.some(({ id }) => id === asked) ? asked : ''))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (change: Partial<Draft>) => {
    setDraft((now) => ({ ...now, ...change }))
    setErrors((now) => Object.fromEntries(Object.entries(now).filter(([key]) => !(key in change))))
  }
  const [person] = peopleFor(people, draft.practiceId)

  if (consult.sent)
    return (
      <Sent
        practiceId={draft.practiceId}
        onAgain={() => {
          consult.actions.reset()
          setDraft(blank(draft.practiceId))
        }}
      />
    )

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const found = fieldErrors(consultSchema, draft)
    setErrors(found ?? {})
    if (!found) return consult.actions.send(draft as ConsultInput)
    // 고칠 칸이 화면 밖에 있을 수 있어 첫 번째 오류로 옮긴다.
    requestAnimationFrame(() => form.querySelector('[role=alert]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  }

  return (
    <>
      <PageTitle title="상담 신청">
        {sampleSite ? (
          <p className="mt-4 max-w-xl border-l-2 border-primary pl-4 text-body leading-relaxed text-primary">
            견본 신청서입니다. 사무소에 전송하지 않으며 이 브라우저에만 저장합니다. 실제 개인정보는 입력하지 마세요.
          </p>
        ) : (
          <p className="mt-4 text-body leading-relaxed text-soft-foreground">신청 내용을 검토한 뒤 연락드립니다. 상담 일정은 연락을 통해 정합니다.</p>
        )}
      </PageTitle>
      <div className={cn(container, 'grid gap-12 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-24')}>
        <form onSubmit={submit} noValidate className="space-y-10">
          <Pick label="상담 분야">
            {practices.map(({ id, title }) => (
              <Choice key={id} on={draft.practiceId === id} onClick={() => set({ practiceId: id })}>{title}</Choice>
            ))}
            <Choice on={draft.practiceId === ''} onClick={() => set({ practiceId: '' })}>잘 모르겠어요</Choice>
          </Pick>

          <div>
            <TextField label="상담 내용" required error={errors.story}>
              <Textarea value={draft.story} onChange={(event) => set({ story: event.target.value })} maxLength={500} placeholder="계약이 두 달 전에 끝났는데 보증금을 받지 못했어요." className="min-h-40 bg-card px-4 py-3.5 text-body leading-relaxed" />
            </TextField>
            <p className="mt-3 border-l-2 border-primary pl-3.5 text-label leading-relaxed text-soft-foreground">
              10~500자로 작성해 주세요. 상대방 이름, 주민등록번호, 계좌번호는 입력하지 마세요.
            </p>
          </div>

          <TextField label="이름" required error={errors.name}>
            <Input value={draft.name} onChange={(event) => set({ name: event.target.value })} autoComplete="name" className="h-[3.375rem] max-w-sm bg-card px-4 text-body" />
          </TextField>

          <div className="space-y-4">
            <Pick label="연락 방법">
              {CONTACT_METHODS.map((method) => (
                <Choice key={method} on={draft.method === method} onClick={() => set({ method, ...((method === '이메일') !== (draft.method === '이메일') && { contact: '' }) })}>{method}</Choice>
              ))}
            </Pick>
            <TextField label={draft.method === '이메일' ? '이메일 주소' : '전화번호'} required error={errors.contact}>
              <Input
                type={draft.method === '이메일' ? 'email' : 'tel'}
                value={draft.contact}
                onChange={(event) => set({ contact: event.target.value })}
                autoComplete={draft.method === '이메일' ? 'email' : 'tel'}
                placeholder={draft.method === '이메일' ? 'name@example.com' : '연락 가능한 전화번호'}
                className="h-[3.375rem] max-w-sm bg-card px-4 text-body"
              />
            </TextField>
          </div>

          <Pick label="연락 희망 시간대 (필수, 복수 선택 가능)" error={errors.times}>
            {CONTACT_TIMES.map((time) => {
              const on = draft.times.includes(time)
              return <Choice key={time} on={on} onClick={() => set({ times: on ? draft.times.filter((other) => other !== time) : [...draft.times, time] })}>{time}</Choice>
            })}
          </Pick>

          <div className="border-t border-border pt-6">
            <Label className="flex min-h-11 cursor-pointer items-center gap-3 text-body font-semibold">
              <Checkbox checked={draft.privacyConsent} onCheckedChange={(privacyConsent) => set({ privacyConsent })} aria-invalid={errors.privacyConsent ? true : undefined} className="size-6" />
              개인정보 수집·이용 동의 (필수)
            </Label>
            <p className="mt-2 pl-9 text-label leading-relaxed text-soft-foreground">
              {sampleSite ? '견본에서는 동의 절차만 확인합니다. 실제 상담 신청이나 예약은 접수하지 않습니다.' : '이름, 연락처, 상담 내용과 연락 희망 조건을 상담 연락에만 사용하고 1년 후 삭제합니다. 동의를 거부하시면 온라인 신청이 제한되며 전화로 문의하실 수 있습니다.'}
            </p>
            {errors.privacyConsent ? <p role="alert" className="mt-1.5 pl-9 text-label font-medium text-destructive-strong">{errors.privacyConsent}</p> : null}
          </div>

          <div>
            <p className="mb-5 text-body leading-relaxed text-soft-foreground">상담을 신청해도 예약이 확정되거나 사건 위임계약 또는 비밀유지계약이 체결되지는 않습니다.</p>
            {sampleSite ? <p className="mb-5 bg-primary-surface px-5 py-4 text-body text-primary-ink">견본 신청서는 사무소에 전송하지 않습니다.</p> : null}
            {consult.error ? <p role="alert" className="mb-4 text-body font-medium text-destructive-strong">{consult.error}</p> : null}
            <Button type="submit" disabled={consult.sending} className={cn(bigButton, 'w-full sm:w-auto sm:min-w-56')}>
              {consult.sending ? '처리 중…' : sampleSite ? '견본 신청 결과 보기' : '상담 신청서 제출'}
            </Button>
          </div>
        </form>

        <aside className="max-lg:hidden">
          <div className="sticky top-28">
            {person ? (
              <figure key={person.id} className="animate-in fade-in duration-slow">
                <Photo image={person.scene} alt="" sizes="480px" className="aspect-[4/5] w-full object-[50%_30%]" />
                <figcaption className="mt-5">
                  <span className="block font-serif text-title-lg leading-[1.6] font-medium tracking-[-0.02em]">{person.line}</span>
                  <span className="mt-2 block text-label text-soft-foreground">{person.name} {person.role}</span>
                </figcaption>
              </figure>
            ) : firm.info.data ? (
              <figure>
                <Photo image={firm.info.data.welcome.image} alt="" sizes="480px" className="aspect-[4/5] w-full object-[62%_50%]" />
                <figcaption className="mt-5 text-body leading-relaxed text-soft-foreground">상담 분야를 정하기 어렵다면 ‘잘 모르겠어요’를 선택해 주세요.</figcaption>
              </figure>
            ) : null}
          </div>
        </aside>
      </div>
    </>
  )
}
