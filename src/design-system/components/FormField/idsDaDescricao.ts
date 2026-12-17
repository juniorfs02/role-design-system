// Monta o aria-describedby com os ids que o FormField renderiza.
export function idsDaDescricao(
  id: string,
  campo: { hint?: string; error?: string; maxlength?: number },
) {
  const ids = []
  if (campo.hint) ids.push(`${id}-hint`)
  if (campo.error) ids.push(`${id}-error`)
  if (campo.maxlength) ids.push(`${id}-count`)
  return ids.length ? ids.join(' ') : undefined
}
