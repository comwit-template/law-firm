import { connection } from 'next/server'
import { sampleSite } from '@/lib/site-mode'
import { user } from '@/services/app/api/user'
import { AppLayoutClient } from './client'

/** 방문자 로그인은 아직 없다. 붙이게 되면 getMe 를 실제 세션으로 바꾼다. */
export async function AppLayout({ children }: { children: React.ReactNode }) {
  // 실제 사이트는 요청마다 DB 의 최신 내용을 서버에서 그린다. 견본은 내용이 바뀌지 않아 빌드 때 그려 둔다.
  if (!sampleSite) await connection()
  const initialUser = await user.getMe()
  return <AppLayoutClient initialUser={initialUser}>{children}</AppLayoutClient>
}
