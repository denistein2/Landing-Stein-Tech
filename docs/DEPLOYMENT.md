# Execução e publicação

Para revisão, rode `npm ci && npm run build` e `npm start -- --hostname 0.0.0.0 --port 3000` dentro do Cloud. O preview autenticado expira com o ambiente.

Vercel é uma opção após aprovação. Configure Node 24, variáveis exclusivamente no projeto institucional e domínio canônico confirmado. Para rastreamento orgânico, definir `SITE_INDEXABLE=true` na compilação autorizada. Verificar rotas, cabeçalhos, sitemap e Lighthouse na hospedagem aprovada.

O build de produção (`CONTEXT=production` na Netlify ou `VERCEL_ENV=production` na Vercel) falha quando não há canal comercial: `COMMERCIAL_WHATSAPP` com DDD e número completos, ou a entrega do formulário configurada por inteiro. A publicação anterior continua no ar. A variável precisa estar disponível no build e nas funções. Previews e builds locais não são bloqueados.

A publicação exige validação editorial, domínio e revisão da política. A captação exige, adicionalmente, teste de entrega e deduplicação em homologação, proteção distribuída e aprovação dos responsáveis pelos dados. Este trabalho entrega uma PR de revisão e um preview autenticado.
