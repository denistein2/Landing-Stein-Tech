# Stein Technology

Site institucional e comercial da SteinTech, em português brasileiro. Next.js 16 (App Router), React 19, TypeScript e CSS com tokens.

## O que tem no site

- **Home** com hero em vídeo, parceiros, projetos, seção Skills + MWP, como trabalhamos e contato.
- **Soluções** — vendas, operação, automação, integrações, indicadores e IA.
- **Produtos** — catálogo (ERP Food Control, Stein Service Desk, Stein Agent Factory, Agent Content) e bloco do parceiro FunilMaker.
- **Sobre**, **Time** e **Contato**.
- **Doodles SVG animados** — estoque, esteira, painel, fluxo e cadeia — e os cinco robôs de skills (Análise, Construção, Engenharia, Operação, Orquestração).
- **Formulário de contato** com envio por e-mail via Resend, desativado por padrão.
- **SEO por rota**, sitemap, robots, Open Graph, 404 e telemetria local de eventos.

## Stack

- Next.js 16.5 com App Router, React 19.3 e TypeScript 6.
- CSS com tokens, Lucide e fontes locais (Inter, Manrope, JetBrains Mono).
- Playwright para E2E e Lighthouse para qualidade.
- Runtime Node.js 24.

## Desenvolvimento

Requisitos: Node.js 24 e npm.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Abra <http://localhost:3000>. O formulário fica desativado por padrão; para captação real, configure as variáveis de ambiente e a aprovação de privacidade.

### Scripts

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` / `npm start` | Build e execução em produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sem emitir |
| `npm test` | Testes unitários e de integração |
| `npm run test:e2e` | Playwright (com o build rodando na porta 3000) |

Para o Playwright, instale o Chromium com `npx playwright install chromium` ou aponte para um Chromium do sistema com `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. Defina `QA_SCREENSHOTS=docs/evidence/screenshots` para registrar as capturas.

## Estrutura

```text
src/app/          rotas (home, soluções, produtos, sobre, time, contato, privacidade, API de leads)
src/components/   UI, doodles, skills, formulário, telemetria, scroll reveal
src/lib/          catálogo, SEO, schema de lead, entrega e campanha
public/           mídia, fotos do time e ícones
docs/             arquitetura, catálogo, design system, integrações, segurança e evidências
tests/            testes unitários e E2E
```

## Configuração

O `.env.example` documenta as variáveis:

- `SITE_URL`, `SITE_INDEXABLE` — em produção Netlify ou Vercel o host steintechnology.com.br permite indexação por padrão. Use SITE_INDEXABLE=false para suspender. Previews ficam em noindex. Consulte docs/SECURITY.md.
- `COMMERCIAL_WHATSAPP` — WhatsApp comercial, quando configurado.
- `LEAD_INTAKE_ENABLED`, `LEAD_ALLOWED_ORIGIN`, `LEAD_IDEMPOTENCY_SECRET` — captação e idempotência.
- `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` — envio de contatos por e-mail.
- `LEAD_INTAKE_URL`, `LEAD_INTAKE_TOKEN` — webhook de CRM com contrato verificado.

Para ativar o formulário, configure o adaptador de e-mail ou o webhook autorizado, a origem exata sem barra final, uma chave privada de idempotência com ao menos 32 caracteres e LEAD_INTAKE_ENABLED=true no servidor. Sem configuração completa, o visitante prepara uma mensagem e confirma o envio no WhatsApp por conta própria. Sem COMMERCIAL_WHATSAPP, o aplicativo abre o seletor de contatos. Esse fluxo não gera recibo no site.

Veja o [briefing e o roteiro de revisão do portal](docs/handoffs/STEIN-PORTAL-001.md).

## Qualidade

Os gates e as evidências ficam em [docs/evidence/QUALITY_GATES.md](docs/evidence/QUALITY_GATES.md): build, lint, typecheck, testes, Playwright, Lighthouse, larguras de 1440/768/375 px, formulário e busca de segredos. Capturas em [docs/evidence/SCREENSHOTS.md](docs/evidence/SCREENSHOTS.md).

## Estado desta versão (PR #2)

- Redesign visual com hero em vídeo, parceiro FunilMaker, página do time e bloco do parceiro em `/produtos`.
- Seção **Skills + MWP** com cinco doodles SVG animados e números de impacto.
- Doodles de estoque, esteira, painel, fluxo e cadeia nas páginas internas.
- Grade sutil de fundo em 64 px, com baixa opacidade.
- Formulário de contato com envio opcional por e-mail (Resend), desativado sem configuração.
- Remoção do blog e do produto Funnel Maker antigo.
- Ajustes de conteúdo, acessibilidade e SEO.

## Documentação

[Discovery](docs/DISCOVERY.md) · [Arquitetura](docs/ARCHITECTURE.md) · [Catálogo](docs/PRODUCT_CATALOG.md) · [Design system](docs/DESIGN_SYSTEM.md) · [Integrações](docs/INTEGRATIONS.md) · [Segurança](docs/SECURITY.md) · [Deploy](docs/DEPLOYMENT.md) · [Gates de qualidade](docs/evidence/QUALITY_GATES.md) · [Handoff](docs/handoffs/STEIN-WEBSITE-001.md)
