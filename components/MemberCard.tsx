import Image from 'next/image'
import Link from 'next/link'
import type { WebflowMember } from '@/lib/webflowMembers'

export function MemberCard({ member, line }: { member: WebflowMember; line?: string | null }) {
  return (
    <Link href={`/community/${member.slug}`} className="tile">
      <Image src={member.photo} alt="" width={480} height={480} sizes="(min-width: 901px) 230px, 45vw" />
      <b>{member.name}</b>
      {member.category && <span>{member.category}</span>}
      {line && <span>{line}</span>}
    </Link>
  )
}
