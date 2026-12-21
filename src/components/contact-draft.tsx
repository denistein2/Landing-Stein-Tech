'use client'

import { Copy, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { interests } from '@/lib/site'

export function ContactDraft({ interest, number }: { interest: string; number?: string }) {
  const [slug, setSlug] = useState(interest)
  const [detail, setDetail] = useState('')
  const [status, setStatus] = useState('')
  const subject = interests.find(item => item.slug === slug)?.name
  const text = 'Olá, Stein! ' + (subject ? 'Meu interesse é ' + subject + '.' : 'Quero conversar sobre minha empresa.') +
    (detail.trim() ? '\n' + detail.trim() : '')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Mensagem copiada. Cole e envie na conversa com a Stein.')
    } catch {
      setStatus('Selecione o texto acima e copie manualmente.')
    }
  }

  return <section className="form-panel draft" aria-label="Preparar contato">
    <h2>Prepare sua mensagem</h2>
    <p className="form-copy">O envio automático está indisponível. {number
      ? 'Revise o texto e confirme o envio no WhatsApp da Stein.'
      : 'Se você já conversa com a Stein, abra o WhatsApp e escolha essa conversa. Também pode copiar o texto para outro canal.'}</p>
    <label className="field">Solução de interesse
      <select value={slug} onChange={e => { setSlug(e.target.value); setStatus('') }}>
        <option value="">Selecione</option>
        {interests.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
      </select>
    </label>
    <label className="field">Qual é a sua dificuldade? (opcional)
      <textarea maxLength={400} placeholder="Ex. Conferir o saldo na retirada de uma encomenda"
        value={detail} onChange={e => { setDetail(e.target.value); setStatus('') }}/>
    </label>
    <p className="form-copy">Evite dados pessoais. Ao abrir o WhatsApp, o texto abaixo será compartilhado com o aplicativo.</p>
    <p className="draft-text">{text}</p>
    <div className="actions">
      <a className="button commercial" data-event="whatsapp_click" data-context={slug || 'contato'}
        href={'https://wa.me/' + (number || '') + '?text=' + encodeURIComponent(text)}
        rel="noopener noreferrer" target="_blank">
        <MessageCircle size={18} aria-hidden="true"/>{number ? 'Abrir WhatsApp da Stein' : 'Escolher contato no WhatsApp'}
      </a>
      <button type="button" className="button secondary" onClick={copy}><Copy size={16}/>Copiar mensagem</button>
    </div>
    <p className="form-message" role="status">{status}</p>
  </section>
}
