import { useState } from 'react'

export function CodeOutput({ declaration }) {
  const [message, setMessage] = useState(null)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(declaration)
      setMessage('CSS copiado al portapapeles.')
    } catch {
      setMessage('No se pudo copiar. Seleccione el código y cópielo manualmente.')
    }
  }

  return (
    <>
      <code>{declaration}</code>
      <button type='button' onClick={handleCopy}>Copiar CSS</button>
      <p aria-live='polite'>{message}</p>
    </>
  )
}