'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Send, Clock, Sparkles } from 'lucide-react'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)
  
  // Proper mobile detection after hydration to avoid SSR mismatch
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section
      id="contact"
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
            Contact Us
          </motion.div>
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E293B] mb-4 md:mb-6 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Let&apos;s Start a{' '}
            <span className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent">
              Conversation
            </span>
          </motion.h2>
          <motion.p
            className="text-base md:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Ready to begin your journey? We&apos;re here to help.
          </motion.p>
        </div>

        {/* Contact grid - stacked on mobile */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact info */}
          <motion.div
            className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-gray-100 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-6 md:mb-8">Get in Touch</h3>
            
            {/* Contact items */}
            <div className="space-y-4 md:space-y-6">
              <motion.div
                className="flex items-start gap-3 md:gap-4"
                whileHover={!isMobile ? { x: 5 } : undefined}
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-[#3D5A80]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-[#3D5A80]" />
                </div>
                <div>
                  <div className="text-[#1E293B] font-medium text-sm md:text-base">Our Location</div>
                  <div className="text-[#64748B] text-xs md:text-sm">123 Education Lane, City</div>
                </div>
              </motion.div>
              
              <motion.div
                className="flex items-start gap-3 md:gap-4"
                whileHover={!isMobile ? { x: 5 } : undefined}
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-[#98C1D9]/25 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 md:w-6 md:h-6 text-[#3D5A80]" />
                </div>
                <div>
                  <div className="text-[#1E293B] font-medium text-sm md:text-base">Phone</div>
                  <div className="text-[#64748B] text-xs md:text-sm">+1 (555) 123-4567</div>
                </div>
              </motion.div>
              
              <motion.div
                className="flex items-start gap-3 md:gap-4"
                whileHover={!isMobile ? { x: 5 } : undefined}
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-[#3D5A80]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#3D5A80]" />
                </div>
                <div>
                  <div className="text-[#1E293B] font-medium text-sm md:text-base">Email</div>
                  <div className="text-[#64748B] text-xs md:text-sm">info@rajdhani.edu</div>
                </div>
              </motion.div>
              
              <motion.div
                className="flex items-start gap-3 md:gap-4"
                whileHover={!isMobile ? { x: 5 } : undefined}
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-[#98C1D9]/25 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 md:w-6 md:h-6 text-[#3D5A80]" />
                </div>
                <div>
                  <div className="text-[#1E293B] font-medium text-sm md:text-base">Office Hours</div>
                  <div className="text-[#64748B] text-xs md:text-sm">Mon - Fri: 8:00 AM - 5:00 PM</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-gray-100 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-6 md:mb-8">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              {/* Name */}
              <div>
                <label className="block text-[#3D5A80] text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-[#F8F9FA] border border-gray-200 text-[#1E293B] placeholder-[#94A3B8] focus:border-[#3D5A80] focus:outline-none focus:ring-2 focus:ring-[#3D5A80]/15 transition-all text-sm md:text-base"
                  placeholder="Kalpesh"
                />
              </div>
              
              {/* Email */}
              <div>
                <label className="block text-[#3D5A80] text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-[#F8F9FA] border border-gray-200 text-[#1E293B] placeholder-[#94A3B8] focus:border-[#3D5A80] focus:outline-none focus:ring-2 focus:ring-[#3D5A80]/15 transition-all text-sm md:text-base"
                  placeholder="kalpesh@example.com"
                />
              </div>
              
              {/* Message */}
              <div>
                <label className="block text-[#3D5A80] text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-[#F8F9FA] border border-gray-200 text-[#1E293B] placeholder-[#94A3B8] focus:border-[#3D5A80] focus:outline-none focus:ring-2 focus:ring-[#3D5A80]/15 transition-all resize-none text-sm md:text-base"
                  placeholder="How can we help?"
                />
              </div>
              
              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full py-3 md:py-4 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white font-semibold rounded-lg md:rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm md:text-base"
                whileHover={!isMobile ? { y: -2 } : undefined}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-4 h-4 md:w-5 md:h-5" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
