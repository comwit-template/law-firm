'use client'

import { useState } from 'react'
import { firmSchema, type Firm } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { AdWordsNote, AdminSection, ImageField, RowsEditor, TextInput } from '@/services/admin/_components'

/** 어느 칸이 잘못됐는지 사람이 읽는 자리 이름으로 알려 준다. */
const PLACES: Record<string, string> = {
  name: '사무소 이름', welcome: '첫 화면', visit: '처음 상담', location: '오시는 길', contact: '연락처', notice: '알릴 말',
}

type Change<T> = T extends string ? T : Partial<T>

export function FirmForm({ initial, saving, onSave }: { initial: Firm; saving: boolean; onSave(firm: Firm): Promise<void> }) {
  const [firm, setFirm] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const set = <K extends keyof Firm>(key: K, change: Change<Firm[K]>) => {
    setError(null)
    setFirm((now) => ({ ...now, [key]: typeof change === 'string' ? change : { ...(now[key] as object), ...(change as object) } }))
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const parsed = firmSchema.safeParse(firm)
    if (!parsed.success) {
      const [issue] = parsed.error.issues
      return setError(`${PLACES[String(issue.path[0])] ?? ''}: ${issue.message}`)
    }
    setError(null)
    await onSave(parsed.data)
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <AdminSection title="첫 화면" description="상황 문장과 얼굴은 업무분야와 구성원에서 가져와요.">
        <TextInput label="사무소 이름" value={firm.name} onChange={(name) => set('name', name)} />
        <TextInput label="첫 질문" value={firm.welcome.question} onChange={(question) => set('welcome', { question })} />
        <ImageField label="회의실 사진" image={firm.welcome.image} onChange={(image) => image && set('welcome', { image })} />
      </AdminSection>

      <AdminSection title="처음 상담">
        <TextInput label="제목" value={firm.visit.title} onChange={(title) => set('visit', { title })} />
        <ImageField label="사진" image={firm.visit.image} onChange={(image) => image && set('visit', { image })} />
        <RowsEditor label="순서" noun="순서" rows={firm.visit.steps} blank={() => ({ title: '', text: '' })} onChange={(steps) => set('visit', { steps })}>
          {(step, change) => (
            <>
              <TextInput label="제목" value={step.title} onChange={(title) => change({ title })} />
              <TextInput label="내용" multiline value={step.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="오시는 길">
        <TextInput label="주소" value={firm.location.address} onChange={(address) => set('location', { address })} />
        <TextInput label="지도 주소" value={firm.location.mapUrl} placeholder="https://" helperText="지도 앱에서 공유 주소를 붙여 넣으면 ‘지도 앱에서 열기’가 생겨요." onChange={(mapUrl) => set('location', { mapUrl })} />
        <div className="flex flex-wrap gap-8">
          <ImageField label="약도" image={firm.location.map} onChange={(map) => map && set('location', { map })} />
          <ImageField label="건물 사진" image={firm.location.image} onChange={(image) => image && set('location', { image })} />
        </div>
        <RowsEditor label="안내" noun="안내" rows={firm.location.guides} blank={() => ({ title: '', text: '' })} onChange={(guides) => set('location', { guides })}>
          {(guide, change) => (
            <>
              <TextInput label="제목" value={guide.title} onChange={(title) => change({ title })} />
              <TextInput label="내용" multiline value={guide.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="연락처">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="전화" value={firm.contact.phone} onChange={(phone) => set('contact', { phone })} />
          <TextInput label="여는 시간" value={firm.contact.hours} onChange={(hours) => set('contact', { hours })} />
          <TextInput label="이메일" value={firm.contact.email} onChange={(email) => set('contact', { email })} />
          <TextInput label="사업자등록번호" value={firm.contact.registration} onChange={(registration) => set('contact', { registration })} />
          <TextInput label="광고책임변호사" value={firm.contact.adLawyer} onChange={(adLawyer) => set('contact', { adLawyer })} />
        </div>
        <TextInput label="꼭 알릴 말" multiline value={firm.notice} helperText="사칭 주의 같은 안내예요. 팝업 대신 모든 화면 맨 아래에 한 줄로 보여요." onChange={(notice) => set('notice', notice)} />
      </AdminSection>

      <div className="sticky bottom-0 -mx-5 space-y-3 border-t border-border bg-background/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <AdWordsNote value={firm} />
        <div className="flex items-center justify-end gap-4">
          {error ? <p role="alert" className="text-label font-medium text-destructive-strong">{error}</p> : null}
          <Button type="submit" disabled={saving} className="h-12 px-8">{saving ? '저장하는 중…' : '저장'}</Button>
        </div>
      </div>
    </form>
  )
}
