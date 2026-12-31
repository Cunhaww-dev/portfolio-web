import { useEffect, useRef } from 'react'
import { profile, whatsappLink } from '../data/profile'
import { useT } from '../i18n/locale'

type Props = {
  open: boolean
  onClose: () => void
  topic?: string
}

/**
 * Aparece só se o formulário não conseguir carregar (rede instável ou um
 * deploy novo no meio da visita). Em vez de quebrar a página, mostra os
 * outros jeitos de falar comigo.
 */
export function ContactFallback({ open, onClose }: Props) {
  const t = useT()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="contato-alternativo"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(100%-2rem,28rem)] rounded-3xl bg-papel p-6 backdrop:bg-grafite/55"
    >
      <h2 id="contato-alternativo" className="text-h3 font-bold">
        {t('O formulário não carregou', 'The form did not load')}
      </h2>
      <p className="mt-3 text-grafite-2">
        {t(
          'Você pode falar comigo por e-mail ou pelo WhatsApp.',
          'You can reach me by email or on WhatsApp.',
        )}
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          {profile.email}
        </a>
        <a
          href={whatsappLink(
            t(
              'Oi, Lucas! Vi o seu portfólio.',
              'Hi Lucas! I saw your portfolio.',
            ),
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          {t('Chamar no WhatsApp', 'Message me on WhatsApp')}
        </a>
        <button type="button" onClick={onClose} className="btn mt-2">
          {t('Fechar', 'Close')}
        </button>
      </div>
    </dialog>
  )
}
