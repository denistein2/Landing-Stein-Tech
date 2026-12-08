import type { ChatRequest, ChatResponse } from './types'
import { chatRequestSchema } from './validation'

export type AssistantReply = (request: ChatRequest) => Promise<ChatResponse>

const errorResponse = (status: number, code: string, message: string) =>
  Response.json({ code, message }, { status })

/**
 * Handler do chat com a resposta injetável. Na POC, a composição real entra na
 * Fase 2; os testes usam uma resposta fake.
 */
export function createAssistantChatHandler(reply: AssistantReply | null) {
  return async function POST(request: Request): Promise<Response> {
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return errorResponse(400, 'invalid_request', 'Envie um JSON válido.')
    }

    const parsed = chatRequestSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(400, 'invalid_request', 'Mensagem inválida. Use até 1000 caracteres.')
    }

    if (!reply) {
      return errorResponse(503, 'provider_unavailable', 'O assistente não está disponível nesta demonstração.')
    }

    try {
      return Response.json(await reply(parsed.data))
    } catch {
      return errorResponse(500, 'internal_error', 'Não foi possível responder agora.')
    }
  }
}
