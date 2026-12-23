import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { HERO } from '../data/constants.js'

export default function Hero() {
  const prefersReduced = useReducedMotion()

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-14 overflow-hidden"
    >
      {/* Subtle Left-to-Right Readability Gradient Over Global 3D Scene */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(2,7,17,0.74) 0%, rgba(2,7,17,0.36) 52%, rgba(2,7,17,0.12) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction, Identity, CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            {/* System Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 rounded-full border border-[#202D43] bg-[#100A23]/80 backdrop-blur-md mb-8">
              <span className="flex items-center gap-2 text-xs text-[#35D5E8]">
                <span className="w-2 h-2 rounded-full bg-[#35D5E8] animate-pulse" />
                {HERO.systemTag}
              </span>
              <span className="text-[#202D43] hidden sm:inline">|</span>
              <span className="text-xs text-[#A6B0C3] hidden sm:inline">
                {HERO.statusText}
              </span>
            </div>

            {/* Name Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-bold tracking-tight leading-[1.04] text-[#F4F6FC] mb-5">
              I&apos;m <span className="accent-gradient-text">{HERO.name}.</span>
            </h1>

            {/* Roles */}
            <p className="text-xl sm:text-2xl font-medium text-[#F4F6FC]/95 tracking-tight mb-3">
              {HERO.roles.join(' | ')}.
            </p>

            {/* Credentials */}
            <p className="text-sm sm:text-base text-[#8B7CFF] tracking-wide mb-6">
              {HERO.credentials}
            </p>

            {/* Statement */}
            <p className="text-base sm:text-lg text-[#A6B0C3] max-w-xl leading-relaxed mb-6">
              {HERO.tagline}
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-[#A6B0C3] mb-9">
              <FiMapPin className="text-[#35D5E8] shrink-0" size={15} />
              <span>Location: {HERO.location}</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#projects')
                }}
                className="btn-studio-primary"
              >
                Explore My Work
                <FiArrowUpRight size={17} />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#contact')
                }}
                className="btn-studio-secondary"
              >
                Let&apos;s Connect
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Portrait Presentation */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[390px] lg:h-[390px] xl:w-[420px] xl:h-[420px] flex items-center justify-center">
              {/* Soft Atmospheric Cyan & Violet Outer Glow */}
              <div
                className="absolute -inset-6 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(53,213,232,0.22) 0%, rgba(139,124,255,0.2) 45%, transparent 72%)',
                }}
                aria-hidden="true"
              />

              {/* Gentle Animated Light Ring */}
              <div
                className={`absolute -inset-2 rounded-full pointer-events-none ${
                  prefersReduced ? '' : 'portrait-ring-spin'
                }`}
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(53,213,232,0.75) 0deg, transparent 85deg, rgba(139,124,255,0.65) 180deg, transparent 265deg, rgba(65,105,225,0.75) 360deg)',
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
                  WebkitMask:
                    'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
                }}
                aria-hidden="true"
              />

              {/* Outer Double-Border Frame */}
              <div className="relative w-full h-full rounded-full p-2 sm:p-2.5 border border-[#8B7CFF]/55 bg-[#020711]/80 shadow-[0_24px_60px_-15px_rgba(65,105,225,0.45)]">
                {/* Inner Cyan-Violet Framed Circular Crop */}
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#35D5E8]/75 bg-[#100A23]">
                  <img
                    src="/assets/GK.jpg"
                    alt="Gokul Raja G — Developer, Designer, Innovator"
                    className="w-full h-full object-cover object-[50%_18%]"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 lg:mt-16 flex items-center justify-between border-t border-[#202D43]/80 pt-6">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#about')
            }}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-widest text-[#A6B0C3] hover:text-[#35D5E8] transition-colors"
          >
            <FiArrowDown size={14} className={prefersReduced ? '' : 'animate-bounce'} />
            Scroll to explore
          </a>
          <span className="text-xs text-[#A6B0C3]/70 hidden sm:inline">
            GOKUL // PORTFOLIO 2026
          </span>
        </div>
      </div>
    </section>
  )
}
