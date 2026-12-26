'use client'

import { useState } from 'react'
import { firmSchema, type Firm } from '@/lib/firm'
import { Button } from '@/lib/components/ui/button'
import { AdWordsNote, AdminSection, ImageField, RowsEditor, TextInput } from '@/services/admin/_components'

/** 어느 칸이 잘못됐는지 사람이 읽는 자리 이름으로 알려 준다. */
const PLACES: Record<string, string> = {
  name: '사무소 이름', welcome: '첫 화면', visit: '처음 상담', fees: '수임 안내', about: '사무소', location: '오시는 길', contact: '연락처', notice: '알릴 말',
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
      <AdminSection title="첫 화면" description="담당 변호사가 있는 분야만 첫 화면에 표시합니다.">
        <TextInput label="사무소 이름" value={firm.name} onChange={(name) => set('name', name)} />
        <TextInput label="대표 문구" multiline value={firm.welcome.question} onChange={(question) => set('welcome', { question })} />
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

      <AdminSection title="수임 안내" description="금액을 비우면 ‘위임계약서에 명시합니다.’라고 표시합니다. 무료, 할인, 환불을 내세우는 말은 광고 규정에 걸릴 수 있어요.">
        <TextInput label="첫 문장" multiline value={firm.fees.lead} onChange={(lead) => set('fees', { lead })} />
        <RowsEditor label="비용의 종류" noun="비용" rows={firm.fees.items} blank={() => ({ name: '', text: '', amount: '' })} onChange={(items) => set('fees', { items })}>
          {(item, change) => (
            <>
              <TextInput label="이름" value={item.name} onChange={(name) => change({ name })} />
              <TextInput label="설명" multiline value={item.text} onChange={(text) => change({ text })} />
              <TextInput label="금액" value={item.amount} placeholder="비워 두어도 돼요" onChange={(amount) => change({ amount })} />
            </>
          )}
        </RowsEditor>
        <p className="text-label leading-relaxed text-soft-foreground">형사 사건의 성과보수 약정은 대법원 전원합의체 판결(2015다200111)로 효력이 없어요. 형사 사건에 성과보수를 받는다고 적지 마세요.</p>
        <RowsEditor label="비용을 정하는 순서" noun="순서" rows={firm.fees.rules} blank={() => ({ title: '', text: '' })} onChange={(rules) => set('fees', { rules })}>
          {(rule, change) => (
            <>
              <TextInput label="제목" value={rule.title} onChange={(title) => change({ title })} />
              <TextInput label="내용" multiline value={rule.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
        <RowsEditor label="자주 묻는 것" noun="질문" rows={firm.fees.questions} blank={() => ({ question: '', answer: '' })} onChange={(questions) => set('fees', { questions })}>
          {(item, change) => (
            <>
              <TextInput label="질문" value={item.question} onChange={(question) => change({ question })} />
              <TextInput label="답" multiline value={item.answer} onChange={(answer) => change({ answer })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="사무소" description="사무소 화면에 나와요. 첫 사진은 크게, 나머지는 나란히 보여요. 홈에는 첫 번째와 세 번째 사진이 나와요.">
        <TextInput label="첫 문장" multiline value={firm.about.lead} onChange={(lead) => set('about', { lead })} />
        <RowsEditor label="일하는 방식" noun="방식" rows={firm.about.ways} blank={() => ({ title: '', text: '' })} onChange={(ways) => set('about', { ways })}>
          {(way, change) => (
            <>
              <TextInput label="제목" value={way.title} onChange={(title) => change({ title })} />
              <TextInput label="내용" multiline value={way.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
        <RowsEditor label="사진 (3장까지)" noun="사진" rows={firm.about.photos} blank={() => ({ image: { url: '', width: 1, height: 1 }, alt: '' })} onChange={(photos) => set('about', { photos })}>
          {(photo, change) => (
            <>
              <ImageField label="사진 (가로)" image={photo.image.url ? photo.image : null} onChange={(image) => image && change({ image })} />
              <TextInput label="사진 설명" value={photo.alt} helperText="화면을 읽어 주는 기기가 이 글을 읽어요." onChange={(alt) => change({ alt })} />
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
          <TextInput label="광고책임변호사" helperText="광고마다 이름을 적어야 해요. 모든 화면 맨 아래에 보여요." value={firm.contact.adLawyer} onChange={(adLawyer) => set('contact', { adLawyer })} />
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
