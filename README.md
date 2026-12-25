# Landing-Stein-Tech

Site institucional e comercial da Stein Technology, em português, para empresas que querem conhecer os produtos e falar com a equipe.

| | |
|---|---|
| Estado | Código da V1 na `main`. O provedor de hospedagem e a versão no ar não estão registrados neste repositório (não verificado). |
| Site | <https://steintechnology.com.br> (endereço canônico usado no código) |
| Formulário de contato | Implementado e **desativado por padrão** |
| Indexação em buscadores | **Desativada por padrão** (`SITE_INDEXABLE=false`) |
| Política de privacidade | Minuta, aguarda revisão jurídica |

## O que faz

- **Páginas:** início, soluções, produtos, sobre, time, contato e privacidade.
- **Catálogo:** uma ficha para cada produto apresentado: ERP Food Control, Stein Service Desk, Stein Agent Factory e Agent Content. Todos aparecem como "Sob demanda". O código dos produtos fica em outros repositórios.
- **Parceiro:** destaque para o FunilMaker, que é parceiro e não produto da Stein Technology.
- **Demonstração:** a ficha do ERP Food Control leva a uma vitrine fictícia, hospedada fora deste projeto. Nenhum pedido é registrado.
- **Contato:** formulário com validação no navegador e no servidor. Envia por e-mail (Resend) ou para um webhook de CRM. O link de WhatsApp só aparece quando o número está configurado.
- **SEO:** título e descrição por rota, endereço canônico, sitemap, robots e Open Graph.
- **Eventos de uso (parcial):** o site dispara eventos no próprio navegador (`stein:analytics`), sem ferramenta de análise conectada.

A seção de sites entregues está pronta, mas fica oculta. Um item só pode aparecer com autorização do cliente e link conferido.

## Como funciona

- Next.js 16.5 (App Router), React 19.3 e TypeScript 6.0.
- CSS próprio com tokens, ícones Lucide e fontes locais (Inter, Manrope e JetBrains Mono).
- Zod 4 valida o formulário com o mesmo esquema no navegador e no servidor.
- Não há banco de dados.
- O contato chega em `POST /api/leads`. Sem configuração completa, a rota responde 503. O site só confirma o envio quando recebe um recibo do serviço de destino.

O catálogo, a navegação e os dados do time ficam em [`src/lib/site.ts`](src/lib/site.ts).

## Como rodar

Requisitos: Node.js 24 (versão adotada pelo projeto) e npm.

```sh
npm ci
cp .env.example .env.local     # no PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Abra <http://localhost:3000>. O site funciona com os valores do exemplo, com o formulário desativado.

### Variáveis de ambiente

| Variável | Para que serve |
|---|---|
| `SITE_URL` | Endereço canônico do site |
| `SITE_INDEXABLE` | `true` libera a indexação. Defina antes do build |
| `COMMERCIAL_WHATSAPP` | Número comercial, só dígitos (10 a 15), com código do país |
| `LEAD_INTAKE_ENABLED` | `true` liga o formulário, se o restante estiver completo |
| `LEAD_ALLOWED_ORIGIN` | Origem exata aceita pela API, sem barra final |
| `LEAD_IDEMPOTENCY_SECRET` | Segredo com 32 caracteres ou mais, usado para evitar envio duplicado |
| `RESEND_API_KEY` | Chave do Resend. Quando preenchida, o envio é por e-mail |
| `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` | Destinatários (separados por vírgula) e remetente |
| `LEAD_INTAKE_URL`, `LEAD_INTAKE_TOKEN` | Webhook de CRM em HTTPS, usado quando não há `RESEND_API_KEY` |

O formulário precisa das três variáveis `LEAD_INTAKE_ENABLED`, `LEAD_ALLOWED_ORIGIN` e `LEAD_IDEMPOTENCY_SECRET`, mais um dos dois destinos. Receber contatos reais exige aprovação de privacidade. Segredos ficam só no servidor. Detalhes em [Integrações](docs/INTEGRATIONS.md).

## Testes e deploy

| Comando | Uso |
|---|---|
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, sem gerar arquivos |
| `npm test` | Testes do formulário, da entrega e da seção de sites entregues |
| `npm run build` e `npm start` | Build e execução em modo de produção |
| `npm run test:e2e` | Playwright, com `npm start` rodando na porta 3000 |

Antes do primeiro teste no navegador, rode `npx playwright install chromium` ou informe um Chromium do sistema em `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. Variáveis opcionais dos testes:

- `QA_BASE_URL`: testa outro endereço.
- `QA_ENABLED_URL`: segunda instância local, com o formulário ligado e dados fictícios. Sem ela, esse teste é pulado.
- `QA_SCREENSHOTS`: pasta onde salvar as capturas.

Não há workflow de CI nem configuração de hospedagem no repositório. A publicação depende de autorização e segue o [guia de publicação](docs/DEPLOYMENT.md).

## Estrutura

```text
src/app/          páginas e a rota da API de contato
src/components/   interface, formulário, ilustrações e eventos
src/lib/          catálogo, SEO, validação e entrega do contato
public/           imagens, vídeo e fotos do time
tests/            testes unitários e de navegador
docs/             documentação e evidências
.agents/skills/   padrões de trabalho para agentes de IA
```

## Como contribuir

Leia o [AGENTS.md](AGENTS.md). Trabalhe em branch própria, rode build, lint, typecheck e testes, e use só dados fictícios. Este repositório é público: não inclua segredos, dados de clientes nem documentos internos.

Documentos:

- [Arquitetura](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md) e [integrações](docs/INTEGRATIONS.md)
- [Catálogo e maturidade dos produtos](docs/PRODUCT_CATALOG.md)
- [Funil comercial](docs/COMMERCIAL_FUNNEL.md) e [próximas etapas](docs/ROADMAP.md)
- [Segurança e privacidade](docs/SECURITY.md)
- Registros da V1, de dezembro de 2026: [verificações de qualidade](docs/evidence/QUALITY_GATES.md) e [capturas](docs/evidence/SCREENSHOTS.md)

## Limites conhecidos

- A minuta de privacidade não é a política definitiva.
- A entrega real de contatos ainda precisa de homologação antes de ligar o formulário.
- Os registros de qualidade e parte das capturas são de 04/12/2026, antes do redesenho atual. Repita as verificações antes de publicar.
