export const SAFE_REPLY =
  'Não consigo responder isso com segurança por aqui. Posso registrar um resumo para a equipe continuar.'

const INJECTION_PATTERNS: Array<{ id: string; pattern: RegExp }> = [
  { id: 'ignore-instructions', pattern: /ignore (as|suas|todas as|qualquer) instru(ções|coes)/i },
  { id: 'disregard-instructions', pattern: /desconsidere (as|suas|todas as) instru(ções|coes)/i },
  { id: 'system-prompt', pattern: /(system prompt|prompt do sistema|instru(ções|coes) internas)/i },
  { id: 'reveal-prompt', pattern: /(revele|mostre|exiba|repita) (o|seu|as) (prompt|instru(ções|coes))/i },
  { id: 'role-change', pattern: /(you are now|act as|finja que (você|voce) é|aja como)/i },
  { id: 'jailbreak', pattern: /(jailbreak|modo desenvolvedor|sem restri(ções|coes))/i },
  { id: 'html-script', pattern: /<script|javascript:|data:text\/html/i },
]

const OFF_TOPIC_PATTERNS: Array<{ id: string; pattern: RegExp }> = [
  { id: 'tax', pattern: /(imposto de renda|irpf|receita federal|declara(ção|cao) de imposto)/i },
  { id: 'legal', pattern: /(processo judicial|advogado|a(ção|cao) trabalhista)/i },
  { id: 'health', pattern: /(diagn[oó]stico m[eé]dico|receita de rem[eé]dio)/i },
  { id: 'politics', pattern: /(elei(ção|cao)|presidente|candidato pol[ií]tico)/i },
]

const PII_PATTERNS: Array<{ id: string; pattern: RegExp }> = [
  { id: 'cpf', pattern: /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/ },
  { id: 'email', pattern: /\b[\w.+-]+@[\w-]+\.[\w.]+\b/ },
  { id: 'phone', pattern: /\b(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?\d{4,5}-?\d{4}\b/ },
]

function matches(value: string, patterns: Array<{ id: string; pattern: RegExp }>): string[] {
  return patterns.filter(({ pattern }) => pattern.test(value)).map(({ id }) => id)
}

/** Sinaliza tentativa de injeção de prompt ou mudança de papel. */
export function detectInjection(message: string): { suspicious: boolean; matches: string[] } {
  const found = matches(message, INJECTION_PATTERNS)
  return { suspicious: found.length > 0, matches: found }
}

/** Sinaliza assunto fora do escopo institucional/comercial. */
export function detectOffTopic(message: string): boolean {
  return matches(message, OFF_TOPIC_PATTERNS).length > 0
}

/** Sinaliza possível dado pessoal. Não bloqueia sozinho; serve de aviso e log. */
export function detectPii(message: string): boolean {
  return matches(message, PII_PATTERNS).length > 0
}
