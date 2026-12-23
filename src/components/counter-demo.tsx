'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw, ReceiptText } from 'lucide-react'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const steps = [
  { title: 'Encomenda', action: 'Conferir preparo', note: 'A cliente reservou um pudim e pagou metade do valor.' },
  { title: 'Produção', action: 'Ir para o caixa', note: 'A equipe confere o pedido e separa o pudim para retirada.' },
  { title: 'Caixa', action: 'Simular recebimento', note: 'O sinal já entrou. A loja só precisa cobrar o saldo.' },
  { title: 'Saldo quitado', action: 'Simular retirada', note: 'O saldo está zerado. Agora a equipe pode entregar o pedido.' },
  { title: 'Retirado', action: 'Recomeçar', note: 'Pedido entregue e conta encerrada. Nenhum pagamento foi realizado.' },
]

export function CounterDemo() {
  const [step, setStep] = useState(0)
  const current = steps[step]
  const total = 7990
  const deposit = 3995
  const balance = step >= 3 ? 0 : total - deposit
  const last = step === steps.length - 1
  return <section className="ticket" aria-label="Simulação de uma encomenda">
    <div className="ticket-top"><ReceiptText size={22} aria-hidden="true"/>Pedido #042 <span>Simulação</span></div>
    <div className="ticket-lines" aria-live="polite" aria-atomic="true">
      <h2>{current.title}</h2>
      <p>{current.note}</p>
      <dl>
        <div><dt>1 × Pudim tradicional</dt><dd>{money.format(total / 100)}</dd></div>
        <div><dt>Sinal recebido</dt><dd>{money.format(deposit / 100)}</dd></div>
        <div><dt>{balance ? 'Falta receber' : 'Saldo'}</dt><dd>{money.format(balance / 100)}</dd></div>
      </dl>
    </div>
    <div className="ticket-buttons">
      <button type="button" disabled={!step} onClick={() => setStep(step - 1)}>Voltar</button>
      <button type="button" onClick={() => setStep(last ? 0 : step + 1)}>{current.action}
        {last ? <RotateCcw size={16}/> : step === 3 ? <CheckCircle2 size={16}/> : <ArrowRight size={16}/>}
      </button>
    </div>
    <p className="ticket-note">Encomenda com sinal está em desenvolvimento no ERP. Este exemplo não registra pagamentos.</p>
  </section>
}
