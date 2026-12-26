'use client'

import { useFirm } from '@/services/app/state/firm'
import { ColumnSection } from './column-section'
import { FeeSection } from './fee-section'
import { HeroSection } from './hero-section'
import { PeopleSection } from './people-section'
import { PracticeSection } from './practice-section'
import { VisitSection } from './visit-section'
import { WaySection } from './way-section'

export default function Home() {
  const firm = useFirm((state) => ({
    info: state.info.suspend(),
    directory: state.directory.suspend(),
    columns: state.related.suspend({ limit: 20 }),
  }))
  const info = firm.info.data
  if (!info) return null
  const directory = firm.directory.data
  return (
    <>
      <HeroSection firm={info} />
      <PracticeSection directory={directory} columns={firm.columns.data.items} />
      {directory.people.length ? <PeopleSection directory={directory} /> : null}
      <VisitSection visit={info.visit} />
      <FeeSection fees={info.fees} />
      <ColumnSection columns={firm.columns.data.items.slice(0, 5)} people={directory.people} />
      <WaySection firm={info} />
    </>
  )
}
