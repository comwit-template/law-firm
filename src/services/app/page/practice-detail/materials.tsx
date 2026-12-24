'use client'

import { useState } from 'react'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { cn } from '@/lib/utils'
import { sectionTitle } from '@/services/app/_components'

/** 챙긴 것을 지워 가며 볼 수 있는 준비물 종이. 표시는 이 화면에서만 남는다. */
export function Materials({ items }: { items: string[] }) {
  const [packed, setPacked] = useState<string[]>([])
  return (
    <div className="self-start bg-card px-6 py-8 shadow-card sm:px-9 sm:py-10">
      <h2 className={sectionTitle}>준비할 자료</h2>
      <ul className="mt-5 divide-y divide-border">
        {items.map((item) => {
          const done = packed.includes(item)
          return (
            <li key={item}>
              <Label className="flex min-h-14 cursor-pointer items-center gap-3.5 py-3 text-body font-normal">
                <Checkbox checked={done} onCheckedChange={(on) => setPacked(on ? [...packed, item] : packed.filter((other) => other !== item))} className="size-6" />
                <span className={cn(done && 'text-muted-foreground line-through')}>{item}</span>
              </Label>
            </li>
          )
        })}
      </ul>
      <p className="mt-5 text-label leading-relaxed text-soft-foreground">없는 것은 비워 두고 오셔도 돼요. 찾는 방법을 알려 드릴게요.</p>
    </div>
  )
}
