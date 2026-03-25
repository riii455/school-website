'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { 
  HeroSection, 
  AboutSection, 
  ProgramsSection, 
  AchievementsSection, 
  EventsSection,
  AnnouncementsSection,
  ContactSection 
} from '@/components/sections'
import { ScrollProgressBar } from '@/components/animations'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA]">
      {/* Scroll progress indicator */}
      <ScrollProgressBar />
      
      {/* Fixed header */}
      <Header />
      
      {/* Main content */}
      <main className="flex-1">
        {/* Hero - Floating logo, antigravity entrance */}
        <HeroSection />
        
        {/* Announcements - News, offers, scholarships with images from Google Sheets */}
        <AnnouncementsSection />
        
        {/* About - Rising 3D cards with Vision, Mission, Values */}
        <AboutSection />
        
        {/* Programs - Grid of program cards with hover effects */}
        <ProgramsSection />
        
        {/* Achievements - Parallax stats with animated counters */}
        <AchievementsSection />
        
        {/* Events - Horizontal scrolling timeline */}
        <EventsSection />
        
        {/* Contact - Split layout with form and info */}
        <ContactSection />
      </main>
      
      {/* Sticky footer */}
      <Footer />
    </div>
  )
}
