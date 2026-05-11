import { useRef, useEffect, useCallback } from 'react'
import { cn } from '@/lib/utils'

/**
 * Interactive Hexagon Pattern
 * - Perfect regular hexagons, no gap between them
 * - Hexagons near cursor get a subtle border glow
 * - Uses window-level mouse tracking so it works behind other content
 */
export function HexagonPattern({
  radius = 28,
  gap = 0,
  className,
  hoverRadius = 160,
}) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const animRef = useRef(null)
  const hexCentersRef = useRef([])

  // Perfect regular hexagon vertices (pointy-top)
  const getHexCorners = useCallback((cx, cy, r) => {
    const corners = []
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6
      corners.push({
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
      })
    }
    return corners
  }, [])

  // Build hex grid (no gap)
  const buildGrid = useCallback((w, h, r) => {
    const centers = []
    const hexW = Math.sqrt(3) * r
    const hexH = 1.5 * r
    const cols = Math.ceil(w / hexW) + 3
    const rows = Math.ceil(h / hexH) + 3

    for (let row = -2; row < rows; row++) {
      for (let col = -2; col < cols; col++) {
        const cx = col * hexW + (row % 2 !== 0 ? hexW / 2 : 0)
        const cy = row * hexH
        centers.push({ x: cx, y: cy })
      }
    }
    return centers
  }, [])

  // Draw hex stroke only
  const drawHex = useCallback((ctx, corners, strokeStyle, lineWidth) => {
    ctx.beginPath()
    ctx.moveTo(corners[0].x, corners[0].y)
    for (let i = 1; i < 6; i++) {
      ctx.lineTo(corners[i].x, corners[i].y)
    }
    ctx.closePath()
    ctx.strokeStyle = strokeStyle
    ctx.lineWidth = lineWidth
    ctx.stroke()
  }, [])

  // Render loop
  const render = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.save()
    ctx.scale(dpr, dpr)

    const { x: mx, y: my } = mouseRef.current
    const centers = hexCentersRef.current

    for (let i = 0; i < centers.length; i++) {
      const { x: cx, y: cy } = centers[i]
      const corners = getHexCorners(cx, cy, radius)

      const dx = cx - mx
      const dy = cy - my
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < hoverRadius) {
        const t = 1 - dist / hoverRadius
        const ease = t * t

        const strokeAlpha = 0.08 + 0.4 * ease
        const lw = 0.5 + 1.0 * ease

        if (ease > 0.2) {
          ctx.shadowColor = `rgba(37, 99, 235, ${0.45 * ease})`
          ctx.shadowBlur = 10 * ease
        }

        drawHex(ctx, corners, `rgba(37, 99, 235, ${strokeAlpha})`, lw)

        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
      } else {
        drawHex(ctx, corners, 'rgba(37, 99, 235, 0.07)', 0.4)
      }
    }

    ctx.restore()
    animRef.current = requestAnimationFrame(render)
  }, [radius, hoverRadius, getHexCorners, drawHex])

  // Resize
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const parent = canvas.parentElement
    const dpr = window.devicePixelRatio || 1
    const w = parent.clientWidth
    const h = parent.clientHeight

    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`

    hexCentersRef.current = buildGrid(w, h, radius)
  }, [buildGrid, radius])

  useEffect(() => {
    handleResize()
    animRef.current = requestAnimationFrame(render)

    // Track mouse at window level; disable glow when hovering over content
    const onMouseMove = (e) => {
      const canvas = canvasRef.current
      if (!canvas) return

      // If cursor is over a content section, disable glow
      if (e.target.closest('[data-hex-block]')) {
        mouseRef.current = { x: -9999, y: -9999 }
        return
      }

      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 }
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('resize', handleResize)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [handleResize, render])

  return (
    <canvas
      ref={canvasRef}
      className={cn('absolute inset-0 w-full h-full pointer-events-none', className)}
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
      }}
    />
  )
}
