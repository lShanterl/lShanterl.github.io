import { useEffect, useRef, useState } from 'react'

export function useCustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  const [isEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer:fine)').matches
  )

  useEffect(() => {
    if (!isEnabled) return

    let rafId = 0
    let ringX = 0
    let ringY = 0
    let mouseX = 0
    let mouseY = 0
    let lastTime = 0
    let initialized = false

    const animate = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 1 / 240), 0.05)
      lastTime = now

      const alpha = 1 - Math.exp(-36 * dt)
      ringX += (mouseX - ringX) * alpha
      ringY += (mouseY - ringY) * alpha

      if (Math.abs(mouseX - ringX) < 0.15 && Math.abs(mouseY - ringY) < 0.15) {
        ringX = mouseX
        ringY = mouseY
        if (ringRef.current) {
          ringRef.current.style.translate = `${ringX}px ${ringY}px`
        }
        rafId = 0
        return
      }

      if (ringRef.current) {
        ringRef.current.style.translate = `${ringX}px ${ringY}px`
      }

      rafId = requestAnimationFrame(animate)
    }

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (dotRef.current) {
        dotRef.current.style.translate = `${mouseX}px ${mouseY}px`
      }

      if (!initialized) {
        ringX = mouseX
        ringY = mouseY
        if (ringRef.current) {
          ringRef.current.style.translate = `${ringX}px ${ringY}px`
        }
        initialized = true
        return
      }

      if (!rafId) {
        lastTime = performance.now() - 8
        rafId = requestAnimationFrame(animate)
      }
    }

    window.addEventListener('mousemove', moveCursor, { passive: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [isEnabled])

  return { dotRef, ringRef, isEnabled }
}
