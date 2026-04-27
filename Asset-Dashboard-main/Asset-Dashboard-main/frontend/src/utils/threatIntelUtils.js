export const riskFromConfidence = (confidence) => {
  const c = Number(confidence || 0)
  if (c >= 70) return 'COMPROMISED'
  if (c >= 50) return 'SUSPICIOUS'
  return 'CLEAN'
}

export const normalizeCve = (value) => String(value || '').trim().toUpperCase()
