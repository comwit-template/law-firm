import type { CSSProperties } from 'react'
import type { Person } from '@/lib/firm'
import type { ImageAsset } from '@/lib/image'
import { sampleSite } from '@/lib/site-mode'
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

export const showPortrait = (image: ImageAsset | null) => sampleSite || !!image

/** 견본의 빈 사진도 실제 사진과 같은 자리를 차지한다. */
export function Portrait({ image, ...props }: {
  image: ImageAsset | null
  sizes: string
  className: string
  eager?: boolean
  style?: CSSProperties
}) {
  if (image) return <Photo image={image} alt="" {...props} />
  if (!sampleSite) return null
  return (
    <span
      aria-hidden="true"
      className={cn('block border border-border-strong/55 bg-foreground/[0.035]', props.className)}
      style={{ backgroundImage: 'linear-gradient(to bottom right, transparent calc(50% - 1px), var(--line) 50%, transparent calc(50% + 1px))' }}
    />
  )
}
