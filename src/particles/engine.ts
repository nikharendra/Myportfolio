import { sampleText } from './sampleText'

export type ParticleFieldHandle = { destroy: () => void }

type Options = {
  text: string
  reducedMotion: boolean
}

type Particle = {
  ambient: boolean
  x0: number
  y0: number
  tx: number
  ty: number
  vx: number
  vy: number
  size: number
  alpha: number
  phase: number
  delay: number
  crimson: boolean
  dx: number
  dy: number
  dvx: number
  dvy: number
}

const GOLD = '#d4a64a'
const CRIMSON = '#c8102e'
const FORM_TIME = 1.8

const PUSH_RADIUS = 110
const PUSH_FORCE = 2600
const GLOW_RADIUS = 140
const SPRING = 40
const DAMPING = 8

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const rand = (min: number, max: number) => min + Math.random() * (max - min)

export function createParticleField(canvas: HTMLCanvasElement, options: Options): ParticleFieldHandle {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { destroy() {} }

  const { text, reducedMotion } = options
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  let width = 0
  let height = 0
  let particles: Particle[] = []
  let startTime = performance.now()
  let lastNow = startTime
  let raf = 0
  let visible = true
  let resizeTimer = 0
  let scrollOffset = 0
  let goldColor = GOLD
  let crimsonColor = CRIMSON
  const pointer = { x: 0, y: 0, active: false }

  function makeParticle(partial: Partial<Particle>): Particle {
    return {
      ambient: false,
      x0: 0,
      y0: 0,
      tx: 0,
      ty: 0,
      vx: 0,
      vy: 0,
      size: 1.5,
      alpha: 0.5,
      phase: 0,
      delay: 0,
      crimson: false,
      dx: 0,
      dy: 0,
      dvx: 0,
      dvy: 0,
      ...partial,
    }
  }

  function build(skipIntro: boolean) {
    const css = getComputedStyle(document.documentElement)
    goldColor = css.getPropertyValue('--color-gold').trim() || GOLD
    crimsonColor = css.getPropertyValue('--color-crimson').trim() || CRIMSON
    const rect = canvas.getBoundingClientRect()
    width = Math.floor(rect.width)
    height = Math.floor(rect.height)
    particles = []
    if (width < 1 || height < 1) return

    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

    const wide = width >= 1024

    if (wide) {
      const points = sampleText({
        text,
        width,
        height,
        centerX: width * 0.745,
        centerY: height * 0.36,
        maxWidth: width * 0.29,
        maxPoints: 1600,
      })
      for (const pt of points) {
        particles.push(
          makeParticle({
            x0: rand(0, width),
            y0: rand(0, height),
            tx: pt.x,
            ty: pt.y,
            size: rand(1.2, 2.6),
            alpha: rand(0.6, 1),
            phase: rand(0, Math.PI * 2),
            delay: rand(0, 0.9),
            crimson: Math.random() < 0.22,
          }),
        )
      }
    }

    const ambientCount = wide ? 140 : 70
    for (let i = 0; i < ambientCount; i++) {
      particles.push(
        makeParticle({
          ambient: true,
          x0: rand(0, width),
          y0: rand(0, height),
          vx: rand(-6, 6),
          vy: rand(-10, -3),
          size: rand(1, 2.2),
          alpha: rand(0.15, 0.4),
          phase: rand(0, Math.PI * 2),
          crimson: Math.random() < 0.3,
        }),
      )
    }

    startTime = performance.now() - (skipIntro ? 10000 : 0)
    lastNow = performance.now()
  }

  function draw(now: number) {
    const t = (now - startTime) / 1000
    const dt = clamp((now - lastNow) / 1000, 0, 0.05)
    lastNow = now
    const damp = Math.exp(-DAMPING * dt)

    ctx!.clearRect(0, 0, width, height)

    for (const p of particles) {
      let x: number
      let y: number
      let a = p.alpha

      if (p.ambient) {
        x = (((p.x0 + p.vx * t) % width) + width) % width
        y = (((p.y0 + p.vy * t) % height) + height) % height + scrollOffset * 0.25
        a *= (0.6 + 0.4 * Math.sin(t * 1.5 + p.phase)) * Math.min(1, t / 1.2)
      } else {
        const progress = reducedMotion ? 1 : clamp((t - p.delay) / FORM_TIME, 0, 1)
        const e = easeOutCubic(progress)
        x = p.x0 + (p.tx - p.x0) * e + Math.sin(t * 0.9 + p.phase) * 1.2 * e
        y = p.y0 + (p.ty - p.y0) * e + Math.cos(t * 0.8 + p.phase) * 1.2 * e + scrollOffset * 0.1
        a *= (0.2 + 0.8 * progress) * (0.8 + 0.2 * Math.sin(t * 2 + p.phase))
      }

      let glow = 0
      if (pointer.active && dt > 0) {
        const ddx = x - pointer.x
        const ddy = y - pointer.y
        const dist = Math.hypot(ddx, ddy)
        if (dist < GLOW_RADIUS) glow = 1 - dist / GLOW_RADIUS
        if (dist < PUSH_RADIUS && dist > 0.01) {
          const f = 1 - dist / PUSH_RADIUS
          const push = f * f * PUSH_FORCE * dt
          p.dvx += (ddx / dist) * push
          p.dvy += (ddy / dist) * push
        }
      }

      if (dt > 0) {
        p.dvx -= p.dx * SPRING * dt
        p.dvy -= p.dy * SPRING * dt
        p.dvx *= damp
        p.dvy *= damp
        p.dx += p.dvx * dt
        p.dy += p.dvy * dt
      }

      const size = p.size * (1 + glow * 0.6)
      ctx!.globalAlpha = Math.min(1, a + glow * 0.5)
      ctx!.fillStyle = p.crimson ? crimsonColor : goldColor
      ctx!.fillRect(x + p.dx - size / 2, y + p.dy - size / 2, size, size)
    }
    ctx!.globalAlpha = 1
  }

  function frame(now: number) {
    draw(now)
    raf = requestAnimationFrame(frame)
  }

  function play() {
    if (reducedMotion || raf || !visible) return
    lastNow = performance.now()
    raf = requestAnimationFrame(frame)
  }

  function pause() {
    cancelAnimationFrame(raf)
    raf = 0
  }

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType === 'touch') return
    const rect = canvas.getBoundingClientRect()
    pointer.x = e.clientX - rect.left
    pointer.y = e.clientY - rect.top
    pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height
  }

  function onPointerLeave() {
    pointer.active = false
  }

  function onScroll() {
    scrollOffset = Math.max(0, -canvas.getBoundingClientRect().top)
  }

  build(false)
  if (reducedMotion) draw(performance.now())
  else play()

  if (!reducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) play()
    else pause()
  })
  io.observe(canvas)

  const ro = new ResizeObserver(() => {
    const rect = canvas.getBoundingClientRect()
    if (Math.abs(rect.width - width) < 1 && Math.abs(rect.height - height) < 1) return
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      build(true)
      if (reducedMotion) draw(performance.now())
    }, 150)
  })
  ro.observe(canvas)

  return {
    destroy() {
      pause()
      io.disconnect()
      ro.disconnect()
      window.clearTimeout(resizeTimer)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
    },
  }
}