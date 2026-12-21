import { Timer, ListChecks } from 'lucide-react'
import { PageEvents } from '@/components/telemetry'
import { ButtonLink, Eyebrow, WhatsAppLink } from '@/components/ui'
import { Questions, ServiceData } from '@/components/landing'
import { consultation, contactHref } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

const path = '/consultoria'
const description = 'Consultoria de IA para pequenos negócios. Em uma conversa remota, mapeamos seu atendimento e definimos um primeiro teste de automação com a equipe.'
export const metadata = createMetadata('Consultoria de IA para pequenos negócios', description, path)

export default function Page() {
  return <>
    <PageEvents path={path}/>
    <ServiceData name={consultation.name} path={path} description={description}/>
    <section className="shell landing-split">
      <div>
        <Eyebrow>Consultoria de IA</Eyebrow>
        <h1>Onde sua equipe perde tempo?</h1>
        <p>Em uma hora de consultoria remota, vamos acompanhar um atendimento do início ao fim e escolher uma tarefa para testar com inteligência artificial.</p>
        <div className="actions">
          <ButtonLink href={contactHref(consultation.slug)}>Solicitar uma conversa</ButtonLink>
          <WhatsAppLink interest={consultation.slug}/>
        </div>
      </div>
      <aside className="agenda">
        <Eyebrow>Roteiro da sessão</Eyebrow>
        <div><Timer aria-hidden="true"/><div><strong>Primeiros 30 minutos</strong><h2>Entender a rotina</h2>
          <p>Onde chegam os pedidos? Quem responde? Em que momento a conversa fica parada?</p></div></div>
        <div><ListChecks aria-hidden="true"/><div><strong>Próximos 30 minutos</strong><h2>Desenhar um teste</h2>
          <p>Definimos quem revisa a resposta e como medir se o trabalho ficou mais rápido.</p></div></div>
      </aside>
    </section>
    <section className="shell scenario">
      <Eyebrow>Exemplo de diagnóstico</Eyebrow>
      <h2>Uma cotação esquecida no WhatsApp</h2>
      <p>Uma loja recebe pedidos de orçamento e perde o fio da conversa quando troca o atendente. O primeiro passo é registrar quem ficou responsável pelo retorno. Depois, a equipe pode testar a IA para resumir o pedido e sugerir uma resposta.</p>
      <p>Para avaliar o teste, compare o tempo até a primeira resposta e quantas cotações ficaram sem retorno antes e depois da mudança.</p>
    </section>
    <Questions items={[
      ['O que preciso preparar?', 'Escolha uma tarefa repetitiva e descreva um exemplo sem nomes, telefones ou dados de clientes.'],
      ['Preciso contratar uma plataforma?', 'A conversa começa pelas ferramentas que você já usa. Implantação de software e contratação de serviços são decisões separadas.'],
      ['Como acesso minha ficha?', 'A ficha é individual. Use o convite enviado pelo consultor ou peça um novo link diretamente a ele.'],
    ]}/>
  </>
}
