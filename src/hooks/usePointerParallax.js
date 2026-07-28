import { useEffect } from 'react'
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

const DEFAULT_STRENGTH = 12
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

/**
 * Creates smooth, viewport-relative pointer motion for decorative layers.
 *
 * The returned values are MotionValues, so pointer movement does not trigger
 * React renders. The effect only runs for a fine, hovering pointer and is
 * automatically disabled when reduced motion is requested.
 */
export function usePointerParallax(strength = DEFAULT_STRENGTH) {
  const prefersReducedMotion = useReducedMotion()
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const x = useSpring(targetX, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  })
  const y = useSpring(targetY, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  })

  useEffect(() => {
    if (
      typeof window === 'undefined'
      || typeof window.matchMedia !== 'function'
    ) {
      return undefined
    }

    const pointerQuery = window.matchMedia(FINE_POINTER_QUERY)
    const parsedStrength = Number(strength)
    const movement = Number.isFinite(parsedStrength)
      ? parsedStrength
      : DEFAULT_STRENGTH

    let animationFrame = null
    let pointerX = 0
    let pointerY = 0

    const resetPosition = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = null
      }

      targetX.set(0)
      targetY.set(0)
    }

    const updatePosition = () => {
      animationFrame = null

      if (prefersReducedMotion || !pointerQuery.matches) {
        resetPosition()
        return
      }

      const width = Math.max(window.innerWidth, 1)
      const height = Math.max(window.innerHeight, 1)

      targetX.set(((pointerX / width) * 2 - 1) * movement)
      targetY.set(((pointerY / height) * 2 - 1) * movement)
    }

    const handlePointerMove = (event) => {
      // Pointer events can still fire for touch/pen input on hybrid devices.
      if (
        prefersReducedMotion
        || !pointerQuery.matches
        || (event.pointerType && event.pointerType !== 'mouse')
      ) {
        resetPosition()
        return
      }

      pointerX = event.clientX
      pointerY = event.clientY

      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updatePosition)
      }
    }

    const handlePointerCapabilityChange = () => {
      if (!pointerQuery.matches) {
        resetPosition()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', resetPosition)
    window.addEventListener('blur', resetPosition)

    if (typeof pointerQuery.addEventListener === 'function') {
      pointerQuery.addEventListener('change', handlePointerCapabilityChange)
    } else if (typeof pointerQuery.addListener === 'function') {
      pointerQuery.addListener(handlePointerCapabilityChange)
    }

    if (prefersReducedMotion || !pointerQuery.matches) {
      resetPosition()
    }

    return () => {
      resetPosition()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', resetPosition)
      window.removeEventListener('blur', resetPosition)

      if (typeof pointerQuery.removeEventListener === 'function') {
        pointerQuery.removeEventListener(
          'change',
          handlePointerCapabilityChange,
        )
      } else if (typeof pointerQuery.removeListener === 'function') {
        pointerQuery.removeListener(handlePointerCapabilityChange)
      }
    }
  }, [prefersReducedMotion, strength, targetX, targetY])

  return { x, y }
}

export default usePointerParallax
