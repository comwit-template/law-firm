'use client'

import { useFirm } from '@/services/app/state/firm'
import { Footer } from './footer'
import { Header } from './header'
import { QuickBar } from './quick-bar'

export function AppContent({ children }: { children: React.ReactNode }) {
  const firm = useFirm((state) => ({ info: state.info.suspend() }))
  if (!firm.info.data) return null
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-toast bg-primary px-5 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        본문으로 바로 가기
      </a>
      <Header firm={firm.info.data} />
      <main id="main" className="flex-1">{children}</main>
      <Footer firm={firm.info.data} />
      <QuickBar />
    </div>
  )
}
