export type Point = { x: number; y: number }

type SampleOptions = {
  text: string
  width: number
  height: number
  centerX: number
  centerY: number
  maxWidth: number
  maxPoints: number
}

export function sampleText(options: SampleOptions): Point[] {
  const { text, width, height, centerX, centerY, maxWidth, maxPoints } = options

  const off = document.createElement('canvas')
  off.width = width
  off.height = height
  const ctx = off.getContext('2d', { willReadFrequently: true })
  if (!ctx) return []

  const font = (size: number) => `${size}px "Instrument Serif", serif`

  let size = height * 0.7
  ctx.font = font(size)
  const measured = ctx.measureText(text).width
  if (measured > maxWidth) size *= maxWidth / measured

  ctx.font = font(size)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.fillText(text, centerX, centerY)

  const data = ctx.getImageData(0, 0, width, height).data
  const step = 3
  const points: Point[] = []

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (data[(y * width + x) * 4 + 3] > 128) points.push({ x, y })
    }
  }

  if (points.length > maxPoints) {
    for (let i = points.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = points[i]
      points[i] = points[j]
      points[j] = tmp
    }
    points.length = maxPoints
  }

  return points
}