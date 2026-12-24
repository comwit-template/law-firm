'use client'

import { useUser, type User } from '@/services/app/state/user'
import { AppContent } from './content'

/** 기본 사용자 정보를 먼저 넣고, 화면 틀은 자식에서 그린다. 방문자 로그인을 붙이기 전에는 늘 null 이다. */
export function AppLayoutClient({ children, initialUser }: {
  children: React.ReactNode
  initialUser: User | null
}) {
  // Do not subscribe to user state in this adapter; children own subscriptions and UI.
  useUser.hydrate({ me: { data: initialUser } })

  return <AppContent>{children}</AppContent>
}
