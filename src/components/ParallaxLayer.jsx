import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { usePointerParallax } from '../hooks/usePointerParallax'

const ParallaxLayer = forwardRef(function ParallaxLayer(
  {
    children,
    className,
    strength = 12,
    style,
    ...rest
  },
  ref,
) {
  const { x, y } = usePointerParallax(strength)

  return (
    <motion.div
      ref={ref}
      {...rest}
      className={className}
      style={{
        ...style,
        x,
        y,
        willChange: style?.willChange ?? 'transform',
      }}
    >
      {children}
    </motion.div>
  )
})

ParallaxLayer.displayName = 'ParallaxLayer'

export default ParallaxLayer
