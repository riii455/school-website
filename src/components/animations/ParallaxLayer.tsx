'use client'

import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { useRef, ReactNode, useMemo } from 'react'

interface ParallaxLayerProps {
  children: ReactNode
  className?: string
  /** Speed multiplier */
  speed?: number
  /** Enable smooth spring animation */
  smooth?: boolean
}

export function ParallaxLayer({
  children,
  className = '',
  speed = 0.3, // Reduced default for mobile
  smooth = true,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])

  // Reduce parallax effect on mobile
  const effectiveSpeed = isMobile ? speed * 0.3 : speed

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const transformValue = useTransform(
    scrollYProgress,
    [0, 1],
    [effectiveSpeed * -50, effectiveSpeed * 50] // Reduced range
  )

  const smoothTransform = useSpring(transformValue, { 
    stiffness: 200, 
    damping: 30,
    restDelta: 0.01 
  })

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ 
        y: smooth ? smoothTransform : transformValue,
        willChange: 'transform',
      }}
    >
      {children}
    </motion.div>
  )
}

// Background parallax layer (slowest)
export function ParallaxBackground({ 
  children, 
  className = '',
  speed = 0.15,
}: { 
  children: ReactNode
  className?: string
  speed?: number 
}) {
  return (
    <ParallaxLayer speed={speed} className={`absolute inset-0 ${className}`}>
      {children}
    </ParallaxLayer>
  )
}

// Midground parallax layer
export function ParallaxMidground({ 
  children, 
  className = '',
  speed = 0.3,
}: { 
  children: ReactNode
  className?: string
  speed?: number 
}) {
  return (
    <ParallaxLayer speed={speed} className={`relative ${className}`}>
      {children}
    </ParallaxLayer>
  )
}

// Foreground parallax layer (fastest)
export function ParallaxForeground({ 
  children, 
  className = '',
  speed = 0.5,
}: { 
  children: ReactNode
  className?: string
  speed?: number 
}) {
  return (
    <ParallaxLayer speed={speed} className={`relative z-10 ${className}`}>
      {children}
    </ParallaxLayer>
  )
}
