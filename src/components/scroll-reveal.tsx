'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const targets = [
  '.section-head', '.partner-grid > *', '.product-card', '.steps li', '.process > div:first-child',
  '.contact-grid > *', '.info-card', '.team-card', '.partner', '.product-shot', '.conversion', '.doodle',
].join(',')

// Faz as seções subirem e aparecerem ao entrar na tela. Só esconde o que ainda está abaixo da dobra,
// então nada pisca no carregamento; sem JS tudo fica visível. Com movimento reduzido, só esmaece (ver CSS).
export function ScrollReveal() {
  const pathname = usePathname()
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const show = (element: Element) => {
      element.classList.add('is-visible')
      observer.unobserve(element)
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) show(entry.target)
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    // Um pulo direto para uma âncora pode passar por cima de uma seção sem que ela cruze a tela.
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        for (const element of document.querySelectorAll('.reveal:not(.is-visible)')) {
          if (element.getBoundingClientRect().bottom < 0) show(element)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    const elements = Array.from(document.querySelectorAll<HTMLElement>(targets))
    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) continue
      const siblings = element.parentElement ? Array.from(element.parentElement.children) : []
      element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element), 4) * 90}ms`)
      element.classList.add('reveal')
      observer.observe(element)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      observer.disconnect()
      for (const element of elements) element.classList.remove('reveal', 'is-visible')
    }
  }, [pathname])
  return null
}
