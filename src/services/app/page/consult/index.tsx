'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CONTACT_METHODS, CONTACT_TIMES, consultSchema, peopleFor, inquiryContext, type ConsultInput } from '@/lib/firm'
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
const blank = (practiceId: string, lawyerId = ''): Draft => ({ practiceId, lawyerId, story: '', name: '', method: '전화', contact: '', times: [], privacyConsent: false })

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
  const [draft, setDraft] = useState(() => {
    const { practice, lawyer } = inquiryContext(firm.directory.data, '/consult', params)
    return blank(practice?.id ?? '', lawyer?.id)
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (change: Partial<Draft>) => {
    setDraft((now) => ({ ...now, ...change }))
    setErrors((now) => Object.fromEntries(Object.entries(now).filter(([key]) => !(key in change))))
  }
  const team = peopleFor(people, draft.practiceId)
  const person = team.find(({ id }) => id === draft.lawyerId)
  const field = practices.find(({ id }) => id === draft.practiceId)
  const fee = firm.info.data?.fees.items.find(({ name }) => name === '상담료')
  function choosePractice(practiceId: string) {
    set({ practiceId, lawyerId: person?.practiceIds.includes(practiceId) ? person.id : '' })
  }

  if (consult.sent)
    return (
      <Sent
        practice={field} lawyer={person}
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
            입력 내용은 이 브라우저에만 저장하며 사무소에 전송하지 않습니다. 실제 개인정보는 입력하지 마세요.
          </p>
        ) : (
          <p className="mt-4 text-body leading-relaxed text-soft-foreground">변호사가 신청 내용을 검토한 뒤 연락해 상담 일정을 조율합니다.</p>
        )}
      </PageTitle>
      <div className={cn(container, 'grid gap-12 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-24')}>
        <form onSubmit={submit} noValidate className="space-y-10">
          <Pick label="상담 분야">
            {practices.map(({ id, title }) => (
              <Choice key={id} on={draft.practiceId === id} onClick={() => choosePractice(id)}>{title}</Choice>
            ))}
            <Choice on={draft.practiceId === ''} onClick={() => choosePractice('')}>분야 미정</Choice>
          </Pick>

          {team.length ? (
            <div className="space-y-3">
              <Pick label="희망 변호사 (선택)">
                {team.map((item) => (
                  <Choice key={item.id} on={person?.id === item.id} onClick={() => set({ lawyerId: item.id })}>{item.name} 변호사</Choice>
                ))}
                <Choice on={!person} onClick={() => set({ lawyerId: '' })}>지정 안 함</Choice>
              </Pick>
              <p className="text-label leading-relaxed text-soft-foreground" aria-live="polite">
                {person?.days.length ? <span className="block">{person.name} 변호사 상담 요일 · {person.days.join(' · ')}</span> : null}
                담당 가능 여부는 일정 조율 시 안내합니다.
              </p>
            </div>
          ) : null}

          <div>
            <TextField label="상담 내용" required error={errors.story}>
              <Textarea value={draft.story} onChange={(event) => set({ story: event.target.value })} maxLength={500} placeholder="사건 경위와 문의 사항을 간단히 적어 주세요." className="min-h-40 bg-card px-4 py-3.5 text-body leading-relaxed" />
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
                placeholder={draft.method === '이메일' ? 'name@example.com' : undefined}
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
            {!sampleSite ? (
              <p className="mt-2 pl-9 text-label leading-relaxed text-soft-foreground">
                이름, 연락처, 상담 분야와 내용, 희망 변호사와 연락 희망 조건을 상담 연락에만 사용하고 1년 후 삭제합니다. 동의를 거부하시면 온라인 신청이 제한되며 전화로 문의하실 수 있습니다.
              </p>
            ) : null}
            {errors.privacyConsent ? <p role="alert" className="mt-1.5 pl-9 text-label font-medium text-destructive-strong">{errors.privacyConsent}</p> : null}
          </div>

          <div>
            {fee ? <p className="mb-3 text-body leading-relaxed"><strong>{fee.name}</strong> · {fee.amount || fee.text}</p> : null}
            <p className="mb-5 text-body leading-relaxed text-soft-foreground">상담을 신청해도 예약이 확정되거나 사건 위임계약 또는 비밀유지계약이 체결되지는 않습니다.</p>
            {consult.error ? <p role="alert" className="mb-4 text-body font-medium text-destructive-strong">{consult.error}</p> : null}
            <Button type="submit" disabled={consult.sending} className={cn(bigButton, 'w-full sm:w-auto sm:min-w-56')}>
              {consult.sending ? '처리 중…' : sampleSite ? '신청 내용 확인' : '상담 신청서 제출'}
            </Button>
          </div>
        </form>

        <aside className="max-lg:hidden">
          <div className="sticky top-28">
            {person ? (
              <figure className="mb-7 flex items-center gap-5">
                {person.portrait ? <Photo image={person.portrait} alt="" sizes="100px" className="aspect-[4/5] w-24 object-[50%_22%]" /> : null}
                <figcaption>
                  <p className="text-label text-brass">희망 변호사</p>
                  <p className="mt-1 font-serif text-title-lg font-medium">{person.name} {person.role}</p>
                  <p className="mt-2 text-label text-soft-foreground">{person.practiceIds[0] === field?.id ? person.line : field?.title}</p>
                </figcaption>
              </figure>
            ) : null}
            {field?.materials.length ? (
              <div className="border-t border-foreground pt-5">
                <h2 className="font-serif text-title-lg font-medium">{field.title} 준비 자료</h2>
                <ul className="mt-4 divide-y divide-border">
                  {field.materials.map((item) => <li key={item} className="py-3 text-body text-soft-foreground">{item}</li>)}
                </ul>
              </div>
            ) : null}
            {fee ? <p className="mt-5 border-t border-border pt-5 text-body leading-relaxed"><strong>{fee.name}</strong> · {fee.text} {fee.amount}</p> : null}
          </div>
        </aside>
      </div>
    </>
  )
}
