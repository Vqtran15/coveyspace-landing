function gtag(...args) {
  if (typeof window.gtag === 'function') window.gtag(...args)
}

export function trackEvent(name, params = {}) {
  gtag('event', name, params)
}

// A sign-up button was clicked. Each button sends its own event name (signup_click_top, _bottom, _menu)
// so the admin's Analytics page can count them per button without a custom dimension in GA4.
export function trackSignupClick(button) {
  trackEvent(`signup_click_${button}`)
}
