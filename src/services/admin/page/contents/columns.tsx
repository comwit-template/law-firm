'use client'

import { COLUMN_CATEGORIES, COLUMN_NOTE, columnSchema, type ColumnInput } from '@/lib/firm'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { Label } from '@/lib/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/lib/components/ui/select'
import { TextField } from '@/lib/components/ui/text-field'
import { ToolbarEditor } from '@/lib/components/ui/toolbar-editor'
import { ImageField, PickChips, TextInput } from '@/services/admin/_components'
import { useAdminContent } from '@/services/admin/state/content'
import { ContentPage, type FormProps } from './content-page'
import { today } from './today'

const every = { search: '', page: 1 }
const NONE = 'none'

function Pick({ label, value, options, onChange }: { label: string; value: string | null; options: { id: string; name: string }[]; onChange(value: string | null): void }) {
  return (
    <TextField label={label}>
      <Select value={value ?? NONE} onValueChange={(next) => onChange(next === NONE ? null : next)}>
        <SelectTrigger aria-label={label} className="h-11 w-full bg-card">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={NONE}>없음</SelectItem>
          {options.map(({ id, name }) => <SelectItem key={id} value={id}>{name}</SelectItem>)}
        </SelectContent>
      </Select>
    </TextField>
  )
}

function ColumnForm({ value, set, errors }: FormProps<'column'>) {
  const content = useAdminContent((state) => ({ practices: state.practice.load(every), people: state.person.load(every) }))
  return (
    <>
      <TextInput label="제목" required error={errors.title} value={value.title} onChange={(title) => set({ title })} />
      <PickChips label="종류" options={COLUMN_CATEGORIES} value={value.category} onChange={(category) => set({ category })} />
      <TextInput label="짧은 소개" required multiline error={errors.summary} value={value.summary} onChange={(summary) => set({ summary })} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Pick label="업무분야" value={value.practiceId} options={content.practices.data.items.map(({ id, title }) => ({ id, name: title }))} onChange={(practiceId) => set({ practiceId })} />
        <Pick label="쓴 사람" value={value.authorId} options={content.people.data.items.map(({ id, name, role }) => ({ id, name: `${name} ${role}` }))} onChange={(authorId) => set({ authorId })} />
      </div>
      <TextField label="날짜" required error={errors.postedOn}>
        <Input type="date" value={value.postedOn} onChange={(event) => set({ postedOn: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <div className="space-y-2">
        <p id="column-body" className="text-label font-semibold">내용</p>
        <ToolbarEditor defaultValue={value.body} onChange={(body) => set({ body })} toolbar={['bold', 'heading2', 'bulletList', 'orderedList', 'link']} aria-labelledby="column-body" className="bg-card" />
        {errors.body ? <p role="alert" className="text-caption text-destructive-strong">{errors.body}</p> : null}
      </div>
      <TextField label="다시 읽고 고친 날" error={errors.reviewedOn} helperText="법이 바뀌어 글을 고쳤을 때 적어요. 글 끝에 보여요.">
        <Input type="date" value={value.reviewedOn ?? ''} onChange={(event) => set({ reviewedOn: event.target.value || null })} className="h-11 bg-card" />
      </TextField>
      <TextInput label="글 끝의 안내" error={errors.note} value={value.note} placeholder={value.category === '법률 칼럼' ? COLUMN_NOTE : ''} helperText="비워 두면 법률 칼럼에는 기본 안내가 붙어요." onChange={(note) => set({ note })} />
      <ImageField label="사진" image={value.image} onChange={(image) => set({ image })} removable />
      <Label className="flex min-h-11 items-center gap-3 text-label font-medium">
        <Checkbox checked={value.pinned} onCheckedChange={(pinned) => set({ pinned })} />
        목록 맨 위에 두기
      </Label>
    </>
  )
}

const blank = (): ColumnInput => ({ title: '', category: COLUMN_CATEGORIES[0], summary: '', body: '', practiceId: null, authorId: null, image: null, postedOn: today(), pinned: false, reviewedOn: null, note: '' })

export default function AdminColumns() {
  return (
    <ContentPage
      kind="column"
      title="칼럼·소식"
      noun="글"
      schema={columnSchema}
      blank={blank}
      row={(item) => ({ title: item.title, image: item.image, date: item.dateLabel, meta: `${item.category}${item.pinned ? ' · 맨 위에 둠' : ''}` })}
      Form={ColumnForm}
    />
  )
}
