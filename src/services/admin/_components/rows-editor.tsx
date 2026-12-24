'use client'

import { PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { RowButtons, moved } from './upload-fields'

type RowsProps<T> = { label?: string; rows: T[]; onChange(rows: T[]): void; blank(): T; noun: string; children(row: T, set: (change: Partial<T>) => void): React.ReactNode }

/** 단계, 상황, 안내 글처럼 줄을 더하고 빼고 옮기는 목록 */
export function RowsEditor<T>({ label, rows, onChange, blank, noun, children }: RowsProps<T>) {
  return (
    <div role="group" aria-label={label ?? noun}>
      {label ? <p className="text-label font-semibold">{label}</p> : null}
      <ul className="divide-y divide-border">
        {rows.map((row, index) => (
          <li key={index} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start">
            <div className="grid min-w-0 flex-1 gap-3">
              {children(row, (change) => onChange(rows.map((other, i) => (i === index ? { ...other, ...change } : other))))}
            </div>
            <RowButtons index={index} count={rows.length} name={`${index + 1}번째 ${noun}`} onMove={(to) => onChange(moved(rows, index, to))} onRemove={() => onChange(rows.filter((_, i) => i !== index))} />
          </li>
        ))}
      </ul>
      <Button type="button" variant="outline" className="mt-1 h-11 bg-card" onClick={() => onChange([...rows, blank()])}>
        <PlusIcon /> {noun} 더하기
      </Button>
    </div>
  )
}

/** 짧은 글을 한 줄씩 적는 목록 */
export function LinesEditor({ label, lines, noun, onChange }: { label: string; lines: string[]; noun: string; onChange(lines: string[]): void }) {
  return (
    <RowsEditor<{ text: string }> label={label} noun={noun} rows={lines.map((text) => ({ text }))} blank={() => ({ text: '' })} onChange={(rows) => onChange(rows.map(({ text }) => text))}>
      {(row, change) => <Input aria-label={noun} value={row.text} onChange={(event) => change({ text: event.target.value })} className="h-11 bg-card" />}
    </RowsEditor>
  )
}
