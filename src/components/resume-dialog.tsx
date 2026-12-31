import { Download, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { profile } from '../data/profile'
import { useT } from '../i18n/locale'
import { gsap } from '../lib/gsap'
import { useLenis } from '../lib/smooth-scroll'
import { ExternalLink } from './external-link'

type Props = {
  open: boolean
  onClose: () => void
}

/**
 * O currículo sem sair do site: a página aparece inteira para ler,
 * e os botões de baixar e abrir ficam sempre à mão, embaixo no celular.
 */
export function ResumeDialog({ open, onClose }: Props) {
  const t = useT()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const lenis = useLenis()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (open && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
      lenis?.stop()
      if (!reduce) {
        gsap.fromTo(
          panelRef.current,
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, ease: 'expo.out' },
        )
        gsap.fromTo(
          '[data-resume-page]',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.12, ease: 'expo.out' },
        )
      }
    }

    if (!open && dialog.open) {
      const finish = () => {
        dialog.close()
        document.documentElement.style.overflow = ''
        lenis?.start()
      }
      if (reduce) finish()
      else
        gsap.to(panelRef.current, {
          y: 24,
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: finish,
        })
    }
  }, [open, lenis])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-grafite/60 backdrop:backdrop-blur-[2px] md:m-auto md:h-[min(92dvh,62rem)] md:max-w-3xl"
    >
      <div
        ref={panelRef}
        className="flex h-full flex-col overflow-hidden bg-papel md:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-linha px-5 py-4 md:px-7">
          <div>
            <h2 id={titleId} className="text-h3 font-bold">
              {t('Currículo', 'Resume')}
            </h2>
            <p className="mt-0.5 text-small text-grafite-2">
              {t(
                `Uma página, atualizado em ${profile.resume.updated.pt}`,
                `One page, updated in ${profile.resume.updated.en}. Written in Portuguese.`,
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-papel-2"
          >
            <X size={22} aria-hidden="true" />
            <span className="sr-only">{t('Fechar', 'Close')}</span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-papel-2 p-3 md:p-8">
          <img
            data-resume-page
            src={profile.resume.preview}
            width={1588}
            height={2246}
            alt={t(
              'Currículo do Lucas Fabri: desenvolvedor full stack, com experiência na Onlog Express, como freelancer e na Dopster.io, o projeto VetInfo e a formação.',
              'Resume of Lucas Fabri: full stack developer, with experience at Onlog Express, as a freelancer and at Dopster.io, the VetInfo project and education.',
            )}
            loading="lazy"
            decoding="async"
            className="mx-auto w-full max-w-[44rem] rounded-md bg-white shadow-[0_20px_50px_-24px_rgb(30_36_33/0.45)]"
          />
        </div>

        <div className="flex flex-col gap-2 border-t border-linha bg-papel px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-end md:px-7">
          <ExternalLink href={profile.resume.pdf} className="btn btn-ghost">
            {t('Abrir em outra aba', 'Open in a new tab')}
          </ExternalLink>
          <a
            href={profile.resume.pdf}
            download={profile.resume.fileName}
            className="btn btn-primary"
          >
            <Download size={18} aria-hidden="true" />
            {t('Baixar PDF', 'Download PDF')}
          </a>
        </div>
      </div>
    </dialog>
  )
}
