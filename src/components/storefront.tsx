'use client'

import { useState } from 'react'
import { ArrowUpRight, Store, X } from 'lucide-react'
import Image from 'next/image'

export function Storefront({ demo }: { demo: { image: string; alt: string; url: string; caption: string } }) {
  const [open, setOpen] = useState(false)
  return <section className="shop-demo shell" id="vitrine" aria-labelledby="shop-title">
    <div className="shop-copy">
      <h2 id="shop-title">A vitrine que o cliente vê</h2>
      <p>{demo.caption} Use dados fictícios. A vitrine abre aqui e funciona separadamente da simulação de caixa.</p>
      <div className="actions">
        <button className="button primary" type="button" aria-expanded={open} aria-controls="shop-content"
          onClick={() => setOpen(!open)}>
          {open ? <><X size={18}/>Fechar vitrine</> : <><Store size={18}/>Experimentar a vitrine</>}
        </button>
        <a className="card-link" target="_blank" rel="noopener noreferrer" href={demo.url}
          data-event="cta_click" data-context="demo-vitrine">Abrir em outra aba <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <div className="shop-screen" id="shop-content">
      {open ? <iframe title="Vitrine de demonstração da confeitaria" src={demo.url}
        referrerPolicy="no-referrer" allow="clipboard-write" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"/>
        : <Image alt={demo.alt} src={demo.image} width={1440} height={900} sizes="(max-width: 900px) 96vw, 55vw"/>}
    </div>
  </section>
}
