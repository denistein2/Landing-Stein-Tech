// Tipos do assistente. Nada aqui conhece o provedor de LLM ou o Next.js.
export type SourceRef = `catalog:${string}` | `playbook:${string}` | `policy:${string}`

export type AssistantStage = 'discovery' | 'recommendation' | 'handoff' | 'safe'

export type CatalogKind = 'product' | 'partner' | 'service'

export type CatalogItem = {
  id: string
  name: string
  category: string
  summary: string
  problems: string[]
  href: string
  sourceRef: SourceRef
  kind: CatalogKind
}

export type PlaybookEntry = {
  id: string
  pain: string
  keywords: string[]
  solution: string
  productIds: string[]
  discoveryQuestions: string[]
}

export type Urgency = 'baixa' | 'media' | 'alta'

export type Qualification = {
  segment: string | null
  pain: string | null
  urgency: Urgency | null
  channel: string | null
  size: string | null
}

export type HandoffReason = 'proposal' | 'complaint' | 'support' | 'out_of_scope' | 'sensitive'

export type HandoffResult = {
  ticketId: string
  reason: HandoffReason
  nextStep: string
  humanNotified: false
}

export type AssistantConfig = {
  assistantName: string
  greeting: string
  disclaimer: string
  suggestions: string[]
  maxMessageLength: number
  limits: { perMinute: number; perDay: number; perConversation: number }
}

export type ChatRequest = {
  conversationId?: string
  message: string
}

export type ChatResponse = {
  conversationId: string
  reply: string
  sources: SourceRef[]
  handoffRequired: boolean
  handoff?: { nextStep: string; humanNotified: false }
  stage: AssistantStage
}
