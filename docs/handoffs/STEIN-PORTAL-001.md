# STEIN-PORTAL-001 · Briefing de implementação e revisão

## Prompt do executor

Evolua o portal em Next.js a partir do PR #9. Preserve as rotas e o catálogo da Stein Technology. Conduza quem chega pelo celular da capa à experiência de produto, com saída comercial verificável. Priorize uma doceria que precisa conferir uma encomenda com sinal. Não exigir cadastro para experimentar.

- Na página do ERP, diferencie o que o cliente vê na vitrine do que a loja confere no balcão. Mantenha uma simulação local disponível se o catálogo externo falhar. Identifique os dados fictícios e preserve a abertura em outra aba.
- Publique na proposta de código apenas a apresentação da consultoria e um exemplo de diagnóstico. Separe rigorosamente o atendimento por convite. Inclua o interesse comercial de ponta a ponta.
- Ofereça WhatsApp comercial quando configurado. Quando a entrega automática estiver indisponível, permita preparar uma mensagem e indique quem ainda deve enviá-la. Nunca confirme um lead sem recibo. Não incluir conteúdo digitado pelo visitante na telemetria.
- Use texto original, respostas concretas, links internos, títulos, canonical e sitemap. Respeite o bloqueio de indexação de previews e da minuta de privacidade. Não prometer resultados de busca.
- Validar em 375, 768 e 1440 px, formulário com e sem canal, falha e sucesso simulados, acessibilidade por teclado, páginas de outros produtos, CSP e HTML lido sem JavaScript. Entregar somente PR em rascunho, sem ativar serviços, enviar dados, alterar o ambiente ou publicar em produção.

## Prompt do auditor independente

Confira o diff contra a revisão exata da base e, separadamente, o resultado combinado com a main. Confirme os itens acima com arquivo, linha ou teste, versão e resultado. Tente provocar confirmação sem recibo, perda do interesse comercial, abertura de destino inválido, exposição de contato privado e navegação móvel bloqueada. Compare o que a página promete com o catálogo. Reproduza a simulação e verifique as regras de indexação no host oficial e no preview. Distinguir teste reproduzido, evidência do autor, teste pendente e operação real. Devolver achados por gravidade e decisão. Não alterar o repositório nem habilitar produção.

## Cobertura e limites da entrega

| Pedido | Implementação | Conferência |
|---|---|---|
| Portal e navegação | A capa leva a /produtos/erp-food-control#vitrine. Menu e rodapé incluem /consultoria. | Links, carregamento direto e menu móvel |
| Experiência do ERP | Vitrine opcional em /demos/vitrine e pedido fictício de R$ 79,90 com sinal de R$ 39,95, identificado como fluxo em desenvolvimento | Inserção do iframe por clique, fechamento, recomeço, saldo e pedido completo em cinco datas simuladas e prazo que vence com o pedido aberto |
| Consultoria | Roteiro de 30 + 30 minutos e exemplo de retorno de uma cotação | Interesse consultoria na URL, formulário e adaptador de e-mail |
| Conversa comercial | COMMERCIAL_WHATSAPP aceita DDD brasileiro ou número internacional com +. O contato pode ser preparado sem o serviço de entrega | Validar número com o responsável. Prévia com dados fictícios, sem mensagens reais |
| Busca e respostas de IA | Texto de serviço e perguntas com respostas em HTML, canonical, JSON-LD e 11 URLs no sitemap | Conferir HTML da versão publicada e Search Console após autorização |

A vitrine não tem data fixa: calcula os dias de retirada a partir de hoje. Ao enviar, ao copiar e a cada 30 segundos ela refaz a lista e pede outro dia se o prazo do escolhido terminou. O conteúdo fica em src/demos/vitrine.html. Ao mudar o visual, refazer a imagem public/media/erp-food-control-vitrine.webp. O exemplo de balcão é uma simulação independente. O cadastro e o atendimento por convite permanecem fora deste projeto.

## Validação e publicação futura

1. Executar build, typecheck, lint, testes unitários e Playwright. Quando o executor tsx não puder criar o socket, usar node --import tsx --test tests/*.test.ts. Para o teste com canal simulado, iniciar uma segunda instância local com dados fictícios de envio e COMMERCIAL_WHATSAPP fictício. Apontar QA_ENABLED_URL a ela. Interceptar o envio.
2. Gerar o build com CONTEXT=production e COMMERCIAL_WHATSAPP fictício e iniciar sem CONTEXT, com o mesmo COMMERCIAL_WHATSAPP, para simular a função Netlify. Sem canal comercial, esse build deve falhar. Definir QA_NETLIFY_PORT com a porta dessa instância local para incluir a prova no Playwright. Consultar as 11 rotas do sitemap com Host steintechnology.com.br. Esperar index, follow e uma canonical por URL. Repetir com alias e preview, esperando noindex. A minuta de privacidade permanece noindex. SITE_INDEXABLE=false deve prevalecer. Não incluir segredos na configuração de build.
3. Na publicação aprovada, conferir no provedor SITE_URL e SITE_INDEXABLE, o destino do contato, as permissões de ambiente e a proteção de abuso. Verificar a entrega real apenas com autorização e caixa controlada. Até lá o botão de copiar é uma alternativa manual, sem confirmação de envio pelo portal.
4. Verificar o HTML servido, os cabeçalhos e a inspeção de URL no Search Console. Enviar o sitemap e acompanhar impressões, cliques, CTR e consultas por página. Registrar a data da mudança antes de comparar períodos. Não inferir posição a partir dos testes locais.
5. Reversão, da mais nova para a mais antiga: a correção de canal, vitrine e catálogo, depois 71b188c e 5613872. Reverter só 5613872 gera conflito. Se houver problema de indexação, avaliar separadamente a política de ambiente.

## Aplicabilidade

As quatro páginas de produto compartilham dados estruturados e navegação. O roteiro de encomenda e a vitrine são exclusivos do Food Control. Os demais produtos continuam no modelo genérico. O parceiro mantém seu próprio destino. Não houve alteração de aplicações operacionais ou de contratos de acesso.
