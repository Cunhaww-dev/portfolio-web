import { zodResolver } from '@hookform/resolvers/zod'
import { Check, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { profile } from '../data/profile'
import { gsap } from '../lib/gsap'
import { useLenis } from '../lib/smooth-scroll'
import { formatPhoneBR } from '../utils/phone'

export const topics = {
  vaga: 'Vaga ou proposta de trabalho',
  site: 'Site para o meu negócio',
  outro: 'Outro assunto',
} as const

export type Topic = keyof typeof topics

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Escreva o seu nome, com pelo menos 3 letras.'),
  email: z
    .string()
    .trim()
    .email('Confira o e-mail. Ele precisa ter @ e domínio.'),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === '' || [10, 11].includes(v.replace(/\D/g, '').length),
      'O telefone precisa ter DDD e 8 ou 9 dígitos.',
    ),
  topic: z.enum(['vaga', 'site', 'outro']),
  message: z
    .string()
    .trim()
    .min(10, 'Conte um pouco mais. A mensagem precisa de 10 letras ou mais.'),
})

type FormValues = z.infer<typeof schema>

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwvlkqb'

type Props = {
  open: boolean
  topic: Topic
  onClose: () => void
}

export function ContactDialog({ open, topic, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const lenis = useLenis()
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle')

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '', topic, message: '' },
  })

  // Abre e fecha o <dialog> nativo: ele já cuida do foco e da tecla Esc
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      setValue('topic', topic)
      setStatus('idle')
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
      lenis?.stop()
      gsap.fromTo(
        panelRef.current,
        { y: 28, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.45, ease: 'expo.out' },
      )
    }

    if (!open && dialog.open) {
      gsap.to(panelRef.current, {
        y: 20,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          dialog.close()
          document.documentElement.style.overflow = ''
          lenis?.start()
        },
      })
    }
  }, [open, topic, setValue, lenis])

  async function onSubmit(data: FormValues) {
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone.replace(/\D/g, ''),
          topic: topics[data.topic],
          message: data.message,
          _replyto: data.email,
          _subject: `Contato pelo portfólio: ${topics[data.topic]}`,
        }),
      })
      if (!res.ok) throw new Error(`Formspree respondeu ${res.status}`)
      reset({ name: '', email: '', phone: '', topic: data.topic, message: '' })
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  const field =
    'mt-1.5 w-full rounded-xl border border-linha bg-white px-3.5 py-3 text-grafite placeholder:text-grafite-2/60 focus:border-grafite focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:border-red-700'
  const label = 'block text-small font-semibold text-grafite'
  const errorText = 'mt-1.5 text-small text-red-800'

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // Clique fora do painel fecha
        if (event.target === dialogRef.current) onClose()
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-grafite/55 backdrop:backdrop-blur-[2px] sm:m-auto sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:max-w-lg"
    >
      <div
        ref={panelRef}
        className="relative flex min-h-full flex-col bg-papel px-5 pt-5 pb-8 sm:min-h-0 sm:rounded-3xl sm:px-8 sm:pt-7"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-h3 font-bold">
            Mandar uma mensagem
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-papel-2"
          >
            <X size={22} aria-hidden="true" />
            <span className="sr-only">Fechar</span>
          </button>
        </div>

        {status === 'sent' ? (
          <div
            className="flex flex-1 flex-col justify-center py-10"
            role="status"
          >
            <span className="grid size-12 place-items-center rounded-full bg-musgo text-papel">
              <Check size={24} aria-hidden="true" />
            </span>
            <p className="mt-5 text-lead font-semibold">Mensagem enviada.</p>
            <p className="mt-2 text-grafite-2">
              Eu respondo no e-mail que você deixou. Se for urgente, me chame no
              WhatsApp.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-primary mt-8 self-start"
            >
              Fechar
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-6 flex flex-col gap-5"
          >
            <div>
              <label htmlFor="c-topic" className={label}>
                Assunto
              </label>
              <select id="c-topic" {...register('topic')} className={field}>
                {Object.entries(topics).map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="c-name" className={label}>
                Nome
              </label>
              <input
                id="c-name"
                autoComplete="name"
                {...register('name')}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'c-name-error' : undefined}
                className={field}
              />
              {errors.name && (
                <p id="c-name-error" className={errorText}>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="c-email" className={label}>
                E-mail
              </label>
              <input
                id="c-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="voce@empresa.com.br"
                {...register('email')}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'c-email-error' : undefined}
                className={field}
              />
              {errors.email && (
                <p id="c-email-error" className={errorText}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="c-phone" className={label}>
                WhatsApp{' '}
                <span className="font-normal text-grafite-2">(opcional)</span>
              </label>
              <Controller
                control={control}
                name="phone"
                render={({ field: { value, onChange, onBlur, ref } }) => (
                  <input
                    id="c-phone"
                    ref={ref}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="(11) 91234-5678"
                    maxLength={15}
                    value={formatPhoneBR(value)}
                    onBlur={onBlur}
                    onChange={(event) =>
                      onChange(event.target.value.replace(/\D/g, ''))
                    }
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={
                      errors.phone ? 'c-phone-error' : undefined
                    }
                    className={field}
                  />
                )}
              />
              {errors.phone && (
                <p id="c-phone-error" className={errorText}>
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="c-message" className={label}>
                Mensagem
              </label>
              <textarea
                id="c-message"
                rows={5}
                {...register('message')}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={
                  errors.message ? 'c-message-error' : undefined
                }
                className={`${field} resize-y`}
              />
              {errors.message && (
                <p id="c-message-error" className={errorText}>
                  {errors.message.message}
                </p>
              )}
            </div>

            {status === 'error' && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-4 text-small text-red-900"
              >
                A mensagem não foi enviada. Tente de novo ou escreva direto para{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold underline"
                >
                  {profile.email}
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary mt-1 w-full disabled:cursor-progress disabled:opacity-70 sm:w-auto sm:self-start"
            >
              {isSubmitting ? 'Enviando a mensagem' : 'Enviar mensagem'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}
