'use client'

import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  Bell, Gift, GraduationCap, Calendar, Info, ExternalLink, X, 
  RefreshCw, Sparkles, Clock, ChevronRight, Megaphone, Star,
  TrendingUp, Users, ImageIcon
} from 'lucide-react'

interface Announcement {
  id: string
  title: string
  description: string
  imageUrl: string | null
  date: string
  type: 'offer' | 'scholarship' | 'notification' | 'event' | 'admission' | 'general'
  priority: number
  link: string | null
  badge: string | null
}

interface AnnouncementsResponse {
  success: boolean
  data: Announcement[]
  lastUpdated: string
  error?: string
}

// Image component that handles Google Drive images properly
function AnnouncementImage({ 
  src, 
  alt, 
  className,
  onHover 
}: { 
  src: string
  alt: string
  className?: string
  onHover?: boolean 
}) {
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  // Convert any image URL to use our proxy (handles Google Drive CORS)
  const getImageUrl = (url: string): string => {
    if (!url) return ''
    
    // Use our proxy for all external images to avoid CORS issues
    // This handles Google Drive, and any other image sources
    return `/api/image-proxy?url=${encodeURIComponent(url)}`
  }

  const imageUrl = getImageUrl(src)

  if (error || !imageUrl) {
    return (
      <div className={`${className} bg-gray-100 flex items-center justify-center`}>
        <ImageIcon className="w-12 h-12 text-gray-300" />
      </div>
    )
  }

  return (
    <div className="relative">
      {loading && (
        <div className={`${className} bg-gray-100 animate-pulse absolute inset-0`} />
      )}
      <motion.img
        src={imageUrl}
        alt={alt}
        className={className}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false)
          setError(true)
        }}
        whileHover={onHover ? { scale: 1.05 } : undefined}
        transition={{ duration: 0.4 }}
      />
    </div>
  )
}

const typeConfig = {
  offer: {
    icon: Gift,
    gradient: 'from-orange-500 to-amber-500',
    bgGradient: 'from-orange-50 to-amber-50',
    borderColor: 'border-orange-200',
    badge: 'bg-gradient-to-r from-orange-500 to-amber-500 text-white',
    glow: 'rgba(249, 115, 22, 0.15)',
  },
  scholarship: {
    icon: GraduationCap,
    gradient: 'from-emerald-500 to-teal-500',
    bgGradient: 'from-emerald-50 to-teal-50',
    borderColor: 'border-emerald-200',
    badge: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white',
    glow: 'rgba(16, 185, 129, 0.15)',
  },
  admission: {
    icon: Users,
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-50 to-purple-50',
    borderColor: 'border-violet-200',
    badge: 'bg-gradient-to-r from-violet-500 to-purple-500 text-white',
    glow: 'rgba(139, 92, 246, 0.15)',
  },
  event: {
    icon: Calendar,
    gradient: 'from-[#98C1D9] to-[#7FB3CC]',
    bgGradient: 'from-[#98C1D9]/10 to-[#7FB3CC]/10',
    borderColor: 'border-[#98C1D9]/30',
    badge: 'bg-gradient-to-r from-[#98C1D9] to-[#7FB3CC] text-white',
    glow: 'rgba(152, 193, 217, 0.15)',
  },
  notification: {
    icon: Bell,
    gradient: 'from-red-500 to-rose-500',
    bgGradient: 'from-red-50 to-rose-50',
    borderColor: 'border-red-200',
    badge: 'bg-gradient-to-r from-red-500 to-rose-500 text-white',
    glow: 'rgba(239, 68, 68, 0.15)',
  },
  general: {
    icon: Info,
    gradient: 'from-[#3D5A80] to-[#4A6B94]',
    bgGradient: 'from-[#3D5A80]/5 to-[#98C1D9]/5',
    borderColor: 'border-[#3D5A80]/20',
    badge: 'bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white',
    glow: 'rgba(61, 90, 128, 0.1)',
  },
}

export function AnnouncementsSection() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string>('')
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Fetch announcements
  const fetchAnnouncements = async () => {
    setLoading(true)
    try {
      // Add cache-busting parameter to ensure fresh data
      const cacheBuster = `?t=${Date.now()}`
      const response = await fetch(`/api/announcements${cacheBuster}`, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
        },
      })
      const data = await response.json()
      
      if (data.success) {
        setAnnouncements(data.data)
        setError(null)
      } else {
        setError(data.error || 'Failed to load')
        setAnnouncements(data.data || [])
      }
      setLastUpdated(data.lastUpdated)
    } catch (err) {
      console.error('Fetch error:', err)
      setError('Unable to connect to server')
      setAnnouncements([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnnouncements()
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchAnnouncements, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <section
      id="announcements"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-[#F8F9FA] to-white"
    >
      {/* Animated background */}
      {!isMobile && !prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute top-20 right-20 w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(61, 90, 128, 0.06) 0%, transparent 60%)',
            }}
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 30, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-80 h-80 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(152, 193, 217, 0.08) 0%, transparent 60%)',
            }}
            animate={{
              scale: [1.2, 1, 1.2],
              x: [0, -30, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-gradient-to-r from-[#3D5A80]/10 to-[#98C1D9]/10 border border-[#3D5A80]/20 text-[#3D5A80] text-xs md:text-sm mb-4 md:mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Megaphone className="w-3 h-3 md:w-4 md:h-4" />
            </motion.div>
            Latest Updates
            <motion.span
              className="flex h-2 w-2 relative"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </motion.span>
          </motion.div>

          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E293B] mb-4 md:mb-6 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            News &{' '}
            <span className="bg-gradient-to-r from-[#3D5A80] to-[#98C1D9] bg-clip-text text-transparent">
              Announcements
            </span>
          </motion.h2>

          <motion.p
            className="text-base md:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Stay updated with scholarships, offers, events, and important announcements
          </motion.p>

          {/* Last updated */}
          {lastUpdated && (
            <motion.div
              className="mt-4 flex items-center justify-center gap-2 text-xs md:text-sm text-[#64748B]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Clock className="w-3 h-3 md:w-4 md:h-4" />
              <span>Updated: {new Date(lastUpdated).toLocaleString()}</span>
              <motion.button
                onClick={fetchAnnouncements}
                disabled={loading}
                className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <RefreshCw className={`w-3 h-3 md:w-4 md:h-4 ${loading ? 'animate-spin' : ''}`} />
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Loading State */}
        {loading && announcements.length === 0 && (
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="h-48 md:h-56 rounded-2xl bg-gray-100 animate-pulse"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              />
            ))}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            className="text-center p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-amber-700 text-sm">{error}</p>
          </motion.div>
        )}

        {/* Announcements Grid */}
        {announcements.length > 0 && (
          <motion.div
            className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {announcements.map((announcement, index) => {
              const config = typeConfig[announcement.type]
              const Icon = config.icon

              return (
                <motion.div
                  key={announcement.id}
                  variants={itemVariants}
                  layout
                  className="group cursor-pointer"
                  onClick={() => setSelectedAnnouncement(announcement)}
                  whileHover={!isMobile ? { y: -5 } : undefined}
                >
                  <motion.div
                    className={`relative h-full rounded-2xl md:rounded-3xl border ${config.borderColor} bg-white overflow-hidden shadow-sm`}
                    whileHover={!isMobile ? {
                      boxShadow: `0 20px 40px -15px ${config.glow}`,
                    } : undefined}
                  >
                    {/* Image (if exists) */}
                    {announcement.imageUrl && (
                      <div className="relative h-40 md:h-48 overflow-hidden">
                        <AnnouncementImage
                          src={announcement.imageUrl}
                          alt={announcement.title}
                          className="w-full h-full object-cover"
                          onHover={!isMobile}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        {/* Badge on image */}
                        {announcement.badge && (
                          <motion.div
                            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${config.badge}`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                          >
                            {announcement.badge}
                          </motion.div>
                        )}

                        {/* Type badge */}
                        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700">
                          <Icon className="w-3 h-3" />
                          {announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}
                        </div>
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-4 md:p-5">
                      {/* Title row (for cards without image) */}
                      {!announcement.imageUrl && (
                        <div className="flex items-start gap-3 mb-3">
                          <motion.div
                            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center shrink-0 shadow-md`}
                            whileHover={{ scale: 1.1, rotate: 10 }}
                          >
                            <Icon className="w-5 h-5 text-white" />
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="text-base md:text-lg font-bold text-[#1E293B] mb-1">
                              {announcement.title}
                            </h3>
                            <span className="text-xs text-[#64748B] flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {announcement.date}
                            </span>
                          </div>
                          {announcement.badge && (
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${config.badge}`}>
                              {announcement.badge}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Title (for cards with image) */}
                      {announcement.imageUrl && (
                        <h3 className="text-base md:text-lg font-bold text-[#1E293B] mb-2">
                          {announcement.title}
                        </h3>
                      )}

                      {/* Description */}
                      <p className="text-sm text-[#475569] line-clamp-2 mb-3">
                        {announcement.description}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        {announcement.imageUrl && (
                          <span className="text-xs text-[#64748B] flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {announcement.date}
                          </span>
                        )}
                        <motion.div
                          className="flex items-center gap-1 text-xs md:text-sm font-medium text-[#3D5A80] ml-auto"
                          whileHover={{ x: 3 }}
                        >
                          View Details
                          <ChevronRight className="w-4 h-4" />
                        </motion.div>
                      </div>

                      {/* Link button */}
                      {announcement.link && (
                        <motion.a
                          href={announcement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-3 w-full py-2 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          Learn More
                          <ExternalLink className="w-4 h-4" />
                        </motion.a>
                      )}
                    </div>

                    {/* Priority indicator for top items */}
                    {announcement.priority <= 2 && (
                      <motion.div
                        className="absolute top-3 right-3"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                      </motion.div>
                    )}
                  </motion.div>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && announcements.length === 0 && !error && (
          <motion.div
            className="text-center p-12 rounded-2xl bg-gray-50 border border-gray-200 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No announcements yet</p>
            <p className="text-gray-400 text-sm mt-2">Check back soon for updates</p>
          </motion.div>
        )}

        {/* Source Attribution */}
        <motion.div
          className="mt-8 md:mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xs md:text-sm text-[#94A3B8] flex items-center justify-center gap-2">
            <Sparkles className="w-3 h-3" />
            Synced with Google Sheets
          </p>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedAnnouncement && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAnnouncement(null)}
          >
            <motion.div
              className="relative w-full max-w-lg bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Header */}
              {selectedAnnouncement.imageUrl && (
                <div className="relative h-56 md:h-64">
                  <AnnouncementImage
                    src={selectedAnnouncement.imageUrl}
                    alt={selectedAnnouncement.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  
                  {/* Type badge */}
                  <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full ${typeConfig[selectedAnnouncement.type].badge}`}>
                    {(() => {
                      const Icon = typeConfig[selectedAnnouncement.type].icon
                      return <Icon className="w-4 h-4" />
                    })()}
                    {selectedAnnouncement.type.charAt(0).toUpperCase() + selectedAnnouncement.type.slice(1)}
                  </div>

                  {/* Close button */}
                  <motion.button
                    onClick={() => setSelectedAnnouncement(null)}
                    className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.button>

                  {/* Title on image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                      {selectedAnnouncement.title}
                    </h3>
                    <span className="text-white/80 text-sm flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {selectedAnnouncement.date}
                    </span>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-5 md:p-6">
                {/* Title (if no image) */}
                {!selectedAnnouncement.imageUrl && (
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${typeConfig[selectedAnnouncement.type].gradient} flex items-center justify-center shadow-lg`}>
                        {(() => {
                          const Icon = typeConfig[selectedAnnouncement.type].icon
                          return <Icon className="w-6 h-6 text-white" />
                        })()}
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-bold text-[#1E293B]">
                          {selectedAnnouncement.title}
                        </h3>
                        <span className="text-sm text-[#64748B] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {selectedAnnouncement.date}
                        </span>
                      </div>
                    </div>
                    <motion.button
                      onClick={() => setSelectedAnnouncement(null)}
                      className="p-1.5 hover:bg-gray-100 rounded-full"
                      whileHover={{ scale: 1.1 }}
                    >
                      <X className="w-5 h-5 text-gray-500" />
                    </motion.button>
                  </div>
                )}

                {/* Badge */}
                {selectedAnnouncement.badge && (
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${typeConfig[selectedAnnouncement.type].badge}`}>
                    {selectedAnnouncement.badge}
                  </span>
                )}

                {/* Description */}
                <p className="text-sm md:text-base text-[#475569] leading-relaxed">
                  {selectedAnnouncement.description}
                </p>

                {/* Action Buttons */}
                <div className="mt-6 flex gap-3">
                  <motion.button
                    onClick={() => setSelectedAnnouncement(null)}
                    className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-colors"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Close
                  </motion.button>
                  {selectedAnnouncement.link && (
                    <motion.a
                      href={selectedAnnouncement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 bg-gradient-to-r from-[#3D5A80] to-[#4A6B94] text-white font-medium rounded-xl flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      Learn More
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
