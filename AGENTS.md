# Trabalho no site institucional

Leia o README e o handoff da missão. Edite informações de produto em `src/lib/site.ts` e fundamente alterações no catálogo de evidências. Revise as mudanças em branch dedicada e execute build, lint, typecheck e testes. Preserve alterações de terceiros.

Use dados fictícios em testes. Mantenha segredos no servidor e registre apenas códigos de falha. Merge, publicação, captação real, DNS e infraestrutura exigem autorização específica.

## Padrões transversais de qualidade

- Documentos completos e handoffs: carregar `.agents/skills/document-completeness/SKILL.md` antes de escrever; matriz de cobertura, validação semântica e inspeção visual conforme artefato.
- Toda melhoria solicitada ou descoberta: carregar `.agents/skills/cross-project-improvement/SKILL.md`, avaliar os demais projetos autorizados e registrar aplicabilidade, evidência e ações/pendências. Sem ampliar permissões, sem merge/deploy automático e sem copiar dados privados. Respeitar a governança local; verificações documentais não são novos gates de autorização humana.
- Origem: padrão transversal interno de qualidade documental; revisão independente pendente.

## Local Quality Gate
Antes de consumir minutos do CI oficial em mudanças técnicas, consultar `.agents/skills/bateria-ci-local/SKILL.md` e executar validações locais aplicáveis no SHA candidato. Declarar bloqueios e preservar os gates existentes. Sem alteração de workflow ou publicação automática.
