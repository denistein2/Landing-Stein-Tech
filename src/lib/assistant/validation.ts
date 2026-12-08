import { z } from 'zod'

/** Corpo do chat: sem identidade, sem campos desconhecidos. */
export const chatRequestSchema = z.object({
  conversationId: z.string().regex(/^[A-Za-z0-9_-]{16,64}$/).optional(),
  message: z.string().trim().min(1).max(1000),
}).strict()

export const searchCatalogSchema = z.object({
  query: z.string().trim().min(1).max(120).optional(),
  category: z.string().trim().max(80).optional(),
}).strict()

export const getPlaybookSchema = z.object({
  problem: z.string().trim().min(1).max(300),
}).strict()

export const qualifyLeadSchema = z.object({
  segment: z.string().trim().max(80).nullable(),
  pain: z.string().trim().max(300).nullable(),
  urgency: z.enum(['baixa', 'media', 'alta']).nullable(),
  channel: z.string().trim().max(80).nullable(),
  size: z.string().trim().max(80).nullable(),
}).strict()

export const requestHandoffSchema = z.object({
  reason: z.enum(['proposal', 'complaint', 'support', 'out_of_scope', 'sensitive']),
  summary: z.string().trim().min(1).max(500),
  interest: z.string().trim().max(80).optional(),
}).strict()

export const getPolicySchema = z.object({
  topic: z.enum(['privacidade', 'escopo', 'prazos', 'contato']),
}).strict()

export type ChatRequestInput = z.infer<typeof chatRequestSchema>
