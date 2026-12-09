import { ButtonLink, Eyebrow } from '@/components/ui'
import { contactHref } from '@/lib/site'
import { AnalystDoodle, BuilderDoodle, EngineerDoodle, OperatorDoodle, OrchestratorDoodle } from './skills'

const skills = [
  { id: '01-analyze', name: 'Análise', text: 'Lê o contexto, organiza os dados e aponta onde o processo trava.', Doodle: AnalystDoodle },
  { id: '02-build', name: 'Construção', text: 'Monta a solução em blocos reutilizáveis, com escopo claro.', Doodle: BuilderDoodle },
  { id: '03-engineer', name: 'Engenharia', text: 'Integra sistemas e automações, com revisão humana onde importa.', Doodle: EngineerDoodle },
  { id: '04-operate', name: 'Operação', text: 'Coloca para rodar, monitora e mantém o fluxo estável.', Doodle: OperatorDoodle },
  { id: '05-orchestrate', name: 'Orquestração', text: 'Coordena skills e etapas dentro do workspace versionado.', Doodle: OrchestratorDoodle },
]

/** Seção “skills + MWP”. A variante compacta entra na home; a completa, em produtos. */
export function SkillsSection({ variant = 'full' }: { variant?: 'full' | 'compact' }) {
  const compact = variant === 'compact'
  return (
    <section className={'section skills-section' + (compact ? ' skills-compact' : '')} aria-labelledby="skills-title">
      <div className="shell skills-inner">
        <div className="skills-head">
          <Eyebrow>Skills + MWP</Eyebrow>
          <h2 id="skills-title">Transformamos rotinas em skills e automações confiáveis.</h2>
          <p className="skills-lead">
            Em vez de automações soltas, organizamos o trabalho em skills reutilizáveis dentro de um
            workspace versionado — o Model Workspace Protocol (MWP): pastas numeradas, arquivos Markdown e
            scripts locais, seguindo as diretrizes de skills da Anthropic.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map(({ id, name, text, Doodle }) => (
            <article className="skill-card" key={id}>
              <span className="skill-index">{id}</span>
              <Doodle/>
              <h3>{name}</h3>
              {!compact && <p>{text}</p>}
            </article>
          ))}
        </div>

        {!compact && (
          <div className="skills-stats" aria-label="Números do modelo">
            <div><strong>05</strong><span>skills reutilizáveis</span></div>
            <div><strong>01</strong><span>workspace versionado</span></div>
            <div><strong>100%</strong><span>rastreável em Markdown</span></div>
          </div>
        )}

        <div className="skills-actions">
          {compact
            ? <ButtonLink href="/produtos">Conhecer o modelo de trabalho</ButtonLink>
            : <><ButtonLink href={contactHref()}>Falar sobre seu processo</ButtonLink><ButtonLink href="/produtos" variant="secondary">Ver produtos</ButtonLink></>}
        </div>
      </div>
    </section>
  )
}
