import {
  createContext,
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import type { Topic } from '../components/contact-dialog'
import { ContactFallback } from '../components/contact-fallback'
import { ResumeDialog } from '../components/resume-dialog'

// O formulário (zod e react-hook-form) só carrega quando faz falta
const loadDialog = () => import('../components/contact-dialog')
const ContactDialog = lazy(() =>
  loadDialog()
    .then((m) => ({ default: m.ContactDialog }))
    .catch(() => ({ default: ContactFallback })),
)

type ContactContextValue = {
  openContact: (topic?: Topic) => void
  openResume: () => void
}

const ContactContext = createContext<ContactContextValue | undefined>(undefined)

export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [topic, setTopic] = useState<Topic>('vaga')
  const [resumeOpen, setResumeOpen] = useState(false)

  // Adianta o download quando o navegador fica livre
  useEffect(() => {
    const idle =
      window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 2500))
    idle(() => {
      loadDialog().catch(() => {})
    })
  }, [])

  const openContact = useCallback((next: Topic = 'vaga') => {
    setTopic(next)
    setMounted(true)
    setOpen(true)
  }, [])

  const openResume = useCallback(() => setResumeOpen(true), [])

  return (
    <ContactContext value={{ openContact, openResume }}>
      {children}
      {mounted && (
        <Suspense fallback={null}>
          <ContactDialog
            open={open}
            topic={topic}
            onClose={() => setOpen(false)}
          />
        </Suspense>
      )}
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </ContactContext>
  )
}

export function useContact() {
  const ctx = useContext(ContactContext)
  if (!ctx)
    throw new Error('useContact precisa estar dentro do ContactProvider')
  return ctx
}
