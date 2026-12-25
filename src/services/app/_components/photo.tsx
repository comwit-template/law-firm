import type { CSSProperties } from 'react'
import type { Person } from '@/lib/firm'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'

/** 앉은 사진을 자를 자리. 사람마다 적어 둔 높이를 `.scene` 이 읽어 눈높이를 맞춘다. */
export const sceneAt = (person: Person) => ({ '--scene-y': `${person.sceneY}%` }) as CSSProperties

/** 목록에서는 작은 파일을, 큰 자리에서는 본 파일을 브라우저가 고른다. */
export function Photo({
  image,
  alt,
  sizes,
  className,
  eager,
  style,
}: {
  image: ImageAsset
  /** 꾸밈 사진이면 빈 글자 */
  alt: string
  sizes: string
  className?: string
  eager?: boolean
  style?: CSSProperties
}) {
  const thumbWidth = Math.round((480 * image.width) / Math.max(image.width, image.height))
  return (
    <img
      src={image.url}
      srcSet={image.thumb ? `${image.thumb} ${thumbWidth}w, ${image.url} ${image.width}w` : undefined}
      sizes={image.thumb ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      style={style}
      className={cn('block bg-secondary object-cover', className)}
    />
  )
}
