# CLAUDE.md — Landing Stein Tech

(Auditoria da V1) Leia `AGENTS.md`, `docs/handoffs/STEIN-WEBSITE-001.md` e `docs/evidence/QUALITY_GATES.md`. Compare o diff com a base indicada no handoff e reproduza os testes com dados fictícios. Revise o catálogo por fonte, o fluxo de falha/recibo, acessibilidade e os gates de publicação.

## PR com conflito pode ser fechada automaticamente (decisão do Denis, 01/01/2027)

- PR aberta com status `merge: conflicting` pode ser fechada automaticamente, sem pedir o sim do Denis.
- Ao fechar: manter o branch preservado, registrar no fechamento que o motivo é o conflito e, se o conteúdo útil já tiver sido preservado em outra PR, citar qual.

## Encaminhamento ao QA (decisão do Denis, 01/01/2027)

- Sempre que houver necessidade de revisão independente de requisitos, elaboração de planos de teste ou análise de PRs, encaminhe a demanda ao QA. Informe o tópico e, quando houver, o repositório, a PR e o SHA. Reaproveite a análise existente se o escopo e a versão forem os mesmos.
- O parecer do QA preserva a revisão e o voto próprios dos responsáveis. Não autoriza merge, deploy nem execução fora do escopo aprovado.

## Regras de trabalho

Siga [os fluxos de correção de falhas (§ 4.1) e distribuição de mudanças (§ 4.3)](AGENTS.md). Mantenha as regras específicas deste guia.
