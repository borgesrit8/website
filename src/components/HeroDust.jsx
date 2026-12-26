import { useEffect, useRef } from 'react'

const GOLD = '#D8B46A'
const PINK = '#F3A6B6'
const SIZES = [1, 1, 1, 1.4, 1.4, 2, 2.8]
const OPACITIES = [0.25, 0.4, 0.6, 0.9]

// Seeded generator, so the dust looks the same on every visit and resize
function createRandom(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function drawDust(canvas) {
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr, dpr)

  const random = createRandom(3)
  const gaussian = () =>
    Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())
  const pick = (list) => list[Math.floor(random() * list.length)]

  const mobile = w < 768
  const count = mobile ? 900 : Math.min(4200, Math.round(w * 1.8))

  for (let i = 0; i < count; i++) {
    const t = random() ** 0.75
    const x = w * (-0.02 + 1.05 * t)
    const middle = h * (0.94 - 0.08 * t - (mobile ? 0.14 : 0.15) * t * t)
    const spread = h * (0.006 + (mobile ? 0.05 : 0.085) * t ** 1.35)
    const y = middle + gaussian() * spread
    const size = pick(SIZES)
    const opacity = pick(OPACITIES)
    const color = random() < 0.3 ? PINK : GOLD

    // Keep the title and buttons clear
    const overText = mobile
      ? y < h * 0.6 || (x < w * 0.75 && y < h * 0.77)
      : x < w * 0.625 && y < h * 0.765
    if (overText) continue

    ctx.globalAlpha = opacity
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, size / 2, 0, Math.PI * 2)
    ctx.fill()
  }
}

/* Golden dust drifting across the hero, like the trail of a rally car */
export default function HeroDust() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const observer = new ResizeObserver(() => drawDust(canvas))
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="hero-dust-glow absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
