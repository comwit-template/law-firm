export function consultHref(pathname: string) {
  const practiceId = /^\/practice\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1]
  return practiceId ? `/consult?practice=${practiceId}` : '/consult'
}

export const menu = [
  { href: '/practice', label: '업무분야' },
  { href: '/people', label: '구성원' },
  { href: '/fees', label: '수임 안내' },
  { href: '/columns', label: '칼럼·소식' },
  { href: '/about', label: '사무소' },
  { href: '/location', label: '오시는 길' },
] as const
