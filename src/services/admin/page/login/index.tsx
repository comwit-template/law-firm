'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckIcon, CopyIcon } from '@comwit/ui/icons'
import { BrandMark } from '@/lib/components/brand-mark'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { SETUP_PROMPT } from '@/lib/setup-prompt'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { adminCard } from '@/services/admin/_components'
import { useAdminUser } from '@/services/admin/state/user'

/** 관리자 공개 가입은 없다. 견본에서는 관리자를 여는 방법만 알려 준다. */
export default function AdminLogin() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-secondary px-6 py-12">
      <div className={cn(adminCard, 'w-full max-w-md p-8')}>
        <BrandMark size={44} className="mx-auto text-primary" />
        <h1 className="mt-4 text-center text-display-sm">{sampleSite ? '관리자는 연결한 뒤에 열려요' : '관리자 로그인'}</h1>
        {sampleSite ? <SampleNotice /> : <LoginForm />}
      </div>
    </main>
  )
}

function SampleNotice() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="mt-6 space-y-5">
      <p className="text-body leading-relaxed text-pretty text-soft-foreground">
        지금은 견본이라 관리자가 열리지 않아요. 아래 글의 빈칸을 채워 AI 채팅에 보내면 우리 사무소에 맞게 바꾸고 관리자를 열어 줘요. 모르는 칸은 비워 두세요.
      </p>
      <p className="bg-secondary p-5 text-body leading-relaxed whitespace-pre-line">{SETUP_PROMPT}</p>
      <Button
        type="button"
        className="h-12 w-full text-body"
        onClick={() => navigator.clipboard.writeText(SETUP_PROMPT).then(() => setCopied(true), () => setCopied(false))}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied ? '복사했어요' : '글 복사하기'}
      </Button>
      <Button asChild variant="ghost" className="h-11 w-full text-body">
        <Link href="/">사이트로 돌아가기</Link>
      </Button>
    </div>
  )
}

function LoginForm() {
  const user = useAdminUser((state) => ({ busy: state.isLoading, actions: state.actions }))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    try {
      await user.actions.signIn({ email, password })
    } catch {
      setError('이메일이나 비밀번호가 맞지 않아요.')
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <TextField label="이메일" required>
        <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="h-12" />
      </TextField>
      <TextField label="비밀번호" required>
        <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" className="h-12" />
      </TextField>
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <Button type="submit" disabled={user.busy} className="h-12 w-full">{user.busy ? '로그인하는 중…' : '로그인'}</Button>
    </form>
  )
}
