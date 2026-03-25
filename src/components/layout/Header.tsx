'use client'

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useState, useMemo } from 'react'
import { GraduationCap, Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])
  
  const { scrollY } = useScroll()
  const backgroundColor = useTransform(
    scrollY,
    [0, 80],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.98)']
  )
  const borderColor = useTransform(
    scrollY,
    [0, 80],
    ['rgba(61, 90, 128, 0)', 'rgba(61, 90, 128, 0.08)']
  )

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsOpen(false)
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor,
        borderBottomWidth: 1,
        borderBottomColor: borderColor,
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 md:gap-3 cursor-pointer"
            whileHover={!isMobile ? { scale: 1.02 } : undefined}
            onClick={() => scrollToSection('#')}
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#3D5A80] to-[#98C1D9] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <span className="text-base md:text-xl font-bold text-[#3D5A80]">RAJDHANI SCHOOL</span>
          </motion.div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToSection(item.href)}
                className="text-[#475569] hover:text-[#3D5A80] transition-colors relative group font-medium text-sm lg:text-base"
                whileHover={{ y: -1 }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <motion.button
            className="hidden md:block px-5 lg:px-6 py-2 lg:py-2.5 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white font-medium rounded-full text-sm shadow-sm"
            whileHover={!isMobile ? { scale: 1.02, y: -1 } : undefined}
            whileTap={{ scale: 0.98 }}
          >
            Apply Now
          </motion.button>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#3D5A80] p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile navigation */}
        <motion.div
          className="md:hidden overflow-hidden"
          initial={false}
          animate={{
            height: isOpen ? 'auto' : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.25 }}
        >
          <nav className="py-3 space-y-1 bg-white/95 backdrop-blur-lg rounded-xl mb-3 shadow-lg border border-gray-100">
            {navItems.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-4 py-3 text-[#475569] hover:text-[#3D5A80] hover:bg-[#F8F9FA] rounded-lg transition-colors text-sm"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {item.label}
              </motion.button>
            ))}
            <div className="px-4 pt-2">
              <motion.button
                className="w-full py-3 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white font-medium rounded-full shadow-sm text-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Apply Now
              </motion.button>
            </div>
          </nav>
        </motion.div>
      </div>
    </motion.header>
  )
}
