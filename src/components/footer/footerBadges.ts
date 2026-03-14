// components/footer/footerBadges.ts
export const footerBadges = (f: (key: string) => string) => [
  { icon: '🌿', label: f('badge.gmo') },
  { icon: '✅', label: f('badge.quality') },
  { icon: '🍺', label: f('badge.natural') },
  { icon: '📄', label: f('badge.certified') },
  { icon: '🇺🇦', label: f('badge.ukraine') }
]
