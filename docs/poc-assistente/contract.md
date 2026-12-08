# Contrato — API e tools da POC

**Status:** proposta
**Versão:** 1

## `GET /api/assistant/config`

Público. Devolve a identidade e os limites do widget, sem expor chave, prompt ou configuração do modelo.

```json
{
  "assistantName": "Stein",
  "greeting": "Quer simular uma melhoria para o seu negócio?",
  "disclaimer": "Demonstração com dados fictícios. Não envie dados pessoais.",
  "suggestions": [
    "Tenho poucas vendas e meu site é ruim",
    "Preciso de um ERP para minha operação",
    "Meu atendimento é bagunçado"
  ],
  "maxMessageLength": 1000,
  "limits": { "perMinute": 8, "perDay": 40, "perConversation": 12 }
}
```

## `POST /api/assistant/chat`

```json
{
  "conversationId": "opcional-na-primeira-mensagem",
  "message": "Tenho poucas vendas e meu site é ruim"
}
```

Resposta `200`:

```json
{
  "conversationId": "opaco-e-aleatorio",
  "reply": "Pelo que você contou, o gargalo parece estar na captação e no acompanhamento...",
  "sources": ["catalog:funilmaker", "playbook:vendas"],
  "handoffRequired": false,
  "stage": "discovery"
}
```

Com encaminhamento:

```json
{
  "conversationId": "opaco",
  "reply": "Registrei um resumo para a equipe continuar daqui.",
  "sources": ["catalog:funilmaker", "playbook:vendas"],
  "handoffRequired": true,
  "handoff": { "nextStep": "Falar no WhatsApp", "humanNotified": false },
  "stage": "handoff"
}
```

Regras:
- `conversationId` omitido inicia conversa nova; desconhecido ou expirado também.
- O corpo não aceita `customerId`, e-mail, telefone, persona ou campo desconhecido.
- `message` tem no máximo 1.000 caracteres; vazio ou inválido responde `400`.
- Histórico em memória, TTL de 30 minutos, no máximo 12 mensagens por conversa.
- `sources` é a união dos `source_ref` retornados pelas tools no turno.
- `handoffRequired` só é verdadeiro se `request_handoff` teve sucesso, a guarda de saída substituiu a resposta ou o limite foi atingido.
- `stage` é `discovery`, `recommendation`, `handoff` ou `safe`.

## Erros

Formato único, sem stack trace, prompt, chave ou detalhe interno:

```json
{ "code": "rate_limited", "message": "Limite de mensagens atingido. Tente novamente em alguns minutos." }
```

| Código | HTTP | Quando |
|---|---|---|
| `invalid_request` | 400 | Mensagem vazia, longa ou campo desconhecido |
| `rate_limited` | 429 | Limite por minuto, por dia ou por conversa |
| `provider_unavailable` | 503 | Gemini indisponível ou sem cota |
| `internal_error` | 500 | Falha inesperada |

Resposta segura do agente continua `200`, com `handoffRequired: true`.

## Tools

Todas são allowlisted, determinísticas e validadas no servidor com Zod. O modelo nunca recebe SQL, shell, filesystem ou rede arbitrária.

### `search_catalog`

```json
{ "query": "vendas", "category": "CRM" }
```

- `query` busca em nome, resumo e problemas atendidos, sem diferenciar caixa ou acento.
- `category` é opcional e usa o nome da categoria.
- Devolve no máximo 5 itens, com `id`, `name`, `category`, `summary`, `problems` e `source_ref`.
- Fonte: `src/lib/site.ts`.

### `get_playbook`

```json
{ "problem": "poucas vendas" }
```

- Mapeia a dor para uma hipótese de melhoria, produtos candidatos e perguntas de descoberta.
- Devolve `matches` com `pain`, `solution`, `products`, `discovery_questions` e `source_ref`.
- Fonte: playbook curado em `src/lib/assistant/playbook.ts`.

### `qualify_lead`

```json
{
  "segment": "restaurante",
  "pain": "estoque e pedidos no papel",
  "urgency": "alta",
  "channel": "loja física",
  "size": "pequeno"
}
```

- Devolve um resumo estruturado e os produtos recomendados.
- Não persiste nada; o resumo só existe no turno.
- Campos ausentes são `null`, nunca inventados.

### `request_handoff`

```json
{
  "reason": "proposal",
  "summary": "Restaurante com estoque manual quer avaliar ERP.",
  "interest": "erp-food-control"
}
```

- Registra um ticket de demonstração em memória e no log.
- `humanNotified` é sempre `false` na POC.
- Devolve `nextStep` (WhatsApp ou formulário) sem prometer prazo.
- `summary` não deve conter dado pessoal.

### `get_policy`

```json
{ "topic": "privacidade" }
```

- Responde tópicos institucionais: privacidade, escopo, prazos, o que a SteinTech não faz.
- Devolve `answer` e `source_ref`.
- Não é fonte de preço, desconto ou disponibilidade.

## Execução

- Máximo de 4 rodadas do modelo e 5 chamadas de tool por mensagem.
- Argumento inválido devolve erro estruturado ao modelo e conta no limite.
- Timeout de 20 s no provedor; uma retentativa apenas para erro transitório; `429` não é repetido.
- `sources` e `handoffRequired` são montados pelo servidor, nunca pelo modelo.
