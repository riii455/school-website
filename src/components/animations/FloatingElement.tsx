'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useRef, ReactNode, useMemo } from 'react'

interface FloatingElementProps {
  children: ReactNode
  className?: string
  /** Float direction: 'up' for antigravity, 'down' for gravity */
  direction?: 'up' | 'down'
  /** Float distance in pixels */
  distance?: number
  /** Animation duration for idle floating */
  floatDuration?: number
  /** Stagger delay */
  delay?: number
  /** Enable continuous floating animation */
  continuous?: boolean
}

export function FloatingElement({
  children,
  className = '',
  direction = 'up',
  distance = 30, // Reduced for mobile
  floatDuration = 4,
  delay = 0,
  continuous = false, // Disabled by default for mobile performance
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null)
  const directionMultiplier = direction === 'up' ? -1 : 1
  const prefersReducedMotion = useReducedMotion()
  
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])

  const effectiveDistance = isMobile ? distance * 0.5 : distance
  const effectiveDelay = isMobile ? delay * 0.3 : delay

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
      initial={{ opacity: 0, y: effectiveDistance * directionMultiplier * -0.5 }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: isMobile ? 0.4 : 0.6, 
          delay: effectiveDelay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }}
      viewport={{ once: true, margin: "-30px" }}
      // Disable continuous animation on mobile for performance
      animate={continuous && !isMobile ? {
        y: [0, -8, 0],
      } : undefined}
      transition={continuous && !isMobile ? {
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: effectiveDelay,
        }
      } : undefined}
      style={{
        willChange: continuous ? 'transform' : 'auto',
      }}
    >
      {children}
    </motion.div>
  )
}

// Decorative floating bubble - optimized for mobile
export function FloatingBubble({ 
  size = 40, // Smaller default
  color = 'rgba(61, 90, 128, 0.1)',
  className = '',
  delay = 0,
}: {
  size?: number
  color?: string
  className?: string
  delay?: number
}) {
  const prefersReducedMotion = useReducedMotion()
  
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])

  // Hide or reduce bubbles on mobile for performance
  if (prefersReducedMotion || (isMobile && size > 60)) {
    return null
  }

  const effectiveSize = isMobile ? size * 0.6 : size

  return (
    <motion.div
      className={`rounded-full absolute pointer-events-none ${className}`}
      style={{
        width: effectiveSize,
        height: effectiveSize,
        background: `radial-gradient(circle at 30% 30%, ${color}, transparent)`,
        willChange: 'transform',
      }}
      animate={isMobile ? undefined : {
        y: [0, -15, 0],
        x: [0, 5, 0],
        scale: [1, 1.05, 1],
      }}
      transition={isMobile ? undefined : {
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay * 0.3,
      }}
    />
  )
}
