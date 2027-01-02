import { createHmac } from 'node:crypto'
import { z } from 'zod'
import type { Lead } from './lead-schema'
import { interests } from './site'

const receiptSchema = z.object({ received: z.literal(true), receiptId: z.string().trim().min(1).max(128) })
const emailReceiptSchema = z.object({ id: z.string().trim().min(1).max(128) })
const emailEndpoint = 'https://api.resend.com/emails'

export type LeadDelivery = (lead: Lead) => Promise<boolean>

export function configuredDelivery(env: Record<string, string | undefined> = process.env, send: typeof fetch = fetch): LeadDelivery | null {
  const { LEAD_INTAKE_URL, LEAD_INTAKE_TOKEN, LEAD_IDEMPOTENCY_SECRET, LEAD_ALLOWED_ORIGIN } = env
  if (env.LEAD_INTAKE_ENABLED !== 'true' || !LEAD_IDEMPOTENCY_SECRET || LEAD_IDEMPOTENCY_SECRET.length < 32) return null

  if (!LEAD_ALLOWED_ORIGIN || !URL.canParse(LEAD_ALLOWED_ORIGIN) || new URL(LEAD_ALLOWED_ORIGIN).origin !== LEAD_ALLOWED_ORIGIN) return null

  // Com RESEND_API_KEY preenchida, os contatos vão por e-mail; sem ela, vale o webhook de CRM.
  if (env.RESEND_API_KEY) return emailDelivery(env.RESEND_API_KEY, env.LEAD_TO_EMAIL, env.LEAD_FROM_EMAIL, LEAD_IDEMPOTENCY_SECRET, send)

  if (!LEAD_INTAKE_URL || !LEAD_INTAKE_TOKEN) return null

  const endpoint = URL.canParse(LEAD_INTAKE_URL) ? new URL(LEAD_INTAKE_URL) : null
  if (!endpoint || endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) return null

  return async lead => {
    const key = createHmac('sha256', LEAD_IDEMPOTENCY_SECRET)
      .update(JSON.stringify([lead.email, lead.interest])).digest('hex')

    const response = await send(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + LEAD_INTAKE_TOKEN,
        'Idempotency-Key': key,
      },
      body: JSON.stringify(lead),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })

    if (response.status !== 200 && response.status !== 201) return false
    return receiptSchema.safeParse(await response.json()).success
  }
}

function emailDelivery(apiKey: string, to: string | undefined, from: string | undefined, secret: string, send: typeof fetch): LeadDelivery | null {
  const recipients = (to || '').split(',').map(address => address.trim()).filter(Boolean)
  if (!recipients.length || !from?.trim()) return null

  return async lead => {
    // A chave cobre o conteúdo inteiro: o Resend recusa a mesma chave com um corpo diferente.
    const key = createHmac('sha256', secret).update(JSON.stringify(lead)).digest('hex')

    const response = await send(emailEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + apiKey,
        'Idempotency-Key': key,
      },
      body: JSON.stringify({
        from: from.trim(),
        to: recipients,
        reply_to: lead.email,
        subject: oneLine('Novo contato pelo site: ' + lead.company),
        text: emailText(lead),
      }),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })

    if (response.status !== 200 && response.status !== 201) return false
    return emailReceiptSchema.safeParse(await response.json()).success
  }
}

const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim()

function emailText(lead: Lead) {
  const interest = interests.find(product => product.slug === lead.interest)?.name
    || (lead.interest === 'parceria' ? 'Quero ser parceiro' : 'Outra necessidade')
  const campaign = Object.entries(lead.campaign).map(([key, value]) => key + '=' + value).join(', ')
  const rows = [
    ['Nome', lead.name], ['Empresa', lead.company], ['E-mail', lead.email],
    ['WhatsApp', lead.whatsapp], ['Segmento', lead.sector], ['Interesse', interest],
    ['Como conheceu', lead.source], ['Campanha', campaign],
  ].map(([label, value]) => label + ': ' + (oneLine(value || '') || 'não informado'))
  return rows.join('\n') + '\n\nPrincipal dificuldade:\n' + (lead.difficulty || 'não informado') + '\n'
}
