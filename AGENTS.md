# Trabalho no site institucional

Leia o README e o handoff da missão. Edite informações de produto em `src/lib/site.ts` e fundamente alterações no catálogo de evidências. Revise as mudanças em branch dedicada e execute build, lint, typecheck e testes. Preserve alterações de terceiros.

Use dados fictícios em testes. Mantenha segredos no servidor e registre apenas códigos de falha. Merge, publicação, captação real, DNS e infraestrutura exigem autorização específica.

## Padrões transversais de qualidade

- Documentos completos e handoffs: carregar `.agents/skills/document-completeness/SKILL.md` antes de escrever; matriz de cobertura, validação semântica e inspeção visual conforme artefato.
- Toda melhoria solicitada ou descoberta: carregar `.agents/skills/cross-project-improvement/SKILL.md`, avaliar os demais projetos autorizados e registrar aplicabilidade, evidência e ações/pendências. Sem ampliar permissões, sem merge/deploy automático e sem copiar dados privados. Respeitar a governança local; verificações documentais não são novos gates de autorização humana.
- Origem: padrão transversal interno de qualidade documental; revisão independente pendente.

## PR com conflito pode ser fechada automaticamente (decisão do Denis, 01/01/2027)

- PR aberta com status `merge: conflicting` pode ser fechada automaticamente, sem pedir o sim do Denis.
- Ao fechar: manter o branch preservado, registrar no fechamento que o motivo é o conflito e, se o conteúdo útil já tiver sido preservado em outra PR, citar qual.

## Testes locais antes do GitHub Actions (decisão de Denis, 23/12/2026)

1. Antes de cada push, rode localmente as validações que o projeto já tem (lint, tipos, testes, build).
2. Em commits intermediários, escreva `[skip ci]` na mensagem, para o push e a PR não dispararem workflows.
3. Use o GitHub Actions (minutos pagos) só para fechar a auditoria: com o local verde no SHA candidato, faça o commit final sem `[skip ci]` (pode ser vazio).
4. O que não der para rodar localmente é `NOT_RUN` ou `BLOCKED`, nunca `PASS`.
5. Esta regra não muda gates, checks obrigatórios, revisão independente nem quem faz merge.

## Encaminhamento ao QA (decisão do Denis, 01/01/2027)

- Sempre que houver necessidade de revisão independente de requisitos, elaboração de planos de teste ou análise de PRs, encaminhe a demanda ao QA. Informe o tópico e, quando houver, o repositório, a PR e o SHA. Reaproveite a análise existente se o escopo e a versão forem os mesmos.
- O parecer do QA preserva a revisão e o voto próprios dos responsáveis. Não autoriza merge, deploy nem execução fora do escopo aprovado.
