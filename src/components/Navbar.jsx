import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { NAV_LINKS } from '../data/constants.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)

      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#020711]/88 backdrop-blur-xl border-b border-[#202D43]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        {/* Brand (Left) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('#home')
          }}
          className="flex items-center gap-2.5 group focus:outline-none justify-self-start"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden border border-[#35D5E8]/60 bg-[#100A23] shadow-[0_0_12px_rgba(53,213,232,0.25)] group-hover:border-[#8B7CFF] transition-colors shrink-0">
            <img
              src="/assets/GK.jpg"
              alt="GK"
              className="w-full h-full object-cover object-[50%_18%]"
            />
          </span>
          <span className="font-bold tracking-wider text-[#F4F6FC] text-sm sm:text-base group-hover:text-[#35D5E8] transition-colors">
            GK
          </span>
        </a>

        {/* Desktop Links (True Horizontal Center) */}
        <div className="hidden lg:flex items-center justify-center gap-5 justify-self-center">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = activeSection === href.replace('#', '')
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(href)
                }}
                className={`relative text-[13.5px] font-medium transition-colors py-0.5 whitespace-nowrap ${
                  isActive ? 'text-[#F4F6FC]' : 'text-[#A6B0C3] hover:text-[#F4F6FC]'
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4169E1] via-[#35D5E8] to-[#8B7CFF] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right Balance / Mobile Toggle */}
        <div className="flex items-center justify-end justify-self-end">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#030F1B]/96 backdrop-blur-xl border-b border-[#202D43] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = activeSection === href.replace('#', '')
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(href)
                    }}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#35D5E8] bg-[#100A23]/80 border border-[#4169E1]/50'
                        : 'text-[#A6B0C3] hover:text-[#F4F6FC] hover:bg-[#100A23]/50'
                    }`}
                  >
                    {label}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
