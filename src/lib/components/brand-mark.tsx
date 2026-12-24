/** 접은 편지 한 장. 색은 글자색을 따른다. */
export function BrandMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className={className}>
      <path fill="currentColor" d="M5 7.500L20 3V32.500L5 37Z" />
      <path fill="currentColor" d="M21.800 3.200L35 8.800V37L21.800 32.300Z" opacity=".5" />
      <path stroke="var(--canvas, #fff)" strokeWidth="1.900" d="M8.500 14.300L16.500 12M8.500 20L16.500 17.700M8.500 25.700L13 24.400" fill="none" />
    </svg>
  )
}
