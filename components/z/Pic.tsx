'use client'

import { useCallback, useState, type CSSProperties } from 'react'
import pictures from '@/lib/pictures.json'

type Made = { h: string; w: number; b?: string }
const ALL = pictures as Record<string, Made>
const STEPS = [96, 192, 384, 640]

type Props = {
  src: string
  alt: string
  sizes: string
  width?: number
  height?: number
  /** On the first screen: asked for straight away and before other pictures. */
  priority?: boolean
  /** On the first screen, but not the one people look at first. */
  eager?: boolean
  fill?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * A picture in the sizes made ahead of time by scripts/pictures.mjs. next/image makes a size when it is
 * first asked for, which left photos empty for seconds after every deploy.
 */
export default function Pic({ src, alt, sizes, width, height, priority, eager, fill, className, style }: Props) {
  const [here, setHere] = useState(false)
  // a picture can be in before React is, and then onLoad never comes
  const look = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth) setHere(true)
  }, [])
  const p = ALL[src]
  const at = (w: number) => `/pic/${src.slice(1).replace(/\.\w+$/, '').replace(/\//g, '-')}-${p.h}-${w}.webp`
  const soft: CSSProperties = p?.b && !here ? { background: `url(data:image/webp;base64,${p.b}) 50%/cover no-repeat` } : {}
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={p?.b ? look : undefined}
      onLoad={p?.b ? () => setHere(true) : undefined}
      sizes={p ? sizes : undefined}
      srcSet={p ? [...STEPS.filter((s) => s < p.w * 0.9), p.w].map((w) => `${at(w)} ${w}w`).join(', ') : undefined}
      src={p ? at(p.w) : src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority || eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={{ ...(fill && { position: 'absolute', inset: 0, width: '100%', height: '100%' }), ...soft, ...style }}
    />
  )
}
