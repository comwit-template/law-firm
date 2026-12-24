'use client'

import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'

type Props = { label: string; value: string; onChange(value: string): void; multiline?: boolean; placeholder?: string; helperText?: string; required?: boolean; error?: string }

export function TextInput({ label, value, onChange, multiline, placeholder, ...field }: Props) {
  return (
    <TextField label={label} {...field}>
      {multiline ? (
        <Textarea value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="min-h-24 bg-card" />
      ) : (
        <Input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="h-11 bg-card" />
      )}
    </TextField>
  )
}
