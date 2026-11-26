import React, { useState, useEffect } from 'react'
import {
  Menu,
  X,
  FileText,
  Send,
} from 'lucide-react'
import kariImage from '../assets/kariimage.jpeg'
import ImageModal from './ImageModal'

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact']
      const scrollPosition = window.scrollY + 120

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      {/* Full-Width Sticky Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-sm'
            : 'bg-white/80 backdrop-blur-md border-b border-slate-200/70'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            
            {/* Brand Logo & Profile Avatar (Click photo for Full Image) */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsImageModalOpen(true)}
                className="relative group cursor-pointer focus:outline-none"
                title="Click to view full photo"
              >
                <img
                  src={kariImage}
                  alt="Karishma Sahu"
                  className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-indigo-500/20 group-hover:ring-indigo-600 group-hover:scale-105 transition-all shadow-xs"
                />
              </button>

              <a href="#home" className="flex flex-col text-left group">
                <span className="font-bold text-slate-900 text-sm sm:text-base tracking-tight group-hover:text-indigo-600 transition-colors leading-snug">
                  Karishma Sahu
                </span>
                <span className="text-[11px] text-slate-500 font-medium leading-none">
                  Senior Frontend Developer
                </span>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '')
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-indigo-600 bg-indigo-50/90'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            {/* Action CTAs */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs transition-colors"
                title="View & Download Resume"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Hire Me</span>
              </a>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={onOpenResume}
                className="p-1.5 rounded-lg bg-white text-indigo-600 border border-slate-200 shadow-xs"
                title="Resume"
              >
                <FileText className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 shadow-lg">
            <div className="flex flex-col gap-1 text-left">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-indigo-600 bg-indigo-50 font-bold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-1 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenResume()
                  }}
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200"
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>View Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-indigo-600 text-white font-semibold text-xs shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Contact Karishma</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Full-Screen Image Lightbox Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        imageSrc={kariImage}
        caption="Karishma Sahu • Senior Frontend Developer"
      />
    </>
  )
}
