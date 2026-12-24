import { connection } from 'next/server'
import { user } from '@/services/app/api/user'
import { AppLayoutClient } from './client'

/** 방문자 로그인은 아직 없다. 붙이게 되면 getMe 를 실제 세션으로 바꾼다. */
export async function AppLayout({ children }: { children: React.ReactNode }) {
  // 요청마다 서버에서 그려 검색 엔진과 첫 화면에 본문이 바로 담기게 한다.
  // 빌드 때 미리 그리면 `.suspend()` 로 읽는 내용이 빠진 채 저장된다. 견본도 마찬가지다.
  await connection()
  const initialUser = await user.getMe()
  return <AppLayoutClient initialUser={initialUser}>{children}</AppLayoutClient>
}
