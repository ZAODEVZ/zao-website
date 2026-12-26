import Image from 'next/image'
import { logoFor } from '@/lib/logos'

/** A project's logo in a rounded square. Decorative: the name is always written next to it. */
export function ProjectLogo({ name }: { name: string }) {
  const src = logoFor(name)
  return <Image className="plogo" src={src ?? '/zao-logo-512.png'} alt="" width={192} height={192} sizes="64px" />
}
