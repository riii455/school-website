'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode, useRef, useMemo, useState, useCallback } from 'react'

interface RotatingCard3DProps {
  children: ReactNode
  className?: string
  /** Maximum rotation in degrees */
  maxRotation?: number
  /** Enable hover 3D effect */
  enableHover?: boolean
  /** Scale on hover */
  hoverScale?: number
  /** Glare effect on hover */
  enableGlare?: boolean
}

export function RotatingCard3D({
  children,
  className = '',
  maxRotation = 8,
  enableHover = true,
  hoverScale = 1.02, // Reduced for mobile
  enableGlare = false, // Disabled for mobile performance
}: RotatingCard3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])

  // Disable 3D effects on mobile
  const shouldEnableHover = enableHover && !isMobile && !prefersReducedMotion

  const handleMouseEnter = useCallback(() => {
    if (shouldEnableHover) setIsHovered(true)
  }, [shouldEnableHover])

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
  }, [])

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={shouldEnableHover ? { scale: hoverScale } : undefined}
      transition={{ duration: 0.2 }}
      style={{
        willChange: isHovered ? 'transform' : 'auto',
      }}
    >
      <motion.div
        className="relative w-full h-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" }
        }}
        viewport={{ once: true, margin: "-30px" }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
