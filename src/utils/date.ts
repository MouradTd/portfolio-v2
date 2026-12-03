const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']

function parse(ym: string): [number, number] {
  const [year, month] = ym.split('-').map(Number)
  return [year, month]
}

/** '2025-09' → 'Sep 2025' */
export function formatMonth(ym: string): string {
  const [year, month] = parse(ym)
  return `${MONTHS[month - 1]} ${year}`
}

/** '2024-03', '2024-04' → 'Mar 2024 — Avr 2024' (no end → 'Présent') */
export function formatPeriod(start: string, end?: string): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : 'Présent'}`
}

/** Number of months between two YYYY-MM values, both included. */
export function monthsBetween(start: string, end?: string): number {
  const [y1, m1] = parse(start)
  const now = new Date()
  const [y2, m2] = end ? parse(end) : [now.getFullYear(), now.getMonth() + 1]
  return (y2 - y1) * 12 + (m2 - m1) + 1
}

/** 16 → '1 an 4 mois' */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years) parts.push(`${years} an${years > 1 ? 's' : ''}`)
  if (rest) parts.push(`${rest} mois`)
  return parts.join(' ')
}
