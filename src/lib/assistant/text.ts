/** Normaliza texto para busca: sem acento, minúsculas e espaços colapsados. */
export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/** Tokens úteis para busca lexical; ignora palavras muito curtas. */
export function tokens(value: string): string[] {
  return normalize(value).split(' ').filter(token => token.length > 2)
}
