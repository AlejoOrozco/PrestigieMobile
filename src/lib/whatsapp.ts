function whatsappPhoneDigits(): string | undefined {
  const raw = import.meta.env.WHATSAPP_PHONE_E164 ?? ''
  const digits = String(raw)
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\D/g, '')
  return digits.length > 0 ? digits : undefined
}

export function whatsappUrlWithText(text: string): string {
  const phone = whatsappPhoneDigits()
  if (!phone) return '#'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
