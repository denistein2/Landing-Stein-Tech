import { Bot, Boxes, Cable, ChartColumn, Users, Workflow } from 'lucide-react'
import { Conversion, Intro } from '@/components/ui'
import { FluxoDoodle } from '@/components/doodles'
import { PageEvents } from '@/components/telemetry'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Software, integração de sistemas e automação para melhorar vendas, atendimento e eficiência operacional.'
export const metadata = createMetadata('Soluções empresariais', description, '/solucoes')

const solutions = [
  { icon: Users, title: 'Vendas e relacionamento', text: 'Leads organizados do primeiro contato ao fechamento.',
    example: 'O lead do Instagram entra no CRM, vai para o vendedor certo e recebe a primeira mensagem no WhatsApp na hora.' },
  { icon: Boxes, title: 'Operação e gestão', text: 'Estoque, pedidos e atendimento com controle e visibilidade.',
    example: 'Painel de estoque que avisa quando um insumo está acabando e já monta o pedido ao fornecedor.' },
  { icon: Workflow, title: 'Automação de processos', text: 'Menos tarefa repetitiva, com revisão humana onde importa.',
    example: 'Notas fiscais lidas do e-mail e lançadas no financeiro; só as divergências vão para alguém revisar.' },
  { icon: Cable, title: 'Integração de sistemas', text: 'Suas ferramentas conversando, sem planilha no meio.',
    example: 'Venda fechada no CRM vira pedido no ERP e cobrança no gateway de pagamento, sem digitar de novo.' },
  { icon: ChartColumn, title: 'Indicadores empresariais', text: 'Os números certos para decidir prioridades.',
    example: 'Resumo diário no celular com faturamento, ticket médio e conversão por vendedor.' },
  { icon: Bot, title: 'Inteligência artificial', text: 'IA aplicada a uma tarefa concreta, com revisão.',
    example: 'Assistente no WhatsApp que tira dúvidas, agenda atendimentos e passa os casos complexos para a equipe.' },
]

export default function Page() {
  return <><PageEvents path="/solucoes"/><Intro label="Soluções" title="Tecnologia para a sua operação." text={description}/>
    <section className="shell inner-content info-grid" aria-label="Áreas de atuação">{solutions.map(({ icon: Icon, title, text, example }) => <article className="info-card solution-card" key={title}><span className="product-icon" aria-hidden="true"><Icon size={22}/></span><h2>{title}</h2><p>{text}</p><div className="solution-example"><span>Exemplo</span><p>{example}</p></div></article>)}</section>
      <section className="shell inner-content"><FluxoDoodle/></section>
      <Conversion/>
  </>
}
