export function validateField(type, value) {
  if (!value || String(value).trim() === '') {
    return 'Este campo é obrigatório.'
  }

  if (type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      return 'Digite um e-mail válido.'
    }
  }

  if (type === 'phone') {
    const digits = value.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 11) {
      return 'Digite um telefone válido com DDD.'
    }
  }

  return null
}

export function applyPhoneMask(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  if (digits.length <= 2) return `(${digits}`
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}
