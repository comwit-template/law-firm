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
        onAgain={() => {
          consult.actions.reset()
          setDraft(blank(''))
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
      <PageTitle title="상담 신청" />
      <div className={cn(container, 'grid gap-12 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-24')}>
        <form onSubmit={submit} noValidate className="space-y-10">
          <Pick label="어떤 일인가요?">
            {practices.map(({ id, title }) => (
              <Choice key={id} on={draft.practiceId === id} onClick={() => set({ practiceId: id })}>{title}</Choice>
            ))}
            <Choice on={draft.practiceId === ''} onClick={() => set({ practiceId: '' })}>잘 모르겠어요</Choice>
          </Pick>

          <div>
            <TextField label="지금 상황" required error={errors.story}>
              <Textarea value={draft.story} onChange={(event) => set({ story: event.target.value })} maxLength={600} placeholder="계약이 두 달 전에 끝났는데 보증금을 받지 못했어요." className="min-h-40 bg-card px-4 py-3.5 text-body leading-relaxed" />
            </TextField>
            <p className="mt-3 border-l-2 border-primary pl-3.5 text-label leading-relaxed text-soft-foreground">
              상대방 이름, 주민등록번호, 계좌번호는 적지 마세요. 자세한 이야기는 만나서 들을게요.
            </p>
          </div>

          <TextField label="이름" required error={errors.name}>
            <Input value={draft.name} onChange={(event) => set({ name: event.target.value })} autoComplete="name" className="h-[3.375rem] max-w-sm bg-card px-4 text-body" />
          </TextField>

          <div className="space-y-4">
            <Pick label="어떻게 연락드릴까요?">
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
                placeholder={draft.method === '이메일' ? 'name@example.com' : '010-0000-0000'}
                className="h-[3.375rem] max-w-sm bg-card px-4 text-body"
              />
            </TextField>
          </div>

          <Pick label="언제 연락드리면 좋을까요?" error={errors.times}>
            {CONTACT_TIMES.map((time) => {
              const on = draft.times.includes(time)
              return <Choice key={time} on={on} onClick={() => set({ times: on ? draft.times.filter((other) => other !== time) : [...draft.times, time] })}>{time}</Choice>
            })}
          </Pick>

          <div className="border-t border-border pt-6">
            <Label className="flex min-h-8 cursor-pointer items-center gap-3 text-body font-semibold">
              <Checkbox checked={draft.privacyConsent} onCheckedChange={(privacyConsent) => set({ privacyConsent })} aria-invalid={errors.privacyConsent ? true : undefined} className="size-6" />
              개인정보 수집·이용에 동의해요 (필수)
            </Label>
            <p className="mt-2 pl-9 text-label leading-relaxed text-soft-foreground">
              이름, 연락처, 적어 주신 상황을 상담 연락에만 쓰고 1년 뒤에 지워요. 동의하지 않으면 신청할 수 없고, 전화로 상담하실 수 있어요.
            </p>
            {errors.privacyConsent ? <p role="alert" className="mt-1.5 pl-9 text-label font-medium text-destructive-strong">{errors.privacyConsent}</p> : null}
          </div>

          <div>
            <p className="mb-5 text-body leading-relaxed text-soft-foreground">신청만으로 사건을 맡기는 계약이나 비밀 유지 계약이 생기지는 않아요.</p>
            {sampleSite ? <p className="mb-5 bg-primary-surface px-5 py-4 text-body text-primary-ink">견본이라 실제로 접수되지 않아요. 적은 내용은 이 브라우저에만 남아요.</p> : null}
            {consult.error ? <p role="alert" className="mb-4 text-body font-medium text-destructive-strong">{consult.error}</p> : null}
            <Button type="submit" disabled={consult.sending} className={cn(bigButton, 'w-full sm:w-auto sm:min-w-56')}>
              {consult.sending ? '보내는 중…' : '신청 보내기'}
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
                <figcaption className="mt-5 text-body leading-relaxed text-soft-foreground">어느 분야인지 몰라도 괜찮아요. 읽어 보고 맞는 변호사가 연락드릴게요.</figcaption>
              </figure>
            ) : null}
          </div>
        </aside>
      </div>
    </>
  )
}
