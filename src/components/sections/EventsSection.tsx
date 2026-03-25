'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Calendar, ArrowRight, Sparkles } from 'lucide-react'

const events = [
  {
    date: 'Jan 15',
    title: 'Science Fair 2025',
    description: 'Annual science exhibition',
    type: 'Academic',
    color: 'from-[#3D5A80] to-[#4A6B94]',
  },
  {
    date: 'Feb 20',
    title: 'Art Festival',
    description: 'Celebrating creativity',
    type: 'Cultural',
    color: 'from-[#98C1D9] to-[#7FB3CC]',
  },
  {
    date: 'Mar 10',
    title: 'Sports Day',
    description: 'Athletic competition',
    type: 'Sports',
    color: 'from-[#3D5A80] to-[#98C1D9]',
  },
  {
    date: 'Apr 05',
    title: 'Tech Summit',
    description: 'Student tech projects',
    type: 'Technology',
    color: 'from-[#4A6B94] to-[#3D5A80]',
  },
  {
    date: 'May 25',
    title: 'Graduation',
    description: 'Class of 2025',
    type: 'Ceremony',
    color: 'from-[#98C1D9] to-[#3D5A80]',
  },
]

export function EventsSection() {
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
      id="events"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-[#F8F9FA] via-white to-[#F8F9FA]"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-[#3D5A80]/10 border border-[#3D5A80]/20 text-[#3D5A80] text-xs md:text-sm mb-4 md:mb-6"
          >
            <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
            Upcoming Events
          </motion.div>
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E293B] mb-4 md:mb-6 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Mark Your{' '}
            <span className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent">
              Calendar
            </span>
          </motion.h2>
          <motion.p
            className="text-base md:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Stay connected with our vibrant school community.
          </motion.p>
        </div>

        {/* Events grid - vertical on mobile, horizontal scroll on desktop */}
        <div className={isMobile ? "grid grid-cols-1 gap-3 max-w-md mx-auto" : "flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"}>
          {events.map((event, index) => (
            <motion.div
              key={index}
              className={isMobile ? "" : "flex-shrink-0 w-72 snap-center"}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: isMobile ? 0 : index * 0.05 }}
            >
              <motion.div
                className="p-4 md:p-5 rounded-xl md:rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                whileHover={!isMobile ? { y: -5 } : undefined}
              >
                {/* Date badge */}
                <div className={`inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full bg-gradient-to-r ${event.color} text-white text-xs font-medium mb-3`}>
                  <Calendar className="w-3 h-3" />
                  {event.date}
                </div>
                
                {/* Content */}
                <h3 className="text-base md:text-lg font-bold text-[#1E293B] mb-1 md:mb-2">{event.title}</h3>
                <p className="text-xs md:text-sm text-[#64748B] mb-3">{event.description}</p>
                
                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] md:text-xs text-[#3D5A80] uppercase tracking-wider font-medium">{event.type}</span>
                  <motion.button
                    className="flex items-center gap-1 text-[#3D5A80] text-xs md:text-sm"
                    whileHover={{ x: 3 }}
                  >
                    Details <ArrowRight className="w-3 h-3" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          className="text-center mt-8 md:mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.button
            className="px-6 md:px-8 py-3 md:py-4 border-2 border-[#3D5A80] text-[#3D5A80] font-semibold rounded-full hover:bg-[#3D5A80] hover:text-white active:scale-95 transition-all"
            whileHover={!isMobile ? { scale: 1.02, y: -3 } : undefined}
            whileTap={{ scale: 0.98 }}
          >
            View All Events
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
