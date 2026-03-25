'use client'

import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { useRef, ReactNode, useMemo } from 'react'

interface AntigravityWrapperProps {
  children: ReactNode
  className?: string
  /** Strength of the antigravity effect */
  strength?: number
  /** Enable 3D rotation */
  enable3D?: boolean
  /** Maximum rotation degrees */
  maxRotation?: number
  /** Delay before animation starts */
  delay?: number
  /** Custom y offset multiplier */
  yOffset?: number
}

export function AntigravityWrapper({
  children,
  className = '',
  strength = 1,
  enable3D = false, // Disabled by default for mobile performance
  maxRotation = 10,
  delay = 0,
  yOffset = 60, // Reduced for mobile
}: AntigravityWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  
  // Detect mobile for performance optimization
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  // Simplified transforms for mobile
  const effectiveYOffset = isMobile ? yOffset * 0.5 : yOffset
  const effectiveStrength = isMobile ? strength * 0.5 : strength

  // Only use opacity and y transform for best performance
  const y = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [effectiveYOffset * effectiveStrength, 0, 0, -effectiveYOffset * effectiveStrength * 0.3]
  )

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0.3, 1, 1, 0.7]
  )

  // Use lighter spring config for mobile
  const springConfig = useMemo(() => ({
    stiffness: isMobile ? 200 : 100,
    damping: isMobile ? 25 : 30,
    restDelta: 0.01
  }), [isMobile])

  const smoothY = useSpring(y, springConfig)
  const smoothOpacity = useSpring(opacity, springConfig)

  // Reduced motion fallback
  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y: smoothY,
        opacity: smoothOpacity,
        // Force GPU acceleration
        willChange: 'transform, opacity',
      }}
      initial={{ opacity: 0, y: effectiveYOffset }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: isMobile ? 0.5 : 0.8, 
          delay: isMobile ? delay * 0.5 : delay, 
          ease: [0.25, 0.46, 0.45, 0.94] 
        }
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  )
}
