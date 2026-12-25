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
    columns: state.related.suspend({ limit: 5 }),
  }))
  const info = firm.info.data
  if (!info) return null
  const directory = firm.directory.data
  return (
    <>
      <HeroSection firm={info} directory={directory} />
      <PracticeSection practices={directory.practices} />
      <PeopleSection directory={directory} />
      <VisitSection visit={info.visit} />
      <FeeSection fees={info.fees} />
      <ColumnSection columns={firm.columns.data.items} people={directory.people} />
      <WaySection firm={info} />
    </>
  )
}
