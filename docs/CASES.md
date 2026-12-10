# Sites entregues (cases)

A seção "Sites entregues" da home lista sites que a Stein Technology fez para clientes. Os dados ficam em `src/lib/cases.ts`.

## Regra de publicação

Um case só aparece no site quando as duas condições abaixo são verdadeiras. Só então o campo `authorized` vira `true`:

1. o cliente autorizou aparecer com nome, link e captura;
2. o link está no ar e foi conferido.

Enquanto nenhum case estiver autorizado, a seção não aparece. A home fica igual à da PR #2.

## Situação em 09/12/2026

| Case | Link | Fonte da entrega | Link conferido | Autorização do cliente |
|---|---|---|---|---|
| HR Colchões | https://hrcolchoes.com | Repositório `denistein2/hr-sleep-sanctuary`; projeto `hr-sleep-sanctuary` na Vercel do Denis, com os domínios hrcolchoes.com e www.hrcolchoes.com | Sim, 09/12/2026: título "HR Colchões — Tecnologia Eko'7 para Sono Reparador \| Porto Alegre" | Pendente |
| Luciano Laini Advocacia | https://lucianoadv.steintechnology.com.br | Repositório `denistein2/luciano-advocacy-landing`; projeto `luciano-advocacy-landing` na Vercel do Denis, com esse domínio | **Não**: o endereço não respondeu na conferência automática. Confirmar no navegador | Pendente |

## Ficaram de fora

- **Estadia Portuguesa** (estadiaportuguesa.com.br): o site no ar hoje diz "Powered by Rede Estadia" e tem título diferente do repositório `lar-digital-vida`. Não dá para afirmar que é a versão feita pela Stein Technology.
- **Help Soluções V2**: em homologação para aprovação comercial da Help, conforme o README do repositório `help`.

## Capturas

As imagens em `public/media/cases/` foram tiradas em 1440 × 900 do build local de cada repositório:

- HR Colchões: seção de catálogo, com o aviso de cookies recusado. O vídeo do topo vem do YouTube e não carrega no ambiente de teste, por isso a captura mostra o catálogo.
- Luciano: topo da página. Sem acesso à internet no teste, as fontes externas podem aparecer com a fonte reserva.

Ao autorizar um case, troque a captura por uma do site no ar, se preferir.
