import Image from 'next/image'
import { logoFor } from '@/lib/logos'

/** A project's logo in a rounded square. Decorative: the name is always written next to it. */
export function ProjectLogo({ name }: { name: string }) {
  const src = logoFor(name)
  return src ? <Image className="plogo" src={src} alt="" width={192} height={192} sizes="64px" /> : <i className="plogo" aria-hidden="true">{name[0].toUpperCase()}</i>
}
