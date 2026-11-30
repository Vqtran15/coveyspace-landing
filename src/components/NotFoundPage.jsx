import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'

// Any address that isn't a page. Pre-rendered as 404.html, which Vercel serves with a 404 status.
export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Helmet>
        <title>Page not found — Coveyspace</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Nav />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="text-center max-w-md">
          <p className="text-sm font-semibold text-jade-700 mb-2">404</p>
          <h1 className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-3">This page doesn’t exist.</h1>
          <p className="text-stone-600 mb-8">The link may be old or mistyped. Everything about Coveyspace is on the home page.</p>
          <Link to="/" className="inline-flex items-center justify-center px-6 py-3 uppercase tracking-[0.08em] text-sm rounded-md bg-jade-700 text-white font-semibold hover:bg-stone-800 transition-colors">
            Go to the home page
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
