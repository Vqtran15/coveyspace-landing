import { Link } from 'react-router-dom'
import { EnvelopeSimple } from '@phosphor-icons/react'
import PageLink from './PageLink.jsx'

const link = 'text-stone-300 hover:text-white text-sm transition-colors'

// Ends every page: how to reach me, then links to the home page's sections and the other pages
export default function Footer() {
  return (
    <footer className="px-6 py-12 bg-stone-900">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
        <div className="max-w-md">
          <p className="font-display text-2xl text-white mb-2">Have questions?</p>
          <p className="text-stone-300 text-sm leading-relaxed mb-3">
            Whether you’re a pastor, a group leader or just curious, send me a note and I’ll get back to you.
          </p>
          <a href="mailto:hello@coveyspace.com" className="inline-flex items-center gap-2 min-h-11 text-white font-semibold hover:text-jade-50">
            <EnvelopeSimple size={18} weight="bold" aria-hidden="true" /> hello@coveyspace.com
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3 md:justify-self-end">
          <a href="/#how-it-works" className={link}>How it works</a>
          <a href="/#faq" className={link}>FAQ</a>
          <PageLink to="/churches" className={link}>For churches</PageLink>
          <a href="/#about" className={link}>Our story</a>
          <a href="/#install" className={link}>Install the app</a>
          <Link to="/privacy" className={link}>Privacy policy</Link>
        </nav>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2">
        <span className="font-bold text-stone-400">Coveyspace</span>
        <p className="text-stone-400 text-xs">© {new Date().getFullYear()} Coveyspace. All rights reserved.</p>
      </div>
    </footer>
  )
}
