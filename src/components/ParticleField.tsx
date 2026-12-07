import { useEffect, useRef } from 'react'
import { createParticleField } from '../particles/engine'
import type { ParticleFieldHandle } from '../particles/engine'

export default function ParticleField({ text }: { text: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false
    let field: ParticleFieldHandle | undefined
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    document.fonts.load('200px "Instrument Serif"').then(() => {
      if (cancelled) return
      field = createParticleField(canvas, { text, reducedMotion })
    })

    return () => {
      cancelled = true
      field?.destroy()
    }
  }, [text])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  )
}