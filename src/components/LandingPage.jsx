import { useState, useRef, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  ForkKnife, CalendarCheck, CalendarStar, ChatCircleDots, HandsPraying,
  Cake, BookBookmark, HandCoins, ArrowRight, Plus, Megaphone, UsersThree,
  ShieldCheck, BookOpenText, Books, ArrowsClockwise, HandTap,
} from '@phosphor-icons/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import PageLink from './PageLink.jsx'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import { trackSignupClick, trackEvent } from '../lib/analytics'
import { START_URL, JOIN_URL, DEMO_URL } from '../lib/links'

// The home page. Motion is kept to one moment, the hero; everything below it is simply there.

const EASE_SPRING = [0.25, 0.46, 0.45, 0.94]
const BTN = 'inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-md text-sm font-semibold uppercase tracking-[0.08em] transition-colors'

// ── Also included (after the tour; the tour covers the main features with screenshots) ──
// Two columns even on phones, so the descriptions are kept short
const EXTRAS = [
  { Icon: CalendarStar, title: 'Events',          desc: 'One-tap RSVPs for one-off gatherings.' },
  { Icon: BookOpenText, title: 'Bible',           desc: 'Read and save passages in the app.' },
  { Icon: Books,        title: 'Library',         desc: 'Shared study PDFs and notes.' },
  { Icon: HandCoins,    title: 'Giving link',     desc: 'Your church’s giving page, one tap away.' },
  { Icon: UsersThree,   title: 'More than one group', desc: 'Switch between your groups anytime.' },
  { Icon: ShieldCheck,  title: 'Admin controls',  desc: 'Manage members and turn off what you don’t use.' },
]

// ── For churches (a short band; the full story is on /churches) ──
const CHURCH_POINTS = [
  { Icon: Megaphone,       text: 'Link every group with one code and send announcements to everyone or just to leaders' },
  { Icon: ArrowsClockwise, text: 'Works with Planning Center: invite people and bring in whole groups' },
]

// ── A week in your group: the tour, one demo group ("Thursday Night Group") day by day ──
// Screenshots are of the demo (coveyspace-app's demo build, as Alex at 390×844, saved at 600 wide, the demo's
// "This is a sample group" card hidden), so they match what visitors see when they try it
const FEATURE_TOUR = [
  {
    day: 'Sunday',
    Icon: Cake,
    title: 'Your Home Screen',
    color: 'bg-coral/10 text-coral',
    screenshot: '/screenshots/home-screen.jpg',
    alt: 'The home screen: an announcement, the latest message, someone to pray for, Thursday’s meal, Saturday’s hike and a birthday',
    shortDesc: 'The whole week on one screen: where you’re meeting, the meal, who to pray for and Grace’s birthday.',
    description: 'Start the week with everything sorted. The home screen shows where you’re meeting Thursday, the next meal and who to pray for today. Upcoming events and birthdays are there too, so no one is forgotten.',
  },
  {
    day: 'Monday',
    Icon: HandsPraying,
    title: 'Prayer Requests',
    color: 'bg-sunrise/10 text-sunrise',
    screenshot: '/screenshots/prayer-request.jpg',
    alt: 'Maria’s prayer page, with a request marked answered after her mom’s surgery',
    shortDesc: 'Maria asks for prayer before her mom’s surgery. A week later, the group sees it answered.',
    description: 'Maria asks the group to pray for her mom’s surgery. Every member has their own prayer page, so requests never get buried in a chat. When a prayer is answered, the whole group gets to see it.',
  },
  {
    day: 'Tuesday',
    Icon: BookBookmark,
    title: 'Discussion Guide',
    color: 'bg-sunrise/10 text-sunrise',
    screenshot: '/screenshots/guide.jpg',
    alt: 'The group’s discussion note with this week’s reading, Luke 10:25–37, and three questions',
    shortDesc: 'This week’s questions go up so everyone can read them before Thursday.',
    description: 'This week’s reading and questions go up, so everyone can read them before Thursday. Write them in the app, upload a PDF or link your church’s guide. Every member opens them in one tap, and past weeks stay there too.',
  },
  {
    day: 'Wednesday',
    Icon: ChatCircleDots,
    title: 'Group Chat',
    color: 'bg-sage/20 text-sage-700',
    screenshot: '/screenshots/group-chat.jpg',
    alt: 'The Thursday Night Group chat planning a Saturday hike and celebrating good news',
    shortDesc: 'Plans for Saturday’s hike come together, and Maria shares good news.',
    description: 'Plans for Saturday’s hike come together, and Maria shares that the surgery went well. The whole group shares one chat, with direct messages and smaller threads when you need them. Photos, polls and notifications are built in.',
  },
  {
    day: 'Thursday',
    Icon: ForkKnife,
    title: 'Meal Sign-ups',
    color: 'bg-jade/10 text-jade',
    screenshot: '/screenshots/meal-signup.jpg',
    alt: 'Taco Night sign-ups: tortillas and seasoned beef claimed, rice and beans still open',
    shortDesc: 'Taco Night fills up with tortillas, beef and dessert, without a spreadsheet or a single reminder text.',
    description: 'Tonight is Taco Night, and the last few dishes are getting claimed. Set your meal list once and the app does the rest. Everyone claims a dish, the next meal comes up after you meet, and the list starts over when it runs out.',
  },
  {
    day: 'Saturday',
    Icon: CalendarCheck,
    title: 'Serving Together',
    color: 'bg-lagoon/10 text-lagoon-600',
    screenshot: '/screenshots/service-signup.jpg',
    alt: 'Sign-ups for care packages for Hope Shelter: supplies and cards claimed, packing and driving still open',
    shortDesc: 'The group packs care packages for a local shelter, and everyone picks a job.',
    description: 'Once a month the group serves together. Just like with meals, members pick a job, from picking up supplies to driving. Set it to repeat monthly or add one-off projects as they come up.',
  },
]

// ── FAQ: each point is made once on the page. Setup is one line in the closing band; installing is
// in the devices answer (the app also shows its own install banner after sign-up) ──
const FAQS = [
  { q: 'Is Coveyspace free?', a: 'Yes. Coveyspace is free for small groups and the churches they belong to. There’s no subscription, and you don’t need a credit card to sign up.' },
  { q: "Is my group's data private?",   a: 'Yes. Your messages, prayer requests, birthdays and everything else are visible only to members of your group. We never sell your data or share it with advertisers.' },
  { q: 'How many people can be in a group?', a: 'There’s no hard limit. Coveyspace works well for groups of 5 or 6 and scales comfortably to 30 or more.' },
  { q: 'What devices does it work on?', a: 'Any phone, tablet or computer with a modern browser, with nothing to download from an app store. To keep it on your home screen like an app: on iPhone or iPad, open app.coveyspace.com in Safari, tap Share, then Add to Home Screen. On Android, open it in Chrome, tap the ⋮ menu, then Install app.' },
  { q: 'Can a church manage multiple small groups in Coveyspace?', a: "Yes. A church links its groups with one Church Code, sends announcements and can bring in whole groups from Planning Center. There's more on the For churches page." },
  { q: 'How is this different from Planning Center, Flocknote or a group text?', a: "Planning Center helps a church manage its people and get them into groups. Flocknote sends one-way emails and texts. A group text is great for quick messages. Coveyspace is for what the group does together each week: members claim a dish, post prayer requests, sign up to serve and message one another, all in one place. It works alongside Planning Center." },
]

// ── A week in your group on phones and tablets: one card per day, swiped sideways ──
// The day tabs put the buttons at the top and the screenshot at the bottom of a section taller
// than the screen, so every day meant scrolling down to see it and back up for the next. Each
// card fits on one screen; the next card peeks in at the edge, and the dots show where you are.
const CARD_W = 'min(78vw, 300px)'

function WeekCards() {
  const [active, setActive] = useState(0)
  const [swiped, setSwiped] = useState(false)
  const track = useRef(null)
  const raf = useRef(0)
  const reduceMotion = useReducedMotion()

  const onScroll = () => {
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const el = track.current
      if (!el) return
      const mid = el.scrollLeft + el.clientWidth / 2
      let best = 0, bestD = Infinity
      ;[...el.children].forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid)
        if (d < bestD) { bestD = d; best = i }
      })
      setActive(best)
      if (el.scrollLeft > 8) setSwiped(true)
    })
  }
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const go = i => {
    const el = track.current, card = el?.children[i]
    if (!card) return
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="lg:hidden pb-16" role="region" aria-roledescription="carousel" aria-label="A week in your group">
      <div
        ref={track}
        onScroll={onScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-2"
        style={{ paddingInline: `calc((100% - ${CARD_W}) / 2)` }}
      >
        {FEATURE_TOUR.map((t, i) => (
          <div
            key={t.day}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${FEATURE_TOUR.length}: ${t.day}`}
            className="snap-center shrink-0 rounded-3xl bg-stone-50 border border-stone-200 px-5 pt-5 pb-6 flex flex-col items-center text-center"
            style={{ width: CARD_W }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-8 h-8 rounded-lg inline-flex items-center justify-center ${t.color}`}>
                <t.Icon size={18} weight="fill" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold uppercase tracking-wider text-jade-700">{t.day}</span>
            </div>
            <h3 className="font-display text-2xl text-stone-800 mb-1.5">{t.title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed mb-5 min-h-[4.5rem]">{t.shortDesc}</p>
            <div className="w-[190px] p-1.5 bg-stone-800 rounded-[1.6rem] shadow-xl mt-auto">
              <div className="rounded-[1.2rem] overflow-hidden" style={{ aspectRatio: '600 / 1298' }}>
                <img src={t.screenshot} alt={t.alt} width="600" height="1298" loading="lazy" className="w-full h-full object-cover object-top" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex justify-center">
        {FEATURE_TOUR.map((t, i) => (
          <button
            key={t.day}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${t.day}`}
            aria-current={i === active ? 'true' : undefined}
            className="w-7 h-11 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade-700 rounded-full"
          >
            <span className={`block h-2 rounded-full transition-all duration-200 motion-reduce:transition-none ${i === active ? 'w-5 bg-jade-700' : 'w-2 bg-stone-300'}`} />
          </button>
        ))}
      </div>
      <p aria-hidden="true" className={`text-center text-sm text-stone-500 transition-opacity duration-300 ${swiped ? 'opacity-0' : 'opacity-100'}`}>
        Swipe to see the rest of the week <ArrowRight size={14} weight="bold" className="inline -mt-0.5" />
      </p>
    </div>
  )
}

// ── A week in your group on computers: day tabs with the phone beside them ──
function WeekTour() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const touchX = useRef(null)
  const n = FEATURE_TOUR.length
  const select = (i, focus) => {
    const next = (i + n) % n
    setActive(next)
    if (focus) tabs.current[next]?.focus()
  }
  const onKeyDown = e => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    select(to, true)
  }
  const swipeStart = e => { touchX.current = e.touches[0].clientX }
  const swipeEnd = e => {
    if (touchX.current === null) return
    const dx = touchX.current - e.changedTouches[0].clientX
    if (Math.abs(dx) > 40) select(active + (dx > 0 ? 1 : -1))
    touchX.current = null
  }
  const f = FEATURE_TOUR[active]
  const next = FEATURE_TOUR[(active + 1) % n]

  return (
    <div className="hidden lg:block max-w-5xl mx-auto px-6 pb-16">
      <div role="tablist" aria-label="Days of the week" onKeyDown={onKeyDown} className="flex gap-2 overflow-x-auto scrollbar-hide -mx-6 px-6 py-1 sm:justify-center">
        {FEATURE_TOUR.map((t, i) => (
          <button
            key={t.day}
            ref={el => { tabs.current[i] = el }}
            role="tab"
            id={`day-tab-${i}`}
            aria-selected={i === active}
            aria-controls="day-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={`shrink-0 min-h-11 px-3 sm:px-4 rounded-full border text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade-700 ${i === active ? 'bg-jade-700 border-jade-700 text-white' : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'}`}
          >
            <span className="sm:hidden">{t.day.slice(0, 3)}</span>
            <span className="hidden sm:inline">{t.day}</span>
          </button>
        ))}
      </div>

      <div id="day-panel" role="tabpanel" aria-labelledby={`day-tab-${active}`} className="mt-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
        <div key={active} className="flex-1 min-w-0 text-center lg:text-left tab-in">
          <div className={`w-11 h-11 rounded-xl inline-flex items-center justify-center mb-4 ${f.color}`}>
            <f.Icon size={22} weight="fill" aria-hidden="true" />
          </div>
          <p className="text-sm font-bold uppercase tracking-wider text-jade-700 mb-1.5">{f.day}</p>
          <h3 className="font-display text-3xl sm:text-4xl text-stone-800 mb-3">{f.title}</h3>
          <p className="text-stone-600 leading-relaxed max-w-md mx-auto lg:mx-0">{f.description}</p>
          <button
            onClick={() => select(active + 1)}
            className="mt-6 inline-flex items-center gap-1.5 min-h-11 font-semibold text-jade-700 hover:text-stone-900"
          >
            {active === n - 1 ? 'Back to' : 'Next:'} {next.day} <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="w-52 sm:w-60 shrink-0" onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
          <div className="p-2 bg-stone-800 rounded-[1.75rem] shadow-2xl">
            <div className="relative rounded-[1.25rem] overflow-hidden" style={{ aspectRatio: '600 / 1298' }}>
              {FEATURE_TOUR.map((t, i) => (
                <img
                  key={t.day}
                  src={t.screenshot}
                  alt={i === active ? t.alt : ''}
                  aria-hidden={i !== active}
                  width="600"
                  height="1298"
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Try it yourself: the live demo (demo.coveyspace.com) in a phone frame ──
// The demo allows framing only by coveyspace.com (coveyspace-app vercel.json), so it shows on the live
// site, not on localhost or a preview URL. It's drawn at a real phone's size (390×844) and scaled to
// the frame. On a phone, a working phone inside the page is cramped and fights the page's scrolling,
// so phones get a picture of it and a button that opens the demo full screen.
// The phone's size follows the window's height so the whole card fits on screen under the sticky nav:
// at most 84% of a real phone, at least 55% (a very short window scrolls instead).
const DEMO_W = 390, DEMO_H = 844, DEMO_MAX_SCALE = 0.84, DEMO_MIN_SCALE = 0.55
const NAV_H = 72                // the sticky nav, plus a little air
const demoScaleFor = (w, h) => {
  const cardPad = w >= 1024 ? 64 : 96    // the card's py-8 (lg) / py-12
  const room = h - NAV_H - cardPad - 20 - 16 // 20: the frame's border; 16: a little air below
  return Math.min(DEMO_MAX_SCALE, Math.max(DEMO_MIN_SCALE, room / DEMO_H))
}
function TryDemo() {
  const [wide, setWide] = useState(false)
  const [scale, setScale] = useState(DEMO_MAX_SCALE)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)')
    const on = () => setWide(mq.matches)
    const size = () => setScale(demoScaleFor(window.innerWidth, window.innerHeight))
    on(); size()
    mq.addEventListener('change', on)
    window.addEventListener('resize', size)
    return () => { mq.removeEventListener('change', on); window.removeEventListener('resize', size) }
  }, [])
  const open = () => trackEvent('demo_open_full')
  // The live demo sits under a "Tap here to try the demo" cover until it's pressed, so it reads as
  // something to use, not another screenshot. The demo loads underneath, so it's ready at once.
  const [started, setStarted] = useState(false)
  const frame = useRef(null)
  const reduceMotion = useReducedMotion()
  const start = () => {
    setStarted(true)
    trackEvent('demo_start_inline')
    frame.current?.focus()
  }

  return (
    <section id="demo" aria-labelledby="demo-title" className="px-6 bg-white scroll-mt-24">
      <div className="max-w-5xl mx-auto rounded-3xl bg-jade-50 px-6 py-12 lg:py-8 sm:px-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <div className="flex-1 min-w-0 text-center lg:text-left">
          <p className="text-sm font-bold uppercase tracking-wider text-jade-700 mb-1.5">Try it yourself</p>
          <h2 id="demo-title" className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-3">Here’s a sneak peek.</h2>
          <p className="text-stone-600 leading-relaxed max-w-md mx-auto lg:mx-0">
            Spend a minute in the Thursday Night Group. Try Coveyspace and explore if it’s the right fit for your community. Sign up for your
            weekly meal, send a message to the whole group, or create a prayer request.
          </p>
          {/* The way in is the phone itself ("Tap here to try the demo"). On a computer the demo opened in
              its own tab is laid out for the big screen, so it's offered as that, not as "full screen" */}
          <p className="mt-6 hidden lg:block text-sm text-stone-500 max-w-md">
            Coveyspace works on any screen. On a computer it’s laid out for the bigger window.{' '}
            <a href={DEMO_URL} target="_blank" rel="noopener" onClick={() => trackEvent('demo_open_desktop')} className="inline-flex items-center gap-1 font-semibold text-jade-700 hover:text-stone-900 whitespace-nowrap">
              See how it looks on a computer <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </p>
        </div>

        <div className="shrink-0">
          <div className="p-2.5 bg-stone-800 rounded-[2rem] shadow-2xl">
            <div className="relative rounded-[1.5rem] overflow-hidden bg-white" style={wide ? { width: Math.round(DEMO_W * scale), height: Math.round(DEMO_H * scale) } : { width: 240, height: 380 }}>
              {wide ? (<>
                <iframe
                  ref={frame}
                  tabIndex={started ? 0 : -1}
                  aria-hidden={!started}
                  src={DEMO_URL}
                  title="Coveyspace demo: the Thursday Night Group"
                  loading="lazy"
                  width={DEMO_W}
                  height={DEMO_H}
                  className="absolute top-0 left-0 border-0 origin-top-left"
                  style={{ width: DEMO_W, height: DEMO_H, transform: `scale(${scale})` }}
                />
                <AnimatePresence>
                  {!started && (
                    <motion.button
                      type="button"
                      onClick={start}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.3 }}
                      className="group absolute inset-0 flex items-center justify-center bg-stone-900/50 focus-visible:outline-none"
                    >
                      <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-jade-700 text-white font-semibold whitespace-nowrap shadow-xl ring-4 ring-white/90 transition-transform group-hover:scale-105 group-focus-visible:ring-jade-50">
                        <span className="hand-tap"><HandTap size={20} weight="fill" aria-hidden="true" /></span> Tap here to try the demo
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </>) : (
                <a href={DEMO_URL} target="_blank" rel="noopener" onClick={open} className="block w-full h-full" aria-label="Open the demo full screen">
                  <img src="/screenshots/meal-signup.jpg" alt="" width="600" height="1298" loading="lazy" className="w-full h-full object-cover object-top" />
                  {/* Dimmed, with the button in the middle and a double-tapping hand (index.css .hand-tap):
                      at the bottom of the screenshot, in the app's own orange, it read as one of the app's buttons */}
                  <span className="absolute inset-0 flex items-center justify-center bg-stone-900/55">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-jade-700 text-white text-sm font-semibold whitespace-nowrap shadow-xl ring-4 ring-white/90">
                      <span className="hand-tap"><HandTap size={18} weight="fill" aria-hidden="true" /></span> Tap here to try the demo
                    </span>
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null)
  const reduceMotion = useReducedMotion()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Coveyspace',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web, iOS, Android',
    url: 'https://www.coveyspace.com',
    description: 'Small group app for meal sign-ups, events, service schedules, group chat, prayer requests, birthday reminders, discussion guides and church-wide announcements.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <Helmet>
        <title>Coveyspace — Community Group App for Meals, Prayer &amp; Chat</title>
        <meta name="description" content="The all-in-one app for church small groups, house churches and Bible study groups. Meal sign-ups, group chat, prayer requests, discussion guides and more." />
        <link rel="canonical" href="https://www.coveyspace.com" />
        <meta property="og:url" content="https://www.coveyspace.com" />
        <meta property="og:title" content="Coveyspace — Community Group App for Meals, Prayer & Chat" />
        <meta property="og:description" content="Meal sign-ups, events, service schedules, group chat, prayer requests and discussion guides in one app for your small group or house church." />
        <meta property="og:image" content="https://www.coveyspace.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Coveyspace — Community Group App for Meals, Prayer & Chat" />
        <meta name="twitter:description" content="Meal sign-ups, events, service schedules, group chat, prayer requests and discussion guides in one app for your small group or house church." />
        <meta name="twitter:image" content="https://www.coveyspace.com/og-image.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Nav />
      <main>

      {/* ── Hero: the page's one animated moment ─────── */}
      {/* No phone here: the tour just below opens on the Home screen, so the first look at the app is there */}
      <section className="bg-gradient-to-b from-jade-50 to-white px-6 pt-20 pb-12 lg:pt-28 lg:pb-20">
        <div className="max-w-4xl mx-auto">

          <div className="text-center">
            <h1 className="font-display font-normal text-[2.6rem] sm:text-6xl lg:text-7xl text-stone-900 leading-tight mb-3">
              {['One place for your', 'whole group.'].map((line, li) => (
                <div key={li} style={{ overflow: 'hidden', paddingBottom: '0.12em', marginBottom: '-0.12em' }}>
                  <motion.span
                    initial={reduceMotion ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.08 + li * 0.18, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'block' }}
                  >
                    {li === 1 ? <><em className="italic text-jade-700">whole</em> group.</> : line}
                  </motion.span>
                </div>
              ))}
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_SPRING }}
              className="text-stone-600 text-lg leading-relaxed max-w-xl mx-auto mb-8"
            >
              Meal sign-ups, prayer requests and group chat in one app made for church small groups, house churches and Bible study groups. It’s free for groups and ready in minutes.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_SPRING }}
              className="flex flex-col items-center gap-5"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a href={START_URL} onClick={() => trackSignupClick('top')} className={`${BTN} bg-jade-700 text-white hover:bg-stone-800 shadow-md`}>
                  Start a group <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </a>
                <a href={JOIN_URL} onClick={() => trackSignupClick('join')} className={`${BTN} border border-stone-300 bg-white text-stone-800 hover:border-stone-500`}>
                  Join with an invite code
                </a>
              </div>
              <a href="#demo" className="inline-flex items-center gap-1.5 min-h-11 -my-2 font-semibold text-jade-700 hover:text-stone-900">
                Or try the demo first <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a href="#about" className="text-sm text-stone-600 max-w-md underline decoration-stone-300 underline-offset-4 hover:text-stone-900 hover:decoration-stone-500">
                Made by a small group meal coordinator in Portland, OR
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── A week in your group ─────────────────────── */}
      <section id="features" className="bg-white scroll-mt-20">
        <div className="px-6 pt-14 pb-8 text-center">
          <h2 className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-2">A week in your group.</h2>
          <p className="text-stone-500 text-base max-w-xl mx-auto">Spend a week with the Thursday Night Group, from Sunday’s look at the week ahead to Saturday’s service project.</p>
        </div>
        <WeekCards />
        <WeekTour />
      </section>

      {/* ── Also included + for churches ─────────────── */}
      <section aria-labelledby="extras" className="px-6 pt-6 pb-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 id="extras" className="font-display font-normal text-xl text-stone-800 mb-5 text-center">Also included</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-8 gap-y-6">
            {EXTRAS.map(({ Icon, title, desc }) => (
              <li key={title} className="flex flex-col sm:flex-row gap-2 sm:gap-3.5">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-jade-50 text-jade-700">
                  <Icon size={20} weight="fill" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-stone-800">{title}</span>
                  <span className="block text-sm text-stone-500 leading-relaxed">{desc}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl bg-jade-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
            <div className="flex-1">
              <h2 className="font-display font-normal text-xl text-stone-800 mb-3">Leading groups across a whole church?</h2>
              <ul className="space-y-2">
                {CHURCH_POINTS.map(({ Icon, text }) => (
                  <li key={text} className="flex gap-2.5 text-stone-700">
                    <Icon size={20} weight="duotone" className="text-jade-700 shrink-0 mt-0.5" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <PageLink to="/churches" className="inline-flex items-center justify-center gap-2 self-start lg:self-center px-5 py-3 rounded-md bg-white border border-stone-200 font-semibold text-stone-800 hover:border-stone-400 transition-colors">
              Coveyspace for churches <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </PageLink>
          </div>
        </div>
      </section>

      {/* ── Try it yourself: the live demo (after Also included, so it isn't right under the tour's phone) ── */}
      <TryDemo />

      {/* ── Our story ─────────────────────────────────── */}
      <section id="about" className="px-6 pt-20 bg-white scroll-mt-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-8 text-center">Our story.</h2>
          <div className="flex flex-col gap-5 text-stone-600 text-[1.0625rem] leading-relaxed">
            <p>Hi, I’m Vuong. My wife and I are the meal coordinators for our community group at Bridgetown Church. We love sharing a meal, a discussion guide and a monthly service project, but the weekly coordination was getting hard. So I built Coveyspace for our group, starting with meals, then chat, prayer, birthdays and the rest.</p>
            <p>My hope is that it keeps your group organized, so you spend less time coordinating and more time on spiritual formation.</p>
            <p className="font-semibold text-stone-800">Vuong Tran, Founder</p>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section id="faq" className="px-6 pt-20 pb-24 bg-white scroll-mt-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-normal text-3xl sm:text-4xl text-stone-800 text-center mb-10">Common questions.</h2>
          <div className="flex flex-col divide-y divide-stone-200 border border-stone-200 rounded-2xl overflow-hidden">
            {FAQS.map(({ q, a }, i) => (
              <div key={i} className="bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-stone-50 transition-colors"
                >
                  <span className="font-semibold text-stone-800 leading-snug">{q}</span>
                  <Plus size={16} weight="bold" aria-hidden="true" className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${openFaq === i ? 'rotate-45 text-jade-700' : 'text-stone-500'}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      key="answer"
                      id={`faq-answer-${i}`}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="px-6 pb-5 text-stone-600 leading-relaxed">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final call to action: the page ends here, then the footer ── */}
      <section className="px-6 py-20 lg:py-24 text-center bg-jade-700 relative overflow-hidden">
        <div aria-hidden="true" className="absolute -left-32 -bottom-32 w-[480px] h-[480px] rounded-full bg-white/[0.06] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-6xl text-white mb-4">Bring your whole group together.</h2>
          <p className="text-jade-50 text-lg mb-8">Create a group, share your 6-character invite code, and you’re set.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={START_URL} onClick={() => trackSignupClick('bottom')} className={`${BTN} bg-white text-jade-700 hover:bg-jade-50 shadow-lg`}>
              Start a group <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a href={JOIN_URL} onClick={() => trackSignupClick('join')} className={`${BTN} border border-white/60 text-white hover:bg-white/10`}>
              Join with an invite code
            </a>
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  )
}
