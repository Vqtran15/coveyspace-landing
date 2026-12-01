import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageLink from './PageLink.jsx'
import { List, X } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { trackSignupClick } from '../lib/analytics'
import { LOGIN_URL, START_URL, JOIN_URL } from '../lib/links'

// Sections of the home page. "/#…" works from any page: on the home page it just scrolls.
// How it works isn't here: it's right after the tour, so people reach it by scrolling (the footer links it).
const SECTIONS = [
  { href: '/#faq', label: 'FAQ' },
]

// Section links: a pill that tints jade on hover, with an underline that grows from the middle, so they read
// as links. The page you're on keeps the tint.
const textLink = 'group relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 hover:bg-jade-50 hover:text-jade-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2'
const idle = 'text-stone-700'
const current = 'bg-jade-50 text-jade-700'
const Underline = ({ on }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute left-3.5 right-3.5 bottom-1 h-0.5 rounded-full bg-jade origin-center transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:scale-x-100 ${on ? 'scale-x-100' : 'scale-x-0'}`}
  />
)
const btn = 'inline-flex items-center justify-center rounded-md text-xs uppercase tracking-[0.08em] font-semibold transition-colors'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onChurches = useLocation().pathname === '/churches'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the phone menu with Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav aria-label="Main" className={`sticky top-0 z-50 px-6 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur border-b border-stone-100 shadow-sm py-2.5'
          : 'bg-transparent border-b border-transparent py-4'
      }`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <PageLink to="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-jade flex items-center justify-center">
              <svg viewBox="0 0 256 256" className="w-4 h-4 fill-white" aria-hidden="true">
                <path d="M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z" />
              </svg>
            </span>
            <span className="text-2xl font-bold text-stone-800 tracking-tight">Coveyspace</span>
          </PageLink>

          {/* Desktop links */}
          <div className="hidden sm:flex items-center gap-1">
            {SECTIONS.map(s => (
              <a key={s.href} href={s.href} className={`hidden md:inline-flex ${textLink} ${idle}`}>{s.label}<Underline /></a>
            ))}
            <PageLink to="/churches" aria-current={onChurches ? 'page' : undefined} className={`${textLink} ${onChurches ? current : idle}`}>
              For churches<Underline on={onChurches} />
            </PageLink>
            <a href={LOGIN_URL} className={`${btn} ml-2 px-4 py-2 border border-stone-200 text-stone-600 hover:bg-stone-50`}>
              Log in
            </a>
            <a href={START_URL} onClick={() => trackSignupClick('menu')} className={`${btn} ml-1 px-4 py-2 bg-jade-700 text-white hover:bg-stone-800`}>
              Start a group
            </a>
          </div>

          {/* Phone menu button */}
          <button
            className="sm:hidden w-11 h-11 -mr-2 flex items-center justify-center rounded-xl text-stone-600 hover:bg-stone-100 transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen}
            aria-controls="phone-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <div className="sm:hidden fixed inset-0 z-40">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              aria-hidden="true"
              className="absolute inset-0 bg-black/20"
              onClick={close}
            />
            <motion.div
              id="phone-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              style={{ top: scrolled ? 61 : 77 }}
              className="absolute inset-x-0 bg-white border-b border-stone-200 shadow-xl px-6 py-4"
            >
              <div className="flex flex-col">
                {SECTIONS.map(s => (
                  <a key={s.href} href={s.href} onClick={close} className="py-3 text-stone-800 font-semibold border-b border-stone-100">{s.label}</a>
                ))}
                <PageLink to="/churches" onClick={close} className="py-3 text-stone-800 font-semibold border-b border-stone-100">For churches</PageLink>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <a href={LOGIN_URL} className={`${btn} py-3 border border-stone-200 text-stone-700 text-sm`}>Log in</a>
                <a href={START_URL} onClick={() => trackSignupClick('menu')} className={`${btn} py-3 bg-jade-700 text-white text-sm`}>Start a group</a>
              </div>
              <a href={JOIN_URL} onClick={() => trackSignupClick('join')} className="mt-3 flex justify-center min-h-11 items-center text-sm font-semibold text-jade-700">
                Have an invite code? Join your group
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
