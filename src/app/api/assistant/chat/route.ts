import { createAssistantChatHandler } from '@/lib/assistant/chat-http'

// A composição com o Gemini entra na Fase 2. Até lá, a rota responde 503.
export const POST = createAssistantChatHandler(null)
