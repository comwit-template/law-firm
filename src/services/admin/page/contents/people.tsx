'use client'

import { personSchema, type PersonInput } from '@/lib/firm'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Chip } from '@/lib/components/ui/chip'
import { Label } from '@/lib/components/ui/label'
import { ImageField, LinesEditor, TextInput } from '@/services/admin/_components'
import { useAdminContent } from '@/services/admin/state/content'
import { ContentPage, type FormProps } from './content-page'

const every = { search: '', page: 1 }

function PersonForm({ value, set, errors }: FormProps<'person'>) {
  const content = useAdminContent((state) => ({ practices: state.practice.load(every) }))
  const chosen = value.practiceIds
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput label="이름" required error={errors.name} value={value.name} onChange={(name) => set({ name })} />
        <TextInput label="직함" required error={errors.role} value={value.role} onChange={(role) => set({ role })} />
      </div>
      <TextInput label="한마디" required error={errors.line} value={value.line} onChange={(line) => set({ line })} helperText="얼굴 옆에 크게 보여요. 처음 만났을 때 건네는 말이 좋아요." />
      <TextInput label="소개" required multiline error={errors.intro} value={value.intro} onChange={(intro) => set({ intro })} />
      <div role="group" aria-label="맡는 분야" className="space-y-2">
        <p className="text-label font-semibold">맡는 분야</p>
        <div className="flex flex-wrap gap-2">
          {content.practices.data.items.map(({ id, title }) => {
            const at = chosen.indexOf(id)
            return (
              <Chip key={id} variant="outline" selected={at >= 0} aria-pressed={at >= 0} className="h-10 px-4" onClick={() => set({ practiceIds: at >= 0 ? chosen.filter((other) => other !== id) : [...chosen, id] })}>
                {at >= 0 ? `${at + 1}. ` : ''}{title}
              </Chip>
            )
          })}
        </div>
        <p className="text-caption text-muted-foreground">먼저 고른 분야를 주로 맡아요. 첫 화면에서 그 분야의 얼굴로 나와요.</p>
        {errors.practiceIds ? <p role="alert" className="text-caption text-destructive-strong">{errors.practiceIds}</p> : null}
      </div>
      <div className="flex flex-wrap gap-8">
        <ImageField label="얼굴 사진 (세로)" image={value.portrait.url ? value.portrait : null} onChange={(portrait) => portrait && set({ portrait })} error={errors.portrait && '얼굴 사진을 골라 주세요.'} />
        <ImageField label="상담 자리 사진 (세로)" image={value.scene.url ? value.scene : null} onChange={(scene) => scene && set({ scene })} error={errors.scene && '상담 자리 사진을 골라 주세요.'} />
      </div>
      <LinesEditor label="약력" noun="약력" lines={value.career} onChange={(career) => set({ career })} />
      {errors.career ? <p role="alert" className="text-caption text-destructive-strong">{errors.career}</p> : null}
      <div className="space-y-3 border-t border-border pt-5">
        <Label className="flex min-h-11 items-center gap-3 text-label font-medium">
          <Checkbox checked={value.specialtyOn} onCheckedChange={(specialtyOn) => set({ specialtyOn })} />
          ‘전문’ 표시하기
        </Label>
        {value.specialtyOn ? (
          <>
            <p className="text-label leading-relaxed text-soft-foreground">대한변호사협회에 전문분야로 등록한 분만 쓸 수 있어요. 등록증에 적힌 이름을 그대로 넣어 주세요.</p>
            <TextInput label="등록한 전문분야" required error={errors.specialty} value={value.specialty} onChange={(specialty) => set({ specialty })} />
          </>
        ) : null}
      </div>
    </>
  )
}

const empty = { url: '', width: 1, height: 1 }
const blank = (): PersonInput => ({ name: '', role: '변호사', line: '', intro: '', practiceIds: [], career: [], specialtyOn: false, specialty: '', portrait: empty, scene: empty })

export default function AdminPeople() {
  const content = useAdminContent((state) => ({ practices: state.practice.load(every) }))
  const titles = (ids: string[]) => ids.flatMap((id) => content.practices.data.items.find((practice) => practice.id === id)?.title ?? [])
  return (
    <ContentPage
      kind="person"
      ordered="person"
      title="구성원"
      noun="구성원"
      schema={personSchema}
      blank={blank}
      row={(item) => ({ title: `${item.name} ${item.role}`, image: item.portrait, portrait: true, meta: titles(item.practiceIds).join(', ') })}
      Form={PersonForm}
    />
  )
}
