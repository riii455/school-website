'use client'

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const prefersReducedMotion = useReducedMotion()
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  })

  if (prefersReducedMotion) {
    return (
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] z-50">
        <motion.div
          className="h-full bg-[#3D5A80]"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
    )
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3D5A80] via-[#4A6B94] to-[#98C1D9] origin-left z-50"
      style={{ scaleX, willChange: 'transform' }}
    />
  )
}

// Scroll indicator at bottom of hero - optimized for mobile
export function ScrollIndicator({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion()
  
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])

  return (
    <motion.div
      className={`flex flex-col items-center gap-2 ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <span className="text-xs md:text-sm text-[#64748B]">Scroll to explore</span>
      <motion.div
        className="w-5 h-8 md:w-6 md:h-10 border-2 border-[#98C1D9] rounded-full flex justify-center"
        animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <motion.div
          className="w-1 h-2 md:w-1.5 md:h-3 bg-[#3D5A80] rounded-full mt-1.5 md:mt-2"
          animate={prefersReducedMotion ? undefined : { 
            y: [0, isMobile ? 8 : 12, 0], 
            opacity: [1, 0.5, 1] 
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </motion.div>
  )
}
