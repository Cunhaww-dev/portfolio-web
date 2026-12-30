import { useRef } from 'react'
import type { Site } from '../data/projects'
import { MOTION_OK, gsap, useGSAP } from '../lib/gsap'

type DesktopShotProps = {
  site: Site
  sizes: string
  className?: string
  eager?: boolean
}

/** Print da primeira dobra do site no computador */
export function DesktopShot({
  site,
  sizes,
  className = '',
  eager,
}: DesktopShotProps) {
  return (
    <div className={`shot ${className}`}>
      <img
        src={site.shots.desktopSmall}
        srcSet={`${site.shots.desktopSmall} 800w, ${site.shots.desktop} 1600w`}
        sizes={sizes}
        width={1600}
        height={1000}
        alt={`Primeira tela do site ${site.name} no computador`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}

type PhoneScrollProps = {
  site: Site
  /** Elemento que controla a rolagem. Sem ele, usa o próprio celular */
  triggerRef?: React.RefObject<HTMLElement | null>
  className?: string
}

/**
 * Um celular com o site inteiro dentro. Conforme a página rola,
 * a tela do celular rola junto e mostra o site de cima a baixo.
 * Com "menos movimento", a pessoa rola a tela do celular com o dedo.
 */
export function PhoneScroll({
  site,
  triggerRef,
  className = '',
}: PhoneScrollProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const img = imgRef.current
        const screen = img?.parentElement
        if (!img || !screen) return
        gsap.fromTo(
          img,
          { y: 0 },
          {
            y: () => -(img.offsetHeight - screen.clientHeight),
            ease: 'none',
            scrollTrigger: {
              trigger: triggerRef?.current ?? frameRef.current,
              start: 'top 75%',
              end: 'bottom 25%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: frameRef },
  )

  return (
    <div ref={frameRef} className={`phone ${className}`}>
      <div
        className="phone-screen"
        role="region"
        tabIndex={0}
        aria-label={`Site ${site.name} no celular`}
      >
        <img
          ref={imgRef}
          src={site.shots.mobileFull}
          width={600}
          height={5538}
          alt={`Página do site ${site.name} no celular, do topo até o meio`}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}
