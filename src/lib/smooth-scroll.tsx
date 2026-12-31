import Lenis from 'lenis'
import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { gsap, ScrollTrigger } from './gsap'

const LenisContext = createContext<Lenis | null>(null)

/**
 * Rolagem suave só no computador (mouse ou trackpad).
 * No celular a rolagem nativa já é boa, e com "menos movimento" fica desligada.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(pointer: fine)')
    if (reduce.matches || !fine.matches) return

    const instance = new Lenis({ lerp: 0.11, wheelMultiplier: 1 })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)

    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext value={lenis}>{children}</LenisContext>
}

export function useLenis() {
  return useContext(LenisContext)
}
