# Integrações

## Contatos por e-mail (Resend)

Com `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`, `LEAD_INTAKE_ENABLED=true`, `LEAD_ALLOWED_ORIGIN` e `LEAD_IDEMPOTENCY_SECRET` (32 caracteres ou mais), o servidor envia cada contato por `POST https://api.resend.com/emails`, com `reply_to` apontando para quem preencheu. O formulário só confirma o recebimento quando o Resend devolve um `id`, o que indica envio aceito, não entrega na caixa. A chave de idempotência cobre o conteúdo inteiro, então o reenvio idêntico em 24 horas não duplica o e-mail. Não há armazenamento no site: o histórico fica no e-mail e no Resend.

Para rodar os testes de navegador com um `.env.local` preenchido, inicie o servidor da porta 3000 com `LEAD_INTAKE_ENABLED=false` e o servidor fictício da porta 3101 com `RESEND_API_KEY` vazia.

## Webhook de CRM (alternativa)

O checkout de LeadGen contém um webhook para Typebot com nicho e telefone. Sua interface não corresponde ao formulário institucional e a relação desse repositório com Funnel Maker segue sem confirmação. A V1 não faz chamadas ao LeadGen.

O adaptador desacoplado espera um POST HTTPS autenticado em `LEAD_INTAKE_URL` com JSON tipado conforme `Lead`. O receptor precisa implementar atomicamente `Idempotency-Key`, inclusive para reenvios concorrentes, e devolver HTTP 200 ou 201 com `{"received":true,"receiptId":"..."}` após persistir ou reconhecer a solicitação já persistida. A chave HMAC agrupa e-mail normalizado e produto. Antes de habilitar, alinhar janela de deduplicação no receptor, política de nova solicitação e rotação do segredo.

A configuração padrão retorna 503. Recibo ausente, resposta de aceitação assíncrona, falha de rede ou timeout não confirmam recebimento. O formulário permite tentar novamente e o adaptador mantém a chave para o mesmo e-mail/produto. O ambiente de testes injeta transporte em memória para verificar contrato e falhas, sem contatar CRM real.
