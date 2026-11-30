import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'

// A Link that animates the move to another page with the browser's view transition: the old page lifts
// away and the new one rises in (the keyframes are in index.css). React Router's own `viewTransition`
// prop only works with its data router, and this site uses BrowserRouter. Browsers without view
// transitions, and people who asked for less motion, get a normal page change.
export default function PageLink({ to, onClick, ...props }) {
  const navigate = useNavigate()
  const go = e => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    document.startViewTransition(() => flushSync(() => navigate(to)))
  }
  return <Link to={to} onClick={go} {...props} />
}
