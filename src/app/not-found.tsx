import type { Metadata } from 'next'
import { ButtonLink, Intro } from '@/components/ui'

// Avoids a second "index, follow" tag from the layout next to Next's own noindex.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function NotFound() {
  return <Intro label="Página Indisponível" title="Não encontramos esta página." text="Volte à página inicial para encontrar soluções, projetos e contato."><ButtonLink href="/">Voltar ao início</ButtonLink></Intro>
}
