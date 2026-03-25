'use client'

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Trophy, Users, Award, Calendar, Star, Sparkles, TrendingUp } from 'lucide-react'

const achievements = [
  { icon: Users, value: 1500, suffix: '+', label: 'Students', color: '#3D5A80' },
  { icon: Award, value: 98, suffix: '%', label: 'Grad Rate', color: '#4A6B94' },
  { icon: Trophy, value: 150, suffix: '+', label: 'Awards', color: '#98C1D9' },
  { icon: Calendar, value: 25, suffix: '+', label: 'Years', color: '#5A7A9E' },
  { icon: Star, value: 50, suffix: '+', label: 'Teachers', color: '#7FB3CC' },
  { icon: TrendingUp, value: 10000, suffix: '+', label: 'Alumni', color: '#3D5A80' },
]

// Animated counter with spring physics
function AnimatedCounter({ value, suffix, inView, color }: { value: number; suffix: string; inView: boolean; color: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const hasAnimated = useRef(false)
  const prefersReducedMotion = useReducedMotion()
  
  useEffect(() => {
    if (!inView || hasAnimated.current) return
    hasAnimated.current = true
    
    // For reduced motion, show final value immediately via RAF (avoids sync setState warning)
    if (prefersReducedMotion) {
      requestAnimationFrame(() => setDisplayValue(value))
      return
    }

    const duration = 2000
    const startTime = Date.now()
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = Math.floor(easeOutQuart * value)
      
      setDisplayValue(currentValue)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    requestAnimationFrame(animate)
  }, [value, inView, prefersReducedMotion])

  return (
    <motion.span
      style={{ color }}
      initial={{ scale: 0.5 }}
      animate={inView ? { scale: 1 } : undefined}
      transition={{ type: "spring", stiffness: 200 }}
    >
      {displayValue.toLocaleString()}{suffix}
    </motion.span>
  )
}

export function AchievementsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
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
      ref={ref}
      id="achievements"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-[#F8F9FA] to-white"
    >
      {/* Animated background */}
      {!isMobile && !prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Animated gradient circles */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(152, 193, 217, 0.15) 0%, transparent 60%)',
            }}
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(61, 90, 128, 0.1) 0%, transparent 60%)',
            }}
            animate={{
              scale: [1.3, 1, 1.3],
              x: [0, -50, 0],
              y: [0, 30, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Floating particles */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-[#98C1D9]/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-[#3D5A80]/10 border border-[#3D5A80]/20 text-[#3D5A80] text-xs md:text-sm mb-4 md:mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Trophy className="w-3 h-3 md:w-4 md:h-4" />
            </motion.div>
            Our Achievements
          </motion.div>
          
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E293B] mb-4 md:mb-6 px-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Numbers That{' '}
            <motion.span
              className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent inline-block"
              animate={prefersReducedMotion ? undefined : {
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Speak Volumes
            </motion.span>
          </motion.h2>
          
          <motion.p
            className="text-base md:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Our track record of excellence speaks for itself. 
            Join thousands of successful alumni.
          </motion.p>
        </div>

        {/* Stats grid with animated counters */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
            >
              <motion.div
                className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-gray-100 shadow-sm text-center relative overflow-hidden"
                whileHover={!isMobile ? { 
                  y: -10,
                  boxShadow: `0 25px 50px -12px ${achievement.color}20`,
                } : undefined}
              >
                {/* Animated ring on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl md:rounded-3xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${achievement.color}10, transparent 50%)`,
                  }}
                />
                
                {/* Animated icon */}
                <motion.div
                  className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 mx-auto mb-3 md:mb-4 rounded-xl md:rounded-2xl flex items-center justify-center relative"
                  style={{ backgroundColor: `${achievement.color}15` }}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.1 + 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 360,
                    transition: { duration: 0.5 }
                  }}
                >
                  <achievement.icon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" style={{ color: achievement.color }} />
                  
                  {/* Pulse effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl md:rounded-2xl"
                    style={{ border: `2px solid ${achievement.color}30` }}
                    animate={isInView ? {
                      scale: [1, 1.4, 1],
                      opacity: [0.5, 0, 0.5],
                    } : undefined}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  />
                </motion.div>
                
                {/* Animated counter value */}
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1 md:mb-2">
                  <AnimatedCounter 
                    value={achievement.value} 
                    suffix={achievement.suffix} 
                    inView={isInView}
                    color={achievement.color}
                  />
                </div>
                
                {/* Label */}
                <div className="text-xs md:text-sm lg:text-base text-[#64748B]">{achievement.label}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Animated testimonial */}
        <motion.div
          className="mt-12 md:mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="max-w-4xl mx-auto p-6 md:p-8 lg:p-12 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white to-[#F8F9FA] border border-gray-100 shadow-xl relative overflow-hidden"
            whileHover={!isMobile ? { scale: 1.01 } : undefined}
          >
            {/* Animated background pattern */}
            {!isMobile && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                  background: [
                    'radial-gradient(circle at 20% 50%, rgba(152, 193, 217, 0.05), transparent 50%)',
                    'radial-gradient(circle at 80% 50%, rgba(61, 90, 128, 0.05), transparent 50%)',
                    'radial-gradient(circle at 20% 50%, rgba(152, 193, 217, 0.05), transparent 50%)',
                  ]
                }}
                transition={{ duration: 10, repeat: Infinity }}
              />
            )}
            
            {/* Animated quote mark */}
            {!isMobile && (
              <motion.div
                className="absolute -top-4 left-8 text-5xl lg:text-6xl text-[#98C1D9] font-serif select-none"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                "
              </motion.div>
            )}
            
            <motion.p
              className="text-base md:text-xl lg:text-2xl text-[#475569] italic leading-relaxed text-center relative z-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Demo RAJDHANI SCHOOL transformed my perspective on learning. The teachers&apos; dedication 
              prepared me not just for college, but for life.
            </motion.p>
            
            <motion.div
              className="mt-6 md:mt-8 flex items-center justify-center gap-3 md:gap-4 relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#3D5A80] to-[#98C1D9] flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
              >
                <span className="text-white font-bold text-sm md:text-base">K</span>
              </motion.div>
              <div className="text-left">
                <div className="text-[#1E293B] font-semibold text-sm md:text-base">Kalpesh</div>
                <div className="text-[#64748B] text-xs md:text-sm">Class of 2020 • Harvard University</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
