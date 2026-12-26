// Each project's own logo, taken from its own site or repo (2026-12-26). A project that has no
// logo of its own yet is left out, and ProjectLogo shows The ZAO's own logo instead.
const LOGOS: Record<string, string> = {
  'the fractal': 'fractal', zocial: 'zocial', fishbowlz: 'fishbowlz', 'the zao co-works': 'coworks', zlank: 'zlank',
  zabal: 'zabal', sparkz: 'sparkz', 'the zao newsletter': 'newsletter', newsletter: 'newsletter', bettercallzaal: 'bettercallzaal',
  'zao os': 'zao-os', 'zabal gamez': 'zabal-gamez', wavewarz: 'wavewarz', 'wavewarz intelligence': 'wavewarz',
  'coc concertz': 'coc', zaostock: 'zaostock',
}

export const logoFor = (name: string): string | null => {
  const file = LOGOS[name.toLowerCase()]
  return file ? `/logos/${file}.webp` : null
}
