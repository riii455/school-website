'use client'

import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { ScrollIndicator, TextSplit, MagneticButton, MorphingBackground, ParallaxScroll } from '../animations'
import { GraduationCap, BookOpen, Trophy, Users, Sparkles, Star, Zap } from 'lucide-react'

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  
  // Proper mobile detection after hydration to avoid SSR mismatch
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -100 : -200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.9])

  // Mouse parallax for decorative elements
  useEffect(() => {
    if (isMobile || prefersReducedMotion) return
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isMobile, prefersReducedMotion])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20 md:py-0"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F8F9FA] to-[#F8F9FA]" />
      
      {/* Morphing background shapes */}
      {!isMobile && !prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(61, 90, 128, 0.08) 0%, transparent 70%)',
              x: mousePosition.x * 1.5,
              y: mousePosition.y * 1.5,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(152, 193, 217, 0.12) 0%, transparent 70%)',
              x: mousePosition.x * -1,
              y: mousePosition.y * -1,
            }}
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.6, 0.9, 0.6],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      {/* Floating particles */}
      {!isMobile && !prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [0.8, 1.2, 0.8],
                y: [0, -30, 0],
                x: [0, 10, 0],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#98C1D9]" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        style={{ y, opacity, scale }}
      >
        {/* Animated school logo */}
        <motion.div
          className="mb-6 md:mb-8 inline-block"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 1, 
            ease: [0.34, 1.56, 0.64, 1],
            type: "spring",
            stiffness: 100
          }}
        >
          <div className="relative">
            {/* Glowing ring */}
            <motion.div
              className="absolute inset-0 w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #3D5A80, #98C1D9, #3D5A80)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Main circle */}
            <motion.div
              className="relative w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-[#3D5A80] to-[#98C1D9] flex items-center justify-center shadow-xl m-1"
              whileHover={{ scale: 1.05 }}
              animate={prefersReducedMotion ? undefined : {
                boxShadow: [
                  "0 0 30px rgba(61, 90, 128, 0.3)",
                  "0 0 60px rgba(61, 90, 128, 0.5)",
                  "0 0 30px rgba(61, 90, 128, 0.3)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <GraduationCap className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white" />
            </motion.div>

            {/* Orbiting elements */}
            {!isMobile && !prefersReducedMotion && (
              <>
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <motion.div
                      className="w-8 h-8 rounded-full bg-[#98C1D9] flex items-center justify-center shadow-lg"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <BookOpen className="w-4 h-4 text-[#3D5A80]" />
                    </motion.div>
                  </div>
                </motion.div>
                
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <motion.div
                      className="w-8 h-8 rounded-full bg-[#3D5A80] flex items-center justify-center shadow-lg"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    >
                      <Trophy className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute top-1/2 -right-2 transform -translate-y-1/2">
                    <motion.div
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-[#98C1D9] to-[#3D5A80] flex items-center justify-center shadow-lg"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    >
                      <Sparkles className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </motion.div>

        {/* Animated school name */}
        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1E293B] mb-3 md:mb-4 px-4 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <TextSplit 
            text="Demo RAJDHANI SCHOOL" 
            animation="wave"
            className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent"
          />
        </motion.h1>

        {/* Tagline with fade-in */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-[#3D5A80] mb-4 md:mb-6 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          Elevating Minds, Inspiring Futures
        </motion.p>

        {/* Subtitle */}
        <motion.p
          className="text-sm md:text-base lg:text-lg text-[#475569] max-w-2xl mx-auto mb-6 md:mb-8 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          Where curiosity meets excellence. We nurture young minds to reach new heights 
          through innovative learning and compassionate guidance.
        </motion.p>

        {/* CTA Buttons with magnetic effect */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <MagneticButton className="inline-block">
            <motion.button
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white font-semibold rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Begin Your Journey
              </span>
            </motion.button>
          </MagneticButton>
          
          <MagneticButton className="inline-block">
            <motion.button
              className="px-6 md:px-8 py-3 md:py-4 border-2 border-[#3D5A80] text-[#3D5A80] font-semibold rounded-full hover:bg-[#3D5A80] hover:text-white active:scale-95 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Explore Programs
              </span>
            </motion.button>
          </MagneticButton>
        </motion.div>

        {/* Animated stats preview */}
        <motion.div
          className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-6 max-w-md md:max-w-lg mx-auto px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          {[
            { icon: Users, value: '1500+', label: 'Students', color: '#3D5A80' },
            { icon: BookOpen, value: '50+', label: 'Programs', color: '#4A6B94' },
            { icon: Trophy, value: '98%', label: 'Success', color: '#98C1D9' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center p-3 md:p-4 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm border border-gray-100"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.5, 
                delay: 2 + i * 0.1,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              whileHover={!isMobile ? { 
                y: -5, 
                boxShadow: `0 10px 30px -5px rgba(61, 90, 128, 0.15)`,
                borderColor: stat.color 
              } : undefined}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.2 + i * 0.1, type: "spring" }}
              >
                <stat.icon className="w-5 h-5 md:w-6 md:h-6 mx-auto mb-1 md:mb-2" style={{ color: stat.color }} />
              </motion.div>
              <motion.div
                className="text-lg md:text-2xl lg:text-3xl font-bold"
                style={{ color: stat.color }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.3 + i * 0.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-xs md:text-sm text-[#64748B]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2">
        <ScrollIndicator />
      </div>
    </section>
  )
}
