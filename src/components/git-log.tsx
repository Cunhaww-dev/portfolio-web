import { useLayoutEffect, useRef, useState } from 'react'
import { commits, lanes } from '../data/timeline'
import type { Lane } from '../data/timeline'
import { formatMonth, useLocale, useT } from '../i18n/locale'
import type { Text } from '../i18n/locale'
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from '../lib/gsap'
import { ExternalLink } from './external-link'

type Point = { x: number; y: number }
type Geometry = {
  width: number
  height: number
  dots: Point[]
  paths: { lane: Lane; d: string; y0: number; y1: number }[]
}

const laneOrder: Lane[] = ['main', 'freela', 'vetinfo']

/** Ref (como no git log --decorate) que aparece na ponta de cada branch */
const tipRefs: Record<Lane, string> = {
  vetinfo: 'HEAD -> vetinfo',
  freela: 'freela',
  main: 'main',
}

const legend: Record<Lane, Text> = {
  main: { pt: 'carreira e estudo', en: 'career and study' },
  freela: { pt: 'sites para clientes', en: 'websites for clients' },
  vetinfo: { pt: 'o meu produto', en: 'my own product' },
}

/**
 * Trajetória desenhada como um git log --graph.
 * O mais recente fica em cima. A linha da main continua o trilho da home
 * e termina no primeiro commit da carreira.
 */
export function GitLog() {
  const t = useT()
  const { locale } = useLocale()
  const rootRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [geo, setGeo] = useState<Geometry | null>(null)

  // Mede a posição de cada nó e monta as linhas em SVG
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const measure = () => {
      const box = root.getBoundingClientRect()
      const dots = dotRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0 }
        const r = el.getBoundingClientRect()
        return {
          x: r.left - box.left + r.width / 2,
          y: r.top - box.top + r.height / 2,
        }
      })

      const laneX = (lane: Lane) => {
        const i = commits.findIndex((c) => c.lane === lane)
        return dots[i]?.x ?? 0
      }
      const mainX = laneX('main')
      const curve = 22

      const paths: Geometry['paths'] = []
      const lastMain = commits.map((c) => c.lane).lastIndexOf('main')
      paths.push({
        lane: 'main',
        d: `M ${mainX} 0 V ${dots[lastMain].y}`,
        y0: 0,
        y1: dots[lastMain].y,
      })

      for (const lane of laneOrder) {
        if (lane === 'main') continue
        const first = commits.findIndex((c) => c.lane === lane)
        const last = commits.map((c) => c.lane).lastIndexOf(lane)
        const x = laneX(lane)
        const top = dots[first].y
        const bottom = dots[last].y
        const end = bottom + curve * 2
        paths.push({
          lane,
          d: `M ${x} ${top} V ${bottom} C ${x} ${bottom + curve} ${mainX} ${bottom + curve} ${mainX} ${end}`,
          y0: top,
          y1: end,
        })
      }

      setGeo({ width: box.width, height: box.height, dots, paths })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [locale])

  // A linha desenha conforme a leitura: a ponta fica a 75% da tela
  useGSAP(
    () => {
      if (!geo) return
      const root = rootRef.current
      if (!root) return
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: 'none' } })
        root
          .querySelectorAll<SVGPathElement>('path[data-lane]')
          .forEach((path) => {
            const length = path.getTotalLength()
            const y0 = Number(path.dataset.y0)
            const y1 = Number(path.dataset.y1)
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
            })
            tl.to(
              path,
              { strokeDashoffset: 0, duration: Math.max(1, y1 - y0) },
              y0,
            )
          })

        dotRefs.current.forEach((dot, i) => {
          if (!dot) return
          const color = lanes[commits[i].lane].color
          tl.fromTo(
            dot,
            { backgroundColor: '#f2f4f1', scale: 0.85 },
            { backgroundColor: color, scale: 1, duration: 24 },
            geo.dots[i].y - 12,
          )
        })

        tl.set({}, {}, geo.height)

        ScrollTrigger.create({
          trigger: root,
          start: 'top 75%',
          end: 'bottom 75%',
          scrub: 0.5,
          animation: tl,
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef, dependencies: [geo], revertOnUpdate: true },
  )

  return (
    <div ref={rootRef} className="git-log relative">
      {geo && (
        <svg
          className="pointer-events-none absolute inset-0 overflow-visible"
          width={geo.width}
          height={geo.height}
          aria-hidden="true"
        >
          {geo.paths.map((p) => (
            <path
              key={p.lane}
              data-lane={p.lane}
              data-y0={p.y0}
              data-y1={p.y1}
              d={p.d}
              fill="none"
              stroke={lanes[p.lane].color}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      <ul
        aria-label={t('Legenda das branches', 'Branch legend')}
        className="flex flex-wrap gap-x-5 gap-y-2 pb-8 pl-[calc(var(--rail-x)+2*var(--lane-gap)+var(--log-gap))] text-small text-grafite-2"
      >
        {laneOrder.map((lane) => (
          <li key={lane} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[3px] w-5 rounded-full"
              style={{ background: lanes[lane].color }}
            />
            <span className="font-mono text-[0.8125rem] font-semibold text-grafite">
              {lane}
            </span>
            {t(legend[lane])}
          </li>
        ))}
      </ul>

      <ol className="relative">
        {commits.map((commit, i) => {
          const lane = lanes[commit.lane]
          const isTip = commits.findIndex((c) => c.lane === commit.lane) === i
          return (
            <li
              key={`${commit.month}-${commit.title.pt}`}
              className="relative pb-9 pl-[calc(var(--rail-x)+2*var(--lane-gap)+var(--log-gap))] last:pb-2 md:grid md:grid-cols-[7.5rem_1fr] md:gap-6"
            >
              <span
                ref={(el) => {
                  dotRefs.current[i] = el
                }}
                aria-hidden="true"
                className="absolute top-[0.32rem] size-3.5 rounded-full border-[2.5px] bg-papel"
                style={{
                  left: `calc(var(--rail-x) + ${lane.index} * var(--lane-gap) - 0.4375rem)`,
                  borderColor: lane.color,
                  backgroundColor: lane.color,
                }}
              />
              <p className="text-small font-medium text-grafite-2 tabular-nums md:pt-0.5">
                <time dateTime={commit.month}>
                  {formatMonth(commit.month, locale)}
                </time>
              </p>
              <div>
                <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[1.0625rem] font-bold leading-snug md:text-h3">
                  {t(commit.title)}
                  {isTip && (
                    <span
                      className={`ref ${commit.lane === 'vetinfo' ? 'bg-marca text-grafite' : 'border border-linha text-grafite-2'}`}
                    >
                      {tipRefs[commit.lane]}
                    </span>
                  )}
                </h3>
                {commit.body && (
                  <p className="mt-1.5 max-w-[60ch] text-grafite-2">
                    {t(commit.body)}
                  </p>
                )}
                {commit.link && (
                  <ExternalLink
                    href={commit.link.href}
                    className="link-marca mt-2 inline-block font-semibold"
                  >
                    {commit.link.label}
                  </ExternalLink>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
