import { useEffect } from 'react'

/** Atualiza o título e a descrição da aba em cada página */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
  }, [title, description])
}
