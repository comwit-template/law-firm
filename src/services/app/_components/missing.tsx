import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { bigButton, container, sectionTitle } from './styles'
import { cn } from '@/lib/utils'

/** 지워졌거나 주소가 틀린 상세 화면 */
export function Missing({ href, label }: { href: string; label: string }) {
  return (
    <section className={cn(container, 'py-28')}>
      <h1 className={sectionTitle}>찾는 내용이 없어요</h1>
      <Button asChild className={cn(bigButton, 'mt-8')}>
        <Link href={href}>{label}</Link>
      </Button>
    </section>
  )
}
