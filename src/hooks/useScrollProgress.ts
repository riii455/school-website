'use client'

import { useEffect, useState, useRef, useCallback } from 'react'

interface ScrollProgressOptions {
  /** Offset from top in pixels */
  offset?: number
}

export function useScrollProgress(options: ScrollProgressOptions = {}) {
  const { offset = 0 } = options
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null)
  const lastScrollYRef = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = documentHeight > 0 ? Math.min(Math.max((currentScrollY - offset) / (documentHeight - offset), 0), 1) : 0

      setScrollProgress(progress)
      setScrollY(currentScrollY)
      setScrollDirection(currentScrollY > lastScrollYRef.current ? 'down' : currentScrollY < lastScrollYRef.current ? 'up' : null)
      lastScrollYRef.current = currentScrollY
    }

    // Initial call
    handleScroll()
    
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return {
    scrollProgress,
    scrollY,
    scrollDirection,
    isScrollingDown: scrollDirection === 'down',
    isScrollingUp: scrollDirection === 'up',
  }
}

export function useElementScrollProgress(elementRef: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const handleScroll = () => {
      const rect = element.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Calculate when element enters and leaves viewport
      const elementTop = rect.top
      const elementHeight = rect.height
      
      // Progress: 0 when element top is at viewport bottom, 1 when element bottom is at viewport top
      const totalScrollDistance = windowHeight + elementHeight
      const scrolled = windowHeight - elementTop
      const progressValue = Math.min(Math.max(scrolled / totalScrollDistance, 0), 1)
      
      setProgress(progressValue)
      setIsInView(rect.top < windowHeight && rect.bottom > 0)
    }

    // Initial call before adding event listener
    const rect = element.getBoundingClientRect()
    const windowHeight = window.innerHeight
    const totalScrollDistance = windowHeight + rect.height
    const scrolled = windowHeight - rect.top
    setProgress(Math.min(Math.max(scrolled / totalScrollDistance, 0), 1))
    setIsInView(rect.top < windowHeight && rect.bottom > 0)

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [elementRef])

  return { progress, isInView }
}
