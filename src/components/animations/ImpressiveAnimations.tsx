'use client'

import { motion, useScroll, useTransform, useSpring, useReducedMotion, useMotionValue, useMotionTemplate } from 'framer-motion'
import { useRef, ReactNode, useEffect, useState, useMemo } from 'react'

// Custom hook for mobile detection (avoids hydration mismatch)
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  return isMobile
}

// ============================================
// 1. SCROLL-TRIGGERED SECTION REVEAL
// ============================================
interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

export function ScrollReveal({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up' 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const directionOffset = useMemo(() => {
    switch (direction) {
      case 'up': return { y: 60 }
      case 'down': return { y: -60 }
      case 'left': return { x: 60 }
      case 'right': return { x: -60 }
      default: return { y: 60 }
    }
  }, [direction])

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ 
        opacity: 0, 
        ...directionOffset,
        scale: 0.95,
        filter: 'blur(10px)'
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
          duration: isMobile ? 0.5 : 0.8,
          delay: isMobile ? 0 : delay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// 2. TEXT SPLIT ANIMATION
// ============================================
interface TextSplitProps {
  text: string
  className?: string
  delay?: number
  animation?: 'fadeUp' | 'wave' | 'rotate' | 'bounce'
}

export function TextSplit({ 
  text, 
  className = '', 
  delay = 0,
  animation = 'fadeUp'
}: TextSplitProps) {
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  if (prefersReducedMotion || isMobile) {
    return <span className={className}>{text}</span>
  }

  const words = text.split(' ')

  const getAnimationVariants = () => {
    switch (animation) {
      case 'wave':
        return {
          hidden: { opacity: 0, y: 30 },
          visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
              delay: delay + i * 0.08,
              duration: 0.5,
              ease: [0.34, 1.56, 0.64, 1]
            }
          })
        }
      case 'rotate':
        return {
          hidden: { opacity: 0, rotateX: -90, y: 30 },
          visible: (i: number) => ({
            opacity: 1,
            rotateX: 0,
            y: 0,
            transition: {
              delay: delay + i * 0.05,
              duration: 0.6,
              ease: 'easeOut'
            }
          })
        }
      case 'bounce':
        return {
          hidden: { opacity: 0, y: -30 },
          visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
              delay: delay + i * 0.06,
              duration: 0.5,
              ease: [0.34, 1.56, 0.64, 1]
            }
          })
        }
      default: // fadeUp
        return {
          hidden: { opacity: 0, y: 40 },
          visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
              delay: delay + i * 0.07,
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          })
        }
    }
  }

  const variants = getAnimationVariants()

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={variants}
          className="inline-block mr-2"
          style={{ perspective: '1000px' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

// ============================================
// 3. MAGNETIC BUTTON
// ============================================
interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function MagneticButton({ 
  children, 
  className = '',
  strength = 0.3
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isMobile) return
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    x.set((e.clientX - centerX) * strength)
    y.set((e.clientY - centerY) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  if (prefersReducedMotion || isMobile) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// 4. SCROLL-LINKED PROGRESS ANIMATION
// ============================================
interface ScrollProgressProps {
  children: ReactNode
  className?: string
  inputRange?: [number, number]
  outputRange?: [number, number]
}

export function ScrollProgress({
  children,
  className = '',
  inputRange = [0, 1],
  outputRange = [0, 100]
}: ScrollProgressProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const progress = useTransform(scrollYProgress, inputRange, outputRange)
  const smoothProgress = useSpring(progress, { stiffness: 100, damping: 30 })

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ '--progress': smoothProgress } as React.CSSProperties}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// 5. FLOATING 3D CARD
// ============================================
interface Floating3DCardProps {
  children: ReactNode
  className?: string
  intensity?: number
}

export function Floating3DCard({ 
  children, 
  className = '',
  intensity = 15
}: Floating3DCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 300 }
  const springRotateX = useSpring(rotateX, springConfig)
  const springRotateY = useSpring(rotateY, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isMobile) return
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    const y = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)

    rotateX.set(-x * intensity)
    rotateY.set(y * intensity)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX: prefersReducedMotion || isMobile ? 0 : springRotateX,
          rotateY: prefersReducedMotion || isMobile ? 0 : springRotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

// ============================================
// 6. REVEAL ON SCROLL
// ============================================
interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  direction?: 'left' | 'right' | 'up'
  amount?: number
}

export function RevealOnScroll({
  children,
  className = '',
  direction = 'left',
  amount = 100
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  })

  const effectiveAmount = isMobile ? amount * 0.3 : amount
  
  // Create transform values at the top level
  const transformLeft = useTransform(scrollYProgress, [0, 1], [-effectiveAmount, 0])
  const transformRight = useTransform(scrollYProgress, [0, 1], [effectiveAmount, 0])
  const transformUp = useTransform(scrollYProgress, [0, 1], [effectiveAmount, 0])

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const smoothOpacity = useSpring(opacity, { stiffness: 100, damping: 30 })

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  // Select the appropriate transform based on direction
  const xTransform = direction === 'left' ? transformLeft : direction === 'right' ? transformRight : 0
  const yTransform = direction === 'up' ? transformUp : 0

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ 
        opacity: smoothOpacity,
        x: xTransform,
        y: yTransform
      }}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// 7. GLOW EFFECT ON HOVER
// ============================================
interface GlowEffectProps {
  children: ReactNode
  className?: string
  color?: string
}

export function GlowEffect({ 
  children, 
  className = '',
  color = 'rgba(61, 90, 128, 0.5)'
}: GlowEffectProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const background = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${color}, transparent 40%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isMobile) return
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
    >
      {(!prefersReducedMotion && !isMobile) && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none -z-10"
          style={{ background }}
        />
      )}
      {children}
    </motion.div>
  )
}

// ============================================
// 8. STAGGER CONTAINER
// ============================================
interface StaggerContainerProps {
  children: ReactNode
  className?: string
  staggerDelay?: number
}

export function StaggerContainer({ 
  children, 
  className = '',
  staggerDelay = 0.1
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isMobile ? staggerDelay * 0.5 : staggerDelay
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// ============================================
// 9. PARALLAX SCROLL LAYER
// ============================================
interface ParallaxScrollProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: 'vertical' | 'horizontal'
}

export function ParallaxScroll({
  children,
  className = '',
  speed = 0.5,
  direction = 'vertical'
}: ParallaxScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const effectiveSpeed = isMobile ? speed * 0.3 : speed
  const y = useTransform(scrollYProgress, [0, 1], [effectiveSpeed * -100, effectiveSpeed * 100])
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 })

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y: smoothY }}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// 10. MORPHING BACKGROUND
// ============================================
interface MorphingBackgroundProps {
  className?: string
  colors?: string[]
}

export function MorphingBackground({ 
  className = '',
  colors = ['#3D5A80', '#98C1D9', '#4A6B94', '#7FB3CC']
}: MorphingBackgroundProps) {
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  if (prefersReducedMotion || isMobile) {
    return (
      <div 
        className={`absolute inset-0 ${className}`}
        style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
      />
    )
  }

  return (
    <motion.div
      className={`absolute inset-0 ${className}`}
      animate={{
        background: colors.map((color, i) => 
          `linear-gradient(${45 + i * 30}deg, ${color}, ${colors[(i + 1) % colors.length]})`
        )
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "linear"
      }}
    />
  )
}
