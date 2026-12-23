import { commercialNumber } from './commercial'
import { configuredDelivery } from './lead-delivery'

// A production build without a way to reach the team would publish a dead end. Failing here keeps the previous deploy live.
export function assertCommercialChannel(env: Record<string, string | undefined>) {
  if ((env.CONTEXT ?? env.VERCEL_ENV) !== 'production') return
  if (commercialNumber(env.COMMERCIAL_WHATSAPP) || configuredDelivery(env)) return
  throw new Error('Publicação bloqueada: o site ficaria sem canal comercial. ' +
    'Defina COMMERCIAL_WHATSAPP com DDD e número completos no ambiente de produção (build e funções) e publique de novo.')
}
