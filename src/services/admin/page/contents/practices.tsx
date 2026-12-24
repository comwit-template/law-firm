'use client'

import { practiceSchema, type PracticeInput } from '@/lib/firm'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { ImageField, LinesEditor, RowsEditor, TextInput } from '@/services/admin/_components'
import { ContentPage, type FormProps } from './content-page'

const Problem = ({ children }: { children?: string }) => (children ? <p role="alert" className="text-caption text-destructive-strong">{children}</p> : null)

function PracticeForm({ value, set, errors }: FormProps<'practice'>) {
  return (
    <>
      <TextInput label="분야 이름" required error={errors.title} value={value.title} onChange={(title) => set({ title })} />
      <TextInput label="한 줄 소개" required error={errors.summary} value={value.summary} onChange={(summary) => set({ summary })} />
      <ImageField label="사진" image={value.image.url ? value.image : null} onChange={(image) => image && set({ image })} error={errors.image && '사진을 골라 주세요.'} />
      <RowsEditor label="상황" noun="상황" rows={value.situations} blank={() => ({ text: '', answer: '' })} onChange={(situations) => set({ situations })}>
        {(row, change) => (
          <>
            <TextInput label="방문자가 하는 말" value={row.text} onChange={(text) => change({ text })} />
            <TextInput label="맡을 변호사의 첫마디" multiline value={row.answer} onChange={(answer) => change({ answer })} />
          </>
        )}
      </RowsEditor>
      <Problem>{errors.situations}</Problem>
      <Label className="flex min-h-11 items-center gap-3 text-label font-medium">
        <Checkbox checked={value.onHome} onCheckedChange={(onHome) => set({ onHome })} />
        첫 번째 상황을 첫 화면에 보이기
      </Label>
      <LinesEditor label="다루는 일" noun="일" lines={value.works} onChange={(works) => set({ works })} />
      <Problem>{errors.works}</Problem>
      <RowsEditor label="진행 순서" noun="단계" rows={value.steps} blank={() => ({ title: '', text: '' })} onChange={(steps) => set({ steps })}>
        {(row, change) => (
          <>
            <TextInput label="단계" value={row.title} onChange={(title) => change({ title })} />
            <TextInput label="설명" multiline value={row.text} onChange={(text) => change({ text })} />
          </>
        )}
      </RowsEditor>
      <Problem>{errors.steps}</Problem>
      <LinesEditor label="준비할 자료" noun="자료" lines={value.materials} onChange={(materials) => set({ materials })} />
      <Problem>{errors.materials}</Problem>
    </>
  )
}

const blank = (): PracticeInput => ({
  title: '', summary: '', image: { url: '', width: 1, height: 1 }, situations: [{ text: '', answer: '' }], onHome: false, works: [], steps: [], materials: [],
})

export default function AdminPractices() {
  return (
    <ContentPage
      kind="practice"
      ordered="practice"
      title="업무분야"
      noun="업무분야"
      schema={practiceSchema}
      blank={blank}
      row={(item) => ({ title: item.title, image: item.image, meta: `상황 ${item.situations.length}개${item.onHome ? ' · 첫 화면에 보임' : ''}` })}
      Form={PracticeForm}
    />
  )
}
