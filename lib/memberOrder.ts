// The order of every member listing (IMan, 2026-12-26): Zaal, then IMan Afrikah, then A to Z.
export const LEADS: { slug: string; role: string }[] = [
  { slug: 'bettercallzaal', role: 'Founder of The ZAO' },
  { slug: 'iman-afrikah', role: 'Leads all of ZAO CreatorZ' },
]

const lead = (slug: string) => {
  const i = LEADS.findIndex((l) => l.slug === slug)
  return i < 0 ? LEADS.length : i
}

// Some names are set in styled letters (𝙓𝙏𝙞𝙣𝙘𝙏, FΞLLΞNZ). Read them as plain ones to sort them.
const plain = (name: string) => name.normalize('NFKD').replace(/Ξ/g, 'E').replace(/^The /, '')

type Named = { slug: string; name: string }

export const isLead = (m: { slug: string }) => lead(m.slug) < LEADS.length

export const byRank = (a: Named, b: Named) =>
  lead(a.slug) - lead(b.slug) || plain(a.name).localeCompare(plain(b.name), 'en', { sensitivity: 'base' })
