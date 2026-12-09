'use client'

import { useEffect, useRef } from 'react'

// Vídeo: Mixkit, item 1728 (Mixkit Stock Video Free License).
// Toca automaticamente e sem controles, por decisão do time.
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const element = video.current
    if (!element) return
    // O atributo muted precisa estar aplicado antes do play para o navegador permitir o autoplay.
    element.muted = true
    element.play().catch(() => {})
  }, [])

  return <>
    <video ref={video} className="hero-video" src="/media/hero-code.mp4" autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}/>
    <div className="hero-shade" aria-hidden="true"/>
  </>
}
