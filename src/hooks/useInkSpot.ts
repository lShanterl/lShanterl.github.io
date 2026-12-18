import { useEffect, type RefObject } from 'react'

const INK_SELECTOR = [
  'a', 'button', 'input', 'textarea', 'select', 'label',
].join(', ')

export function useInkSpot(
  dotRef: RefObject<HTMLDivElement | null>,
  ringRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return

    let activeTarget: HTMLElement | null = null

    const setHoverState = (hovered: boolean, target: HTMLElement | null) => {
      if (dotRef.current) {
        dotRef.current.classList.toggle('dot-active', hovered)
      }
      if (ringRef.current) {
        ringRef.current.classList.toggle('ring-active', hovered)
      }
      if (target) {
        target.classList.toggle('is-cursor-hovered', hovered)
      }
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>(INK_SELECTOR) ?? null
      if (!target || target === activeTarget) return
      if (activeTarget) activeTarget.classList.remove('is-cursor-hovered')
      activeTarget = target
      setHoverState(true, target)
    }

    const onMouseOut = (e: MouseEvent) => {
      if (!activeTarget) return
      const related = (e.relatedTarget as Element | null)?.closest<HTMLElement>(INK_SELECTOR) ?? null
      if (related) return
      setHoverState(false, activeTarget)
      activeTarget = null
    }

    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      if (activeTarget) setHoverState(false, activeTarget)
    }
  }, [dotRef, ringRef])
}
