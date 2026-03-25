'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { FlaskConical, Palette, Calculator, Globe2, Cpu, Trophy, Sparkles, ArrowRight, Rocket } from 'lucide-react'
import { StaggerContainer, staggerItem, MagneticButton, GlowEffect } from '../animations'

const programs = [
  { icon: FlaskConical, name: 'Science', color: '#3D5A80', gradient: 'from-[#3D5A80] to-[#4A6B94]', description: 'Physics, Chemistry, Biology' },
  { icon: Palette, name: 'Arts', color: '#4A6B94', gradient: 'from-[#98C1D9] to-[#7FB3CC]', description: 'Visual arts, Design' },
  { icon: Calculator, name: 'Mathematics', color: '#98C1D9', gradient: 'from-[#3D5A80] to-[#98C1D9]', description: 'Calculus, Statistics' },
  { icon: Globe2, name: 'Languages', color: '#5A7A9E', gradient: 'from-[#4A6B94] to-[#3D5A80]', description: 'English, Spanish, French' },
  { icon: Cpu, name: 'Technology', color: '#7FB3CC', gradient: 'from-[#98C1D9] to-[#3D5A80]', description: 'CS, AI, Robotics' },
  { icon: Trophy, name: 'Sports', color: '#3D5A80', gradient: 'from-[#3D5A80] to-[#5A7A9E]', description: 'Football, Basketball' },
]

export function ProgramsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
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
      id="programs"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-[#F8F9FA] to-white"
    >
      {/* Animated grid pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(61, 90, 128, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.2 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
        
        {/* Animated circles */}
        {!isMobile && !prefersReducedMotion && (
          <>
            <motion.div
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(152, 193, 217, 0.15) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(61, 90, 128, 0.1) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header with entrance animation */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-[#98C1D9]/20 border border-[#98C1D9]/30 text-[#3D5A80] text-xs md:text-sm mb-4 md:mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Rocket className="w-3 h-3 md:w-4 md:h-4" />
            </motion.div>
            Our Programs
          </motion.div>
          
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E293B] mb-4 md:mb-6 px-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Explore Our{' '}
            <motion.span
              className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent inline-block"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Academic Excellence
            </motion.span>
          </motion.h2>
          
          <motion.p
            className="text-base md:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Comprehensive programs designed to unlock every student&apos;s potential 
            and prepare them for success.
          </motion.p>
        </div>

        {/* Programs grid with stagger animation */}
        <StaggerContainer staggerDelay={0.08} className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="group relative"
            >
              <motion.div
                className="h-full p-4 md:p-5 lg:p-6 rounded-xl md:rounded-2xl bg-white border border-gray-100 shadow-sm cursor-pointer overflow-hidden"
                whileHover={!isMobile ? { 
                  y: -8, 
                  boxShadow: '0 20px 40px -10px rgba(61, 90, 128, 0.15)',
                  borderColor: program.color + '30'
                } : undefined}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated background on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${program.color}10, transparent 50%)`,
                  }}
                />
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-3 md:gap-4">
                  {/* Animated icon */}
                  <motion.div
                    className={`w-10 h-10 md:w-12 md:h-14 lg:w-14 lg:h-14 rounded-lg md:rounded-xl bg-gradient-to-br ${program.gradient} flex items-center justify-center shrink-0 shadow-md`}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.3 }
                    }}
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    <program.icon className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white" />
                  </motion.div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <motion.h3 
                      className="text-base md:text-lg lg:text-xl font-bold text-[#1E293B] mb-1 md:mb-2"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.1 }}
                    >
                      {program.name}
                    </motion.h3>
                    <motion.p 
                      className="text-xs md:text-sm text-[#64748B]"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.15 }}
                    >
                      {program.description}
                    </motion.p>
                  </div>
                </div>
                
                {/* Animated arrow on hover */}
                <motion.div
                  className="absolute bottom-3 right-3 md:bottom-4 md:right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: program.color }}
                  initial={{ x: -10, opacity: 0 }}
                  whileHover={{ x: 0 }}
                >
                  <span className="text-xs md:text-sm font-medium">Learn</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </motion.div>

                {/* Corner decoration */}
                <motion.div
                  className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-xl md:rounded-tr-2xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div
                    className="absolute -top-8 -right-8 w-16 h-16 rotate-45"
                    style={{ background: `linear-gradient(135deg, ${program.color}20, transparent)` }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* CTA with magnetic effect */}
        <motion.div
          className="text-center mt-10 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <MagneticButton className="inline-block">
            <motion.button
              className="group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white font-semibold rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                View All Programs
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </span>
            </motion.button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
