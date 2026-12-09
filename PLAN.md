# Plano: visual da V1 e destaque do parceiro FunilMaker

Branch: `feat/visual-parceiro-funilmaker` (base `origin/feat/stein-website-v1`). Sem commit, push ou publicação sem pedido.

## Objetivo
Melhorar o visual, atrelar a Stein Technology aos projetos internos e evidenciar o parceiro FunilMaker (https://funilmaker.com.br/).

## Decisões
- Fontes mantidas (Manrope e Inter), com títulos menos apertados, texto corrido maior e cinza mais claro.
- Home compacta: seções com a altura do conteúdo e rolagem normal (tela cheia e `scroll-snap` foram testados e rejeitados: muito vazio). O topo cobre a primeira tela inteira (versão menor, com "Parceiros" aparecendo, foi rejeitada).
- O time fica só na página `/time`; saiu da home e de `/sobre`.
- A marca se escreve sempre "SteinTech" (inclusive logo e nomes de projetos). Domínio e e-mail não mudam.
- Seções Parceiros, Projetos e Contato da home com brilhos suaves em CSS (a grade foi removida) e linha separadora antes do contato.
- FunilMaker é **parceiro**, não produto da Stein. Sai o produto `funnel-maker` (catálogo, rota, formulário, testes).
- Descrição: "CRM de vendas com WhatsApp oficial". Sem preços. Botão leva ao site deles com `utm_source=steintech&utm_medium=parceiro`.
- Símbolo (`public/media/funilmaker-simbolo.webp`, do site do parceiro) e print do painel de demonstração (`public/media/funilmaker-painel.png`, enviado pelo usuário) em uso no card e em `/produtos`. Confirmar autorização do parceiro antes de publicar.
- Projetos internos (ERP Food Control, Service Desk, Agent Factory, Agent Content): todos "Sob demanda": base pronta, personalizada conforme o cliente; sem citar testes, laboratório ou simulação.
- Selo "Powered by AI" apenas no rodapé, discreto. Sem nomes de stack.
- Time: placeholders Dev, Product Owner, Manager & Marketing, sem nomes inventados.
- Home: topo, parceiros (card clicável do FunilMaker, carro-chefe por ora, e card "Seja um parceiro" para `/contato?solucao=parceria`), projetos, como trabalhamos, contato (WhatsApp e formulário).
- Chamada para contato: "Fale conosco".
- Topo com o vídeo `public/media/hero-code.mp4` (Mixkit, item 1728) atrás do texto, com autoplay para todos (pedido do usuário, inclusive sob movimento reduzido) sem botão de pausa (pedido do usuário). Carrossel e funil ilustrativo removidos.
- Bloco do parceiro fica no topo de `/produtos`; menu "Produtos"; sem item "Parceiro" no menu e no rodapé.
- Saem: faixa de especialidades, pipeline fictício, grade de problemas, blog.
- Base escura; bloco do parceiro claro e roxo.

- Contato: envio por e-mail via Resend (sem banco por enquanto); webhook de CRM segue como alternativa. Publicação: usuário decide depois. Segredos em `.env.local`.

## Tarefas
- [x] Implementação
- [x] lint, typecheck, testes (4/4), build, e2e (8/8, formulário com servidor fictício)
- [x] Conferência no navegador (desktop e 375px)
- [x] Ajustes do retorno do usuário (carrossel, parceiro em /produtos, textos)
- [x] Seções em tela cheia e legibilidade: lint, typecheck, testes (4/4), build, e2e (11/11), conferência a 1440x800

Próximos passos: revisar textos, preencher pendências, atualizar docs antigos e capturas, commit quando pedido.

## Pendências do usuário
Autorização de logo/capturas do parceiro, número de WhatsApp, nomes e fotos do time, logo da Stein.
- Ideia futura: carrossel em "Nossos projetos" quando houver mais produtos.
