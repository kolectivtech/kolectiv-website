const limits = {
  name: 120,
  email: 254,
  company: 160,
  phone: 50,
  sector: 120,
  projectType: 120,
  message: 4000,
  website: 200,
}

export function validateContact(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const result = {}
  for (const [key, limit] of Object.entries(limits)) {
    const raw = value[key] ?? ''
    if (typeof raw !== 'string' || raw.length > limit || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(raw)) return null
    result[key] = raw.trim()
  }
  if (!result.name || !result.email || !result.company || !result.phone || !result.sector || !result.projectType || !result.message) return null
  if (/[\r\n\u0085\u2028\u2029]/.test(result.name)) return null
  if (/[\r\n]/.test(result.email) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(result.email)) return null
  return result
}
