import { container } from './styles'
import { cn } from '@/lib/utils'

/** 안쪽 화면의 제목. 덧붙이는 말은 꼭 필요할 때 한 줄만 쓴다. */
export function PageTitle({ title, children, className }: { title: string; children?: React.ReactNode; className?: string }) {
  return (
    <header className={cn(container, 'pt-9 pb-7 sm:pt-16 sm:pb-10', className)}>
      <h1 className="font-serif text-[2.25rem] leading-tight font-medium tracking-[-0.035em] text-balance sm:text-[3.5rem]">{title}</h1>
      {children}
    </header>
  )
}
