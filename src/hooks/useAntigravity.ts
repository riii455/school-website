'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useScrollProgress } from './useScrollProgress'

interface AntigravityConfig {
  /** Strength of the antigravity effect (default: 1) */
  strength?: number
  /** Whether to enable 3D rotation */
  enable3D?: boolean
  /** Maximum rotation in degrees */
  maxRotation?: number
  /** Threshold to trigger animation (0-1) */
  threshold?: number
}

export function useAntigravity(config: AntigravityConfig = {}) {
  const {
    strength = 1,
    enable3D = true,
    maxRotation = 15,
    threshold = 0.1
  } = config

  const { scrollProgress, scrollDirection, scrollY } = useScrollProgress()
  const [transform, setTransform] = useState({
    y: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1
  })
  const elementRef = useRef<HTMLElement | null>(null)
  const [elementProgress, setElementProgress] = useState(0)

  const calculateTransform = useCallback(() => {
    if (!elementRef.current) return

    const rect = elementRef.current.getBoundingClientRect()
    const windowHeight = window.innerHeight
    const elementCenter = rect.top + rect.height / 2
    const viewportCenter = windowHeight / 2
    
    // Calculate how far the element is from viewport center
    const distanceFromCenter = (elementCenter - viewportCenter) / windowHeight
    
    // Antigravity: elements float up when scrolling down
    let yOffset = 0
    let rotationX = 0
    let rotationY = 0
    
    if (scrollDirection === 'down') {
      // Antigravity effect - float up
      yOffset = -distanceFromCenter * 100 * strength
      if (enable3D) {
        rotationX = -distanceFromCenter * maxRotation
      }
    } else if (scrollDirection === 'up') {
      // Gravity effect - settle down
      yOffset = distanceFromCenter * 50 * strength * 0.5
      if (enable3D) {
        rotationX = distanceFromCenter * maxRotation * 0.5
      }
    }

    // Calculate opacity based on position
    const visibleProgress = 1 - Math.abs(distanceFromCenter) * 1.5
    const opacity = Math.min(Math.max(visibleProgress, 0.3), 1)

    // Scale effect
    const scale = 1 - Math.abs(distanceFromCenter) * 0.1

    setTransform({
      y: yOffset,
      rotateX: rotationX,
      rotateY: rotationY,
      scale: Math.max(scale, 0.8),
      opacity
    })
  }, [scrollDirection, strength, enable3D, maxRotation])

  useEffect(() => {
    calculateTransform()
  }, [scrollY, calculateTransform])

  // Track element's own scroll progress
  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const handleScroll = () => {
      const rect = element.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const elementHeight = rect.height
      
      const totalScrollDistance = windowHeight + elementHeight
      const scrolled = windowHeight - rect.top
      const progress = Math.min(Math.max(scrolled / totalScrollDistance, 0), 1)
      
      setElementProgress(progress)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isVisible = elementProgress > threshold && elementProgress < 1 - threshold

  return {
    ref: elementRef,
    transform,
    scrollProgress,
    elementProgress,
    scrollDirection,
    isVisible,
    style: {
      transform: `translateY(${transform.y}px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) scale(${transform.scale})`,
      opacity: transform.opacity,
    }
  }
}

export function useParallax(speed: number = 0.5) {
  const { scrollY } = useScrollProgress()
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    setOffset(scrollY * speed)
  }, [scrollY, speed])

  return offset
}
