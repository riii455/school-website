'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
]

const resources = [
  { label: 'Student Portal', href: '#' },
  { label: 'Parent Resources', href: '#' },
  { label: 'Library', href: '#' },
  { label: 'Alumni Network', href: '#' },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export function Footer() {
  const prefersReducedMotion = useReducedMotion()
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  }, [])

  const scrollToSection = (href: string) => {
    if (href === '#') return
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative bg-[#3D5A80]">
      <div className="container mx-auto px-4 relative z-10">
        {/* Main footer content */}
        <div className="py-10 md:py-16 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand section */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <motion.div
              className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6"
              whileHover={!isMobile ? { scale: 1.02 } : undefined}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center">
                <GraduationCap className="w-5 h-5 md:w-7 md:h-7 text-[#3D5A80]" />
              </div>
              <span className="text-lg md:text-2xl font-bold text-white">RAJDHANI SCHOOL</span>
            </motion.div>
            <p className="text-[#98C1D9] mb-4 md:mb-6 leading-relaxed text-xs md:text-sm">
              Elevating minds and inspiring futures since 1999. 
              We are committed to excellence in education.
            </p>
            
            {/* Social links */}
            <div className="flex gap-2 md:gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#4A6B94] flex items-center justify-center text-[#98C1D9] hover:bg-white hover:text-[#3D5A80] transition-all"
                  whileHover={!isMobile ? { scale: 1.1, y: -2 } : undefined}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 md:w-5 md:h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm md:text-lg mb-3 md:mb-6">Quick Links</h3>
            <ul className="space-y-2 md:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    className="text-[#98C1D9] hover:text-white transition-colors text-xs md:text-sm"
                    whileHover={!isMobile ? { x: 3 } : undefined}
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-sm md:text-lg mb-3 md:mb-6">Resources</h3>
            <ul className="space-y-2 md:space-y-3">
              {resources.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    className="text-[#98C1D9] hover:text-white transition-colors text-xs md:text-sm"
                    whileHover={!isMobile ? { x: 3 } : undefined}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold text-sm md:text-lg mb-3 md:mb-6">Contact Us</h3>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2 md:gap-3">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#98C1D9] shrink-0 mt-0.5" />
                <span className="text-[#98C1D9] text-xs md:text-sm">123 Education Lane, City</span>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-[#98C1D9] shrink-0" />
                <span className="text-[#98C1D9] text-xs md:text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-[#98C1D9] shrink-0" />
                <span className="text-[#98C1D9] text-xs md:text-sm">info@rajdhani.edu</span>
              </li>
            </ul>
            
            {/* Newsletter - hidden on very small screens */}
            <div className="mt-4 md:mt-6 hidden sm:block">
              <h4 className="text-white font-medium mb-2 md:mb-3 text-xs md:text-sm">Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-3 md:px-4 py-2 md:py-2.5 rounded-lg bg-[#4A6B94] border border-[#5A7A9E] text-white placeholder-[#98C1D9]/60 focus:border-[#98C1D9] focus:outline-none text-xs md:text-sm"
                />
                <motion.button
                  className="px-3 md:px-4 py-2 md:py-2.5 bg-[#98C1D9] text-[#3D5A80] rounded-lg font-medium hover:bg-white transition-colors text-xs md:text-sm"
                  whileHover={!isMobile ? { scale: 1.02 } : undefined}
                  whileTap={{ scale: 0.98 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-4 md:py-6 border-t border-[#4A6B94] flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
          <p className="text-[#98C1D9] text-xs text-center md:text-left">
            © 2025 Demo RAJDHANI SCHOOL. All rights reserved.
          </p>
          <div className="flex gap-4 md:gap-6 text-xs">
            <a href="#" className="text-[#98C1D9] hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-[#98C1D9] hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-[#98C1D9] hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
