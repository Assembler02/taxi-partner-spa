export function isNonEmpty(value) {
  return String(value ?? '').trim().length > 0
}

export function isEmail(value) {
  const trimmed = String(value ?? '').trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
}

export function isPhone(value) {
  const digits = String(value ?? '').replace(/\D/g, '')
  return digits.length >= 9 && digits.length <= 15
}

export function makeApplicationRef() {
  const now = new Date()
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('')
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `TP-${date}-${suffix}`
}