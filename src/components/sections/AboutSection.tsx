'use client'

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Target, Compass, Heart, Sparkles, ArrowRight } from 'lucide-react'
import { StaggerContainer, staggerItem, GlowEffect, TextSplit, ParallaxScroll } from '../animations'

const aboutCards = [
  {
    icon: Target,
    title: 'Our Vision',
    description: 'To be a beacon of educational excellence, empowering students to become innovative thinkers and compassionate leaders.',
    color: '#3D5A80',
    gradient: 'from-[#3D5A80] to-[#4A6B94]',
  },
  {
    icon: Compass,
    title: 'Our Mission',
    description: 'We provide transformative education that nurtures intellectual curiosity and prepares students for success.',
    color: '#4A6B94',
    gradient: 'from-[#98C1D9] to-[#7FB3CC]',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Integrity, Excellence, Innovation, and Community form the foundation of everything we do.',
    color: '#98C1D9',
    gradient: 'from-[#3D5A80] to-[#98C1D9]',
  },
]

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [isMobile, setIsMobile] = useState(false)
  
  // Proper mobile detection after hydration to avoid SSR mismatch
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-[#F8F9FA] via-white to-[#F8F9FA]"
    >
      {/* Animated background decoration */}
      {!isMobile && !prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 1 }}
          >
            <ParallaxScroll speed={0.3} className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#98C1D9]/10 blur-3xl" />
            <ParallaxScroll speed={-0.2} className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#3D5A80]/8 blur-3xl" />
          </motion.div>
          
          {/* Animated lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <motion.line
              x1="0" y1="20%" x2="100%" y2="20%"
              stroke="#98C1D9"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isInView ? 1 : 0 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
            <motion.line
              x1="0" y1="80%" x2="100%" y2="80%"
              stroke="#3D5A80"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isInView ? 1 : 0 }}
              transition={{ duration: 2, delay: 0.8 }}
            />
          </svg>
        </>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header with text animation */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-[#3D5A80]/10 border border-[#3D5A80]/20 text-[#3D5A80] text-xs md:text-sm mb-4 md:mb-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
            </motion.div>
            About Us
          </motion.div>
          
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E293B] mb-4 md:mb-6 px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <TextSplit 
              text="Discover What Makes Us" 
              className="block"
            />
            <motion.span
              className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Different
            </motion.span>
          </motion.h2>
          
          <motion.p
            className="text-base md:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            For over 25 years, we&apos;ve been committed to providing exceptional education 
            that prepares students not just for exams, but for life.
          </motion.p>
        </div>

        {/* Animated cards with stagger */}
        <StaggerContainer staggerDelay={0.15} className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {aboutCards.map((card, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${card.color}15, transparent 70%)`,
                }}
              />
              
              <motion.div
                className="relative h-full p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                whileHover={!isMobile ? { 
                  y: -8,
                  borderColor: card.color + '40',
                } : undefined}
              >
                {/* Animated icon container */}
                <motion.div
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 md:mb-6 shadow-lg`}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                  }}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 10,
                    transition: { duration: 0.2 }
                  }}
                >
                  <card.icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                </motion.div>
                
                {/* Title with slide-in */}
                <motion.h3 
                  className="text-xl md:text-2xl font-bold text-[#1E293B] mb-3 md:mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.1 }}
                >
                  {card.title}
                </motion.h3>
                
                {/* Description */}
                <motion.p 
                  className="text-sm md:text-base text-[#475569] leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.2 }}
                >
                  {card.description}
                </motion.p>
                
                {/* Animated decorative line */}
                <motion.div
                  className={`mt-4 md:mt-6 h-1 rounded-full bg-gradient-to-r ${card.gradient}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: 80 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3, duration: 0.5 }}
                />
                
                {/* Hover arrow */}
                <motion.div
                  className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  <ArrowRight className="w-5 h-5" style={{ color: card.color }} />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Bottom decorative element */}
        <motion.div
          className="mt-16 md:mt-20 flex justify-center"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <motion.div
            className="flex items-center gap-4"
            animate={!prefersReducedMotion && !isMobile ? {
              scale: [1, 1.1, 1],
            } : undefined}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.div
              className="w-12 h-px bg-gradient-to-r from-transparent to-[#3D5A80]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            />
            <motion.div
              className="w-3 h-3 rounded-full bg-[#3D5A80]"
              animate={!prefersReducedMotion ? {
                boxShadow: [
                  "0 0 0 0 rgba(61, 90, 128, 0.4)",
                  "0 0 0 10px rgba(61, 90, 128, 0)",
                  "0 0 0 0 rgba(61, 90, 128, 0)",
                ]
              } : undefined}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="w-12 h-px bg-gradient-to-l from-transparent to-[#3D5A80]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
