import type { AssistantConfig } from './types'

/**
 * Configuração pública do widget. Não inclui chave, prompt, modelo ou qualquer
 * detalhe interno do provedor.
 */
export const publicAssistantConfig: AssistantConfig = {
  assistantName: 'Stein',
  greeting: 'Quer simular uma melhoria para o seu negócio?',
  disclaimer: 'Demonstração com dados fictícios. Não envie dados pessoais.',
  suggestions: [
    'Tenho poucas vendas e meu site é ruim',
    'Preciso de um ERP para minha operação',
    'Meu atendimento é bagunçado',
    'Quero automatizar tarefas com IA',
  ],
  maxMessageLength: 1000,
  limits: { perMinute: 8, perDay: 40, perConversation: 12 },
}
