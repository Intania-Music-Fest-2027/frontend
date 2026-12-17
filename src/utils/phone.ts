export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

/** 0812345678 → 081-234-5678 for display and while the user types. */
export function formatPhone(value: string): string {
  const d = digitsOnly(value).slice(0, 10)
  if (d.length <= 3) return d
  if (d.length <= 6) return `${d.slice(0, 3)}-${d.slice(3)}`
  return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`
}
