import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const GlobalScene3D = lazy(() => import('./components/GlobalScene3D.jsx'))

const WELCOME_SESSION_KEY = 'gk_welcome_seen'

function App() {
  const prefersReduced = useReducedMotion()
  const [showLoader, setShowLoader] = useState(() => {
    try {
      return sessionStorage.getItem(WELCOME_SESSION_KEY) !== '1'
    } catch {
      return true
    }
  })
  const [scene, setScene] = useState(1)
  const [greetingIndex, setGreetingIndex] = useState(0)
  const [statusKey, setStatusKey] = useState('init')
  const [assetsReady, setAssetsReady] = useState(false)

  const finishWelcome = useCallback(() => {
    try {
      sessionStorage.setItem(WELCOME_SESSION_KEY, '1')
    } catch {
      // Ignore storage restrictions
    }
    setShowLoader(false)
  }, [])

  useEffect(() => {
    if (!showLoader) return

    let cancelled = false
    const timers = []

    const waitForLoad = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve()
      } else {
        window.addEventListener('load', resolve, { once: true })
      }
    })

    const waitForFonts = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve()

    const readyPromise = Promise.race([
      Promise.all([waitForLoad, waitForFonts]),
      new Promise((resolve) => timers.push(setTimeout(resolve, 9500))),
    ]).then(() => {
      if (!cancelled) setAssetsReady(true)
    })

    if (prefersReduced) {
      timers.push(setTimeout(() => !cancelled && setScene(2), 250))
      timers.push(setTimeout(() => !cancelled && setStatusKey('online'), 600))
      Promise.all([
        readyPromise,
        new Promise((resolve) => timers.push(setTimeout(resolve, 900))),
      ]).then(() => {
        if (cancelled) return
        setScene(4)
        timers.push(setTimeout(() => !cancelled && finishWelcome(), 450))
      })

      return () => {
        cancelled = true
        timers.forEach(clearTimeout)
      }
    }

    // Full 4-scene cinematic sequence (~7.8s total, min 5s, max 10s)
    timers.push(setTimeout(() => !cancelled && setStatusKey('env'), 1000))
    timers.push(
      setTimeout(() => {
        if (cancelled) return
        setScene(2)
        setStatusKey('creative')
      }, 1900)
    )
    timers.push(
      setTimeout(() => {
        if (cancelled) return
        setScene(3)
        setGreetingIndex(0)
        setStatusKey('connect')
      }, 3800)
    )
    timers.push(setTimeout(() => !cancelled && setGreetingIndex(1), 4900))
    timers.push(setTimeout(() => !cancelled && setGreetingIndex(2), 6000))

    // Wait for minimum 7.0s intro AND real asset readiness before Scene 4
    const minDurationPromise = new Promise((resolve) => {
      timers.push(setTimeout(resolve, 7000))
    })

    Promise.all([readyPromise, minDurationPromise]).then(() => {
      if (cancelled) return
      setScene(4)
      setStatusKey('online')
      timers.push(setTimeout(() => !cancelled && finishWelcome(), 950))
    })

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [showLoader, prefersReduced, finishWelcome])

  return (
    <>
      {/* Atmospheric Midnight Backdrop & Grid */}
      <div className="studio-backdrop" aria-hidden="true" />
      <div className="studio-grid" aria-hidden="true" />

      {/* Global 3D Technology Environment Behind Welcome & All Pages */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Suspense fallback={null}>
          <GlobalScene3D />
        </Suspense>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 75% at 65% 45%, rgba(2, 7, 17, 0.1) 0%, rgba(2, 7, 17, 0.45) 100%)',
          }}
        />
      </div>

      {/* Custom GK Cinematic Welcome Screen */}
      <AnimatePresence>
        {showLoader && (
          <Loader
            key="gk-loader"
            scene={scene}
            greetingIndex={greetingIndex}
            statusKey={statusKey}
            assetsReady={assetsReady}
            onSkip={finishWelcome}
          />
        )}
      </AnimatePresence>

      {/* Foreground Content with Subtle Zoom + Fade Reveal */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
        animate={{
          opacity: showLoader ? 0 : 1,
          scale: showLoader ? (prefersReduced ? 1 : 0.985) : 1,
        }}
        transition={{ duration: prefersReduced ? 0.15 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </>
  )
}

export default App
