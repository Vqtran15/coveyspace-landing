import { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  ForkKnife, CalendarCheck, CalendarStar, ChatCircleDots, HandsPraying,
  Cake, BookBookmark, HandCoins, ArrowRight, EnvelopeSimple, Plus, Megaphone, UsersThree,
  ShieldCheck, DeviceMobile, Browser, ArrowsOut, Lightning, BookOpenText, Books, ArrowsClockwise,
} from '@phosphor-icons/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Nav from './Nav.jsx'
import { trackSignupClick } from '../lib/analytics'
import Footer from './Footer.jsx'
import FadeUp from './FadeUp.jsx'

gsap.registerPlugin(ScrollTrigger, SplitText)

const SIGNUP_URL = 'https://app.coveyspace.com/login?tab=signup'
const EASE_SPRING = [0.25, 0.46, 0.45, 0.94]

// ── Feature overview grid ─────────────────────────────
const FEATURES = [
  {
    Icon: ForkKnife,
    title: 'Meal Signups',
    description: 'Automatically rotate dinner ideas, week after week. No more figuring out what to eat or managing a Google Sheet signup.',
    color: 'bg-jade/10 text-jade',
  },
  {
    Icon: CalendarCheck,
    title: 'Service Schedules',
    description: "Organize who's serving and when. Members sign up directly in the app with no spreadsheets required.",
    color: 'bg-lagoon/10 text-lagoon-600',
  },
  {
    Icon: CalendarStar,
    title: 'Events',
    description: "Create one-off gatherings and let members RSVP in one tap: going, maybe, or can't go. See who's coming at a glance from the home screen.",
    color: 'bg-sunrise/10 text-sunrise',
  },
  {
    Icon: ChatCircleDots,
    title: 'Group Chat',
    description: 'A main group chat for everyone, plus direct messages and smaller threads. Share photos and videos, and run a quick poll. No more juggling group texts, GroupMe, or WhatsApp.',
    color: 'bg-sage/20 text-sage-700',
  },
  {
    Icon: HandsPraying,
    title: 'Prayer Requests',
    description: "Prayer requests get their own dedicated space, never buried in a chat thread. Perfect for Bible study groups and house churches who want to pray for one another consistently.",
    color: 'bg-sunrise/10 text-sunrise',
  },
  {
    Icon: Cake,
    title: 'Birthdays',
    description: "Add birthdays for your group members and get reminded 30 days before, so no one slips through the cracks.",
    color: 'bg-coral/10 text-coral',
  },
  {
    Icon: BookBookmark,
    title: 'Discussion Guide',
    description: "Link your church's weekly guide so every member can open it in one tap from the home screen. Perfect for Bible study groups.",
    color: 'bg-sunrise/10 text-sunrise',
  },
  {
    Icon: BookOpenText,
    title: 'Bible',
    description: 'Read the Bible right in the app. Pick up where you left off, search any passage, and save the ones your group is studying for quick access.',
    color: 'bg-ember/10 text-ember',
  },
  {
    Icon: Books,
    title: 'Library',
    description: 'A shared shelf for the files and notes your group keeps coming back to, like a study PDF or a list of host addresses. Share any of them to chat in a tap.',
    color: 'bg-ember/10 text-ember',
  },
  {
    Icon: HandCoins,
    title: 'Monthly Giving',
    description: "Link your church's giving or tithing page so members can donate in one tap, right from the home screen.",
    color: 'bg-lagoon/10 text-lagoon-700',
  },
  {
    Icon: Megaphone,
    title: 'Church Announcements',
    description: "Churches link their groups with one code, then send announcements to every member at once, or just to group leaders. Members see an unread dot so nothing gets missed.",
    color: 'bg-ember/10 text-ember',
  },
  {
    Icon: ArrowsClockwise,
    title: 'Works with Planning Center',
    description: 'Churches can connect Planning Center to invite people straight from their People list, or bring in a whole Planning Center group in one step.',
    color: 'bg-lagoon/10 text-lagoon-600',
  },
  {
    Icon: UsersThree,
    title: 'Multi-Group',
    description: "Belong to more than one group, like a men's group and a couples group. Switch your active group in Settings and the whole app follows.",
    color: 'bg-stone-100 text-stone-500',
  },
]

// ── Feature deep-dive tour (with screenshots) ──────────
const FEATURE_TOUR = [
  {
    Icon: ForkKnife,
    title: 'Meal Signups',
    color: 'bg-jade/10 text-jade',
    screenshot: '/screenshots/meal-signup.jpg',
    alt: 'Meal signup screen',
    shortDesc: 'Members sign up for an ingredient each week. The app auto-advances to the next meal and cycles back to older ones when the list runs out.',
    description: "Load up your weekly meal rotation once, and the app handles the rest. Members sign in and claim an ingredient. Pasta week? Someone brings noodles, someone else brings sauce, another brings dessert. The night after your group meets, it automatically advances to the next meal. When the list runs out, it cycles back to meals you haven't had in a while. Tap the menu to edit ingredients, reorder your meal list, or pause signups for weeks you're skipping.",
  },
  {
    Icon: CalendarCheck,
    title: 'Service Schedules',
    color: 'bg-lagoon/10 text-lagoon-600',
    screenshot: '/screenshots/service-signup.jpg',
    alt: 'Service signup screen',
    shortDesc: 'Monthly service sign-ups that rotate automatically. Or turn off automation and add events manually as you go.',
    description: "Service sign-ups work just like meals, but on a monthly cadence. Members browse the list and claim what they'd like to help with. If your group doesn't follow a monthly rhythm, just disable the automation and add service events manually as you go.",
  },
  {
    Icon: ChatCircleDots,
    title: 'Group Chat',
    color: 'bg-sage/20 text-sage-700',
    screenshot: '/screenshots/group-chat.jpg',
    alt: 'Group chat screen',
    shortDesc: 'A main group chat for everyone, plus DMs and smaller group threads. React, reply, and edit messages. Enable push notifications in Settings.',
    description: "A Main Group Chat is set up by default with every member included. You can also direct message any member or start a smaller group chat for specific people. Double-tap someone's message to react, copy, or reply. Double-tap your own to edit it. Turn on push notifications in Settings so you never miss a message.",
  },
  {
    Icon: HandsPraying,
    title: 'Prayer Requests',
    color: 'bg-sunrise/10 text-sunrise',
    screenshot: '/screenshots/prayer-request.jpg',
    alt: 'Prayer requests screen',
    shortDesc: 'Every member has a prayer profile. Log requests under their name and look back months later to see what God has done.',
    description: "Every member has a profile in the Prayer Requests tab. No need to type out names each time. Just find the person and write their request. Requests are saved to their profile so you can look back months later and see what God has done. There's something powerful about revisiting old prayers and seeing them answered.",
  },
  {
    Icon: Cake,
    title: 'Birthday Reminders',
    color: 'bg-coral/10 text-coral',
    screenshot: '/screenshots/home-screen.jpg',
    alt: 'Home screen with birthday banner',
    shortDesc: 'Upcoming birthdays show on the home screen with animations and a banner notification within 14 days. No one gets forgotten.',
    description: "The home screen shows your group's upcoming birthdays so no one gets forgotten. Birthdays within 30 days show a special animation, and a banner notification appears at the top for anyone turning a year older within 14 days. Let's make sure every member feels seen and celebrated.",
  },
  {
    Icon: BookBookmark,
    title: 'Discussion Guide',
    color: 'bg-sunrise/10 text-sunrise',
    screenshot: '/screenshots/guide.jpg',
    alt: 'Discussion guide screen',
    shortDesc: "Link your church's weekly guide so every member can open it in one tap from the home screen.",
    description: "A discussion guide section lives right on the home screen. If your church provides a weekly guide or your group creates its own, your admin can link it so every member can open it in one tap.",
  },
  {
    Icon: HandCoins,
    title: 'Monthly Giving',
    color: 'bg-lagoon/10 text-lagoon-700',
    screenshot: '/screenshots/monthly-giving.jpg',
    alt: 'Monthly giving card on home screen',
    shortDesc: "Link your church's giving page so members can donate in one tap from the home screen.",
    description: "Add a giving link so every member can support your church in one tap. Admins can paste any giving or tithing page URL and it shows up as a card on the home screen. No more hunting for links in a group chat.",
  },
  {
    Icon: ShieldCheck,
    title: 'Admin Controls',
    color: 'bg-lagoon/10 text-lagoon-600',
    screenshot: '/screenshots/admin.jpg',
    alt: 'Admin settings screen',
    shortDesc: 'Manage members, invite codes, and feature toggles. All from one dedicated admin panel.',
    description: "Your group's invite code lives in Admin Settings. That's how new members join securely. Remove users, promote members to admin, and toggle features on or off from one panel.",
  },
  {
    Icon: DeviceMobile,
    title: 'Works like a native app',
    color: 'bg-stone-100 text-stone-600',
    screenshot: '/screenshots/add-to-home-2.jpg',
    alt: 'Add to home screen prompt',
    shortDesc: 'Add Coveyspace to your home screen and it behaves just like a downloaded app, with no App Store required.',
    description: "No app store required. Coveyspace works in any browser, and when you add it to your home screen it looks and feels just like a native app, complete with push notifications. It works great on desktop too. A dedicated iOS and Android app is on the roadmap.",
  },
]

// ── How it works ──────────────────────────────────────
const STEPS = [
  { step: '1', title: 'Create your group',    desc: "Sign up at coveyspace.com and name your group. You'll instantly get a 6-character invite code." },
  { step: '2', title: 'Invite your members',  desc: 'Share the invite code with your group. Members sign up and enter the code to join.' },
  { step: '3', title: 'Start coordinating',   desc: 'Meals, schedules, chat, prayer, birthdays. Everything is ready the moment your group joins.' },
]

// ── What makes Coveyspace different ───────────────────
const DIFF_CARDS = [
  {
    label: 'Small group focus',
    title: 'Built for your small group, not another church management tool',
    desc: 'Coveyspace is built for the group itself, and it’s free for groups. Any group leader can get started in minutes, without church admin approval or a software subscription.',
  },
  {
    label: 'Two-way community',
    title: 'Members connect with each other, not just receive messages',
    desc: 'Every member can post prayer requests, claim meal spots, sign up to serve, and message each other directly. A shared home for your group, not a one-way announcement tool.',
  },
  {
    label: 'Built for coordination',
    title: 'More than a group chat, organized for how small groups run',
    desc: 'Coveyspace adds structured meal signups, service schedules, prayer tracking, birthday reminders, and a giving link. All organized the way a small group actually functions week to week.',
  },
]

// ── Install ───────────────────────────────────────────
const BENEFITS = [
  { Icon: ArrowsOut,    title: 'Full-screen experience', desc: 'No browser bar taking up space. The app fills your whole screen just like a native app.' },
  { Icon: DeviceMobile, title: 'Home screen shortcut',   desc: 'Tap the Coveyspace icon on your home screen and go straight in, no typing a URL.' },
  { Icon: Lightning,    title: 'Faster loads',           desc: 'Installed web apps cache resources locally so the app opens instantly, even on slow connections.' },
  { Icon: Browser,      title: 'No app store needed',    desc: "There's nothing to download or update. Improvements roll out automatically in the background." },
]

const IOS_STEPS = [
  'Open app.coveyspace.com in Safari',
  'Tap the Share button (box with arrow) at the bottom',
  'Scroll down and tap "Add to Home Screen"',
  'Tap "Add" in the top right',
]

const ANDROID_STEPS = [
  'Open app.coveyspace.com in Chrome',
  'Tap the three-dot menu in the top right',
  'Tap "Add to Home Screen" or "Install App"',
  'Tap "Add" to confirm',
]

// ── FAQ ───────────────────────────────────────────────
const FAQS = [
  { q: 'Is Coveyspace free?', a: 'Yes. Coveyspace is free for small groups and the churches they belong to. There’s no subscription, and you don’t need a credit card to sign up.' },
  { q: 'Do I need to download an app?', a: 'No app store required. Coveyspace runs in your browser and can be added to your home screen in seconds for a full native app experience on iPhone, iPad, and Android.' },
  { q: "Is my group's data private?",   a: 'Yes. Your messages, prayer requests, birthdays, and all other content are visible only to members of your group. We never sell your data or share it with advertisers.' },
  { q: 'How many people can be in a group?', a: 'There is no hard limit. Coveyspace works well for small groups of 5–6 people and scales comfortably to larger groups of 30 or more.' },
  { q: "Can we turn off features we don't use?", a: "Yes. Admins can toggle any feature on or off from the Admin Settings panel. Don't need prayer requests or service schedules? Turn them off and keep your group's space simple." },
  { q: 'What devices does it work on?', a: 'Coveyspace works on any device with a modern browser: iPhone, Android, iPad, Mac, and PC. Install it to your home screen for the best mobile experience.' },
  { q: 'Can a church manage multiple small groups in Coveyspace?', a: "Yes. Church admins can link multiple community groups under one church account and send rich-text broadcasts, either to all members across every group or to group leaders only. Each group still keeps its own private chat, meals, and prayer space. Members can also belong to more than one group (a men's group and a couples group, for example) and switch their active group in Settings at any time." },
  { q: 'How is Coveyspace different from Planning Center or Church Center?', a: "Planning Center is church management software for a whole congregation: people, giving, check-ins and volunteer scheduling, with Church Center as its app for members. It's great at getting people into a group. Coveyspace is built for what the group does together after that: 8–20 people who meet regularly, share meals, and pray for one another. The two work side by side, and any group leader can start for free in minutes." },
  { q: 'Does Coveyspace work with Planning Center?', a: "Yes. A church admin can connect Planning Center from Church Settings, then search their People list and send someone an invite to a group, or import a whole Planning Center group in one step. If you'd like, new Coveyspace members can also be added to a Planning Center group automatically." },
  { q: 'How is this different from Flocknote or a group text?', a: "Flocknote is an outbound communication tool, great for email and text blasts to people who may not open an app. A group text works for quick messages. Coveyspace is a two-way community space where members post prayer requests, claim meal spots, sign up to serve, track birthdays, and message one another. It replaces the group text, the Google Sheet signup, and the prayer request chain, organized specifically for how a small group functions week to week." },
]

// ── GSAP SplitText heading ─────────────────────────────
function SplitHeading({ children, className = '', delay = 0, as: Tag = 'h2' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const split = new SplitText(el, { type: 'chars,words', wordsClass: 'split-word' })

    const ctx = gsap.context(() => {
      gsap.from(split.chars, {
        y: '110%',
        opacity: 0,
        duration: 0.65,
        ease: 'back.out(1.4)',
        stagger: { each: 0.018, from: 'start' },
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => {
      ctx.revert()
      split.revert()
    }
  }, [delay])

  return (
    <Tag ref={ref} className={className} style={{ overflow: 'hidden', paddingBottom: '0.15em' }}>
      {children}
    </Tag>
  )
}

export default function LandingPage() {
  const [leaving,     setLeaving]     = useState(false)
  const [openFaq,     setOpenFaq]     = useState(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const touchStartX = useRef(null)
  const reduceMotion = useReducedMotion()
  // The hero video only shows on wide screens, so only load it there, and not for people who asked
  // for less motion. Everyone else sees its first frame as a still image.
  const [heroVideo, setHeroVideo] = useState(false)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const update = () => setHeroVideo(wide.matches)
    update()
    wide.addEventListener('change', update)
    return () => wide.removeEventListener('change', update)
  }, [])

  // Refs for GSAP targets
  const heroPhoneRef     = useRef(null)
  const heroSectionRef   = useRef(null)
  const hScrollSection   = useRef(null)
  const hScrollTrack     = useRef(null)
  const tourSectionRef   = useRef(null)
  const featureRefs      = useRef([])
  const phoneImgRefs     = useRef([])
  const stepsRef         = useRef(null)
  const connectorRef     = useRef(null)
  const stepNumRefs      = useRef([])
  const ctaSectionRef    = useRef(null)
  const diffSectionRef   = useRef(null)
  const diffBlobRef      = useRef(null)
  const storyRef         = useRef(null)
  const benefitsRef      = useRef(null)
  const benefitCardRefs  = useRef([])

  // ── All GSAP scroll animations ──────────────────────
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {

      // ─ Hero phone: subtle 3D tilt + parallax on scroll out ─
      if (heroPhoneRef.current && heroSectionRef.current) {
        gsap.fromTo(heroPhoneRef.current,
          { rotateY: 12, rotateX: 4 },
          {
            rotateY: 0,
            rotateX: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        )
        // Parallax: phone rises as hero scrolls away
        gsap.to(heroPhoneRef.current, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // ─ Horizontal feature panels (desktop only) ─────────
      mm.add('(min-width: 1024px)', () => {
        if (!hScrollSection.current || !hScrollTrack.current) return

        const totalWidth = hScrollTrack.current.scrollWidth
        const viewW = window.innerWidth

        const hScrollST = gsap.to(hScrollTrack.current, {
          x: -(totalWidth - viewW + 64),
          ease: 'none',
          scrollTrigger: {
            id: 'hScroll',
            trigger: hScrollSection.current,
            pin: true,
            scrub: 1,
            end: () => '+=' + (totalWidth - viewW + 64),
            invalidateOnRefresh: true,
          },
        })

        // Cards fade + scale in as they enter the viewport during horizontal scroll
        const cards = hScrollTrack.current.querySelectorAll('.h-card')
        cards.forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            scale: 0.88,
            duration: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: hScrollST,
              start: 'left 90%',
              toggleActions: 'play none none reverse',
            },
          })
        })
      })

      // ─ How it works: step counters animate in ──────────
      if (stepsRef.current) {
        stepNumRefs.current.forEach((el, i) => {
          if (!el) return
          gsap.from(el, {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(2)',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          })
        })

        // Connector line draw
        if (connectorRef.current) {
          gsap.fromTo(connectorRef.current,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 1.2,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: stepsRef.current,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }
      }

      // ─ Feature tour: pinned scrub (desktop only) ─────────
      mm.add('(min-width: 1024px)', () => {
        if (!tourSectionRef.current || featureRefs.current.length === 0) return

        const totalFeatures = FEATURE_TOUR.length
        const scrollDistance = totalFeatures * window.innerHeight

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: tourSectionRef.current,
            pin: true,
            scrub: 1.2,
            start: 'top top',
            end: '+=' + scrollDistance,
            invalidateOnRefresh: true,
          },
        })

        // Each step: current text fades out/slides up, next fades in/slides up from below
        // Phone image crossfades in sync
        featureRefs.current.forEach((el, i) => {
          if (!el) return
          const img = phoneImgRefs.current[i]
          if (i === 0) {
            gsap.set(el, { opacity: 1, y: 0 })
            if (img) gsap.set(img, { opacity: 1 })
            return
          }
          // Start hidden
          gsap.set(el, { opacity: 0, y: 40 })
          if (img) gsap.set(img, { opacity: 0 })

          const prev = featureRefs.current[i - 1]
          const prevImg = phoneImgRefs.current[i - 1]
          const segDuration = 1 / totalFeatures

          tl.to(prev,    { opacity: 0, y: -40, duration: segDuration * 0.4, ease: 'power1.inOut' }, (i - 1) * segDuration)
          if (prevImg) tl.to(prevImg, { opacity: 0, duration: segDuration * 0.4, ease: 'none' }, '<')
          tl.to(el,      { opacity: 1, y: 0,   duration: segDuration * 0.5, ease: 'power2.out'  }, (i - 1) * segDuration + segDuration * 0.3)
          if (img) tl.to(img, { opacity: 1, duration: segDuration * 0.5, ease: 'none' }, '<')
        })
      })

      // ─ "What makes us different" blob parallax ─────────
      if (diffBlobRef.current && diffSectionRef.current) {
        gsap.to(diffBlobRef.current, {
          y: -160,
          ease: 'none',
          scrollTrigger: {
            trigger: diffSectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // ─ Diff cards: stagger in from below ───────────────
      if (diffSectionRef.current) {
        const cards = diffSectionRef.current.querySelectorAll('.diff-card')
        gsap.from(cards, {
          y: 50,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: diffSectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        })
      }

      // ─ Story paragraphs: gentle parallax (desktop only) ──
      mm.add('(min-width: 1024px)', () => {
        if (!storyRef.current) return
        const paras = storyRef.current.querySelectorAll('.story-para')
        paras.forEach((p, i) => {
          const direction = i % 2 === 0 ? 1 : -1
          gsap.to(p, {
            y: direction * -20,
            ease: 'none',
            scrollTrigger: {
              trigger: p,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })
      })

      // ─ Benefit cards: stagger on scroll ─────────────────
      if (benefitsRef.current) {
        gsap.from(benefitCardRefs.current.filter(Boolean), {
          y: 40,
          opacity: 0,
          scale: 0.95,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: benefitsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        })
      }

      // ─ CTA background color scrub (stone-50 → jade) ────
      if (ctaSectionRef.current) {
        // The section above CTA is stone-50; scrub the background
        // color transition over 80vh before CTA hits the top
        gsap.fromTo(ctaSectionRef.current,
          { backgroundColor: '#fafaf9' }, // stone-50
          {
            backgroundColor: '#C4622D', // jade
            ease: 'none',
            scrollTrigger: {
              trigger: ctaSectionRef.current,
              start: 'top 80%',
              end: 'top top',
              scrub: true,
            },
          }
        )

        // CTA content rises on entrance — no opacity here since SplitText
        // handles the heading chars and the button has its own Framer animation
        const content = ctaSectionRef.current.querySelector('.cta-content')
        if (content) {
          gsap.from(content, {
            y: 40,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaSectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          })
        }
      }

    }) // end gsap.context

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  function handleTouchStart(e) { touchStartX.current = e.touches[0].clientX }
  function handleTouchEnd(e) {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 40) {
      if (delta > 0) setActiveSlide(s => Math.min(s + 1, FEATURE_TOUR.length - 1))
      else           setActiveSlide(s => Math.max(s - 1, 0))
    }
    touchStartX.current = null
  }

  function goToSignup(button) {
    if (leaving) return
    trackSignupClick(button)
    setLeaving(true)
    setTimeout(() => { window.location.href = SIGNUP_URL }, 350)
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Coveyspace',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web, iOS, Android',
    url: 'https://www.coveyspace.com',
    description: 'Community group app for meal signups, events with RSVP, service schedules, group chat, prayer requests, birthday reminders, discussion guides, and church-wide broadcasts across multiple groups.',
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
    <div className={`min-h-screen bg-white font-sans transition-[opacity,transform] duration-300 ease-in-out ${leaving ? 'opacity-0 translate-y-3' : 'opacity-100'}`}>
      <Helmet>
        <title>Coveyspace — Community Group App for Meals, Prayer &amp; Chat</title>
        <meta name="description" content="The all-in-one app for church small groups, house churches, Bible study groups, and Christian community groups. Meal signups, group chat, prayer requests, discussion guides, and more." />
        <link rel="canonical" href="https://www.coveyspace.com" />
        <meta property="og:url" content="https://www.coveyspace.com" />
        <meta property="og:title" content="Coveyspace — Community Group App for Meals, Prayer & Chat" />
        <meta property="og:description" content="Automated meal signups, events with RSVP, service schedules, group chat, prayer requests, birthday reminders, and discussion guides, all in one app for your small group or house church." />
        <meta property="og:image" content="https://www.coveyspace.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Coveyspace — Community Group App for Meals, Prayer & Chat" />
        <meta name="twitter:description" content="Automated meal signups, events with RSVP, service schedules, group chat, prayer requests, birthday reminders, and discussion guides, all in one app for your small group or house church." />
        <meta name="twitter:image" content="https://www.coveyspace.com/og-image.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Nav />
      <main>

      {/* ── Hero ──────────────────────────────────────── */}
      <section ref={heroSectionRef} className="bg-gradient-to-b from-jade-50 to-white px-6 pt-20 pb-10 lg:pt-28 lg:pb-24">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-10">

          <div className="flex-1 lg:flex-[3] text-center lg:text-left">
            <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-7xl text-stone-900 leading-tight mb-3">
              {['One place for your', 'whole group.'].map((line, li) => (
                <div key={li} style={{ overflow: 'hidden', paddingBottom: '0.12em', marginBottom: '-0.12em' }}>
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.08 + li * 0.18, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'block' }}
                  >
                    {line}
                  </motion.span>
                </div>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_SPRING }}
              className="text-stone-500 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Meal sign-ups, prayer requests, group chat and more, made for church small groups, house churches and Bible study groups. Free for groups, and ready in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_SPRING }}
              className="flex flex-col items-center lg:items-start gap-5"
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3">
              <motion.button
                onClick={() => goToSignup('top')}
                disabled={leaving}
                whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 25 } }}
                whileTap={{ scale: 0.97 }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ delay: 2.5, duration: 0.55, ease: 'easeInOut', times: [0, 0.5, 1] }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-jade text-white font-semibold rounded-2xl text-base hover:bg-jade-700 transition-colors shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Sign up for free <ArrowRight size={18} weight="bold" />
              </motion.button>
              <a href="#features" className="inline-flex items-center min-h-11 text-base font-semibold text-stone-700 hover:text-stone-900 underline-offset-4 hover:underline">
                See what’s inside
              </a>
              </div>
              <p className="text-sm text-stone-600 max-w-md">
                Made by a small group meal coordinator in Portland, and suggested to the community groups at Bridgetown Church.
              </p>
            </motion.div>
          </div>

          {/* Hero phone — GSAP controls 3D tilt + parallax */}
          <div className="hidden lg:flex flex-1 items-center justify-center">
            <div ref={heroPhoneRef} style={{ transformPerspective: 1200, willChange: 'transform' }}>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-64 p-2.5 bg-stone-800 rounded-[2rem] shadow-2xl">
                  <div className="rounded-[1.5rem] overflow-hidden">
                    {heroVideo ? (
                      <video
                        src="/videos/home-screen.mp4"
                        poster="/screenshots/home-screen.jpg"
                        autoPlay
                        muted
                        loop
                        playsInline
                        aria-hidden="true"
                        className="w-full h-auto block"
                      />
                    ) : (
                      <img src="/screenshots/home-screen.jpg" alt="" width="600" height="1304" loading="lazy" className="w-full h-auto block" />
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features — horizontal scroll (desktop) / grid (mobile) ── */}
      <section id="features">
        {/* Mobile heading (hidden on desktop — desktop gets it inside the pin area) */}
        <div className="lg:hidden px-6 pt-14 pb-10 bg-white text-center">
          <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800">
            Everything your group needs.
          </SplitHeading>
        </div>

        {/* Desktop: heading + horizontal scroll pinned together */}
        <div
          ref={hScrollSection}
          className="hidden lg:flex lg:flex-col lg:justify-center bg-white overflow-hidden"
          style={{ minHeight: '100vh' }}
        >
          {/* Heading inside the pin area so it stays visible while cards scroll */}
          <div className="px-6 pb-8 text-center">
            <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800">
              Everything your group needs.
            </SplitHeading>
          </div>

          <div
            ref={hScrollTrack}
            className="flex gap-6 px-16 pb-8 items-stretch"
            style={{ width: 'max-content' }}
          >
            {FEATURES.map(({ Icon, title, description, color }) => (
              <motion.div
                key={title}
                className="h-card w-72 rounded-2xl border border-stone-100 p-7 shadow-sm bg-white shrink-0 flex flex-col"
                whileHover={{ rotateX: -4, rotateY: 6, y: -10, scale: 1.04, boxShadow: '0 24px 48px -8px rgba(0,0,0,0.14)', transition: { type: 'spring', stiffness: 280, damping: 18 } }}
                style={{ transformPerspective: 900 }}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                  <Icon size={22} weight="fill" />
                </div>
                <h3 className="font-semibold text-stone-800 mb-1.5">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical grid */}
        <div className="lg:hidden px-6 pb-20 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURES.map(({ Icon, title, description, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                whileHover={{ rotateX: -4, rotateY: 6, y: -10, scale: 1.04, boxShadow: '0 24px 48px -8px rgba(0,0,0,0.14)', transition: { type: 'spring', stiffness: 280, damping: 18 } }}
                style={{ transformPerspective: 900 }}
                className="rounded-2xl border border-stone-100 p-6 shadow-sm bg-white"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                  <Icon size={22} weight="fill" />
                </div>
                <h3 className="font-semibold text-stone-800 mb-1.5">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────── */}
      <section className="px-6 py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800 mb-3">
              Up and running in minutes.
            </SplitHeading>
          </div>

          <div ref={stepsRef} className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Connector line — spans circle center to circle center across all 3 columns */}
            <div
              ref={connectorRef}
              className="hidden md:block absolute border-t-2 border-dashed border-ember/50 pointer-events-none"
              style={{ top: '20px', left: 'calc(100% / 6)', right: 'calc(100% / 6)' }}
            />

            {STEPS.map(({ step, title, desc }, i) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div
                  ref={el => { stepNumRefs.current[i] = el }}
                  className="w-10 h-10 rounded-full bg-jade text-white font-bold text-lg flex items-center justify-center mb-4 shrink-0 relative z-10"
                >
                  {step}
                </div>
                <FadeUp delay={i * 0.1}>
                  <h3 className="font-semibold text-stone-800 text-lg mb-2">{title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
                </FadeUp>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── App Tour ─────────────────────────────────── */}
      <section id="tour" className="bg-white">
        <div className="border-t border-stone-100 px-6 pt-14 pb-8 text-center">
          <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800 mb-2">
            Everything inside Coveyspace.
          </SplitHeading>
          <FadeUp delay={0.3} className="lg:hidden">
            <p className="text-stone-500 text-base">One platform for every part of your community group.</p>
          </FadeUp>
        </div>

        {/* Mobile: swipeable carousel (unchanged) */}
        <FadeUp className="lg:hidden px-6 pt-10 pb-6">
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: 'pan-y' }}
          >
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {FEATURE_TOUR.map((feature) => (
                <div key={feature.title} className="w-full shrink-0 flex flex-col items-center text-center px-2">
                  <div className="w-36 p-1.5 bg-stone-800 rounded-[1.75rem] shadow-2xl mb-5">
                    <div className="rounded-[1.25rem] overflow-hidden">
                      <img src={feature.screenshot} alt={feature.alt} loading="lazy" className="w-full h-auto block" />
                    </div>
                  </div>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${feature.color}`}>
                    <feature.Icon size={18} weight="fill" />
                  </div>
                  <h3 className="font-semibold text-xl text-stone-800 mb-2">{feature.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed max-w-xs mx-auto">{feature.shortDesc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center items-center gap-2 mt-5">
            {FEATURE_TOUR.map((_, i) => (
              <button key={i} onClick={() => setActiveSlide(i)} aria-label={`Go to slide ${i + 1}: ${FEATURE_TOUR[i].title}`} className={`h-2 rounded-full transition-all duration-300 ${i === activeSlide ? 'w-6 bg-jade' : 'w-2 bg-stone-300'}`} />
            ))}
          </div>
          <div className="flex justify-between items-center mt-4 text-sm font-semibold">
            <button onClick={() => setActiveSlide(s => Math.max(s - 1, 0))} disabled={activeSlide === 0} aria-label="Previous slide" className="px-4 py-2 rounded-xl text-stone-400 disabled:opacity-0 transition-opacity">← Prev</button>
            <span aria-live="polite" aria-atomic="true" className="text-stone-500 text-xs">{activeSlide + 1} / {FEATURE_TOUR.length}</span>
            <button onClick={() => setActiveSlide(s => Math.min(s + 1, FEATURE_TOUR.length - 1))} disabled={activeSlide === FEATURE_TOUR.length - 1} aria-label="Next slide" className="px-4 py-2 rounded-xl text-stone-400 disabled:opacity-0 transition-opacity">Next →</button>
          </div>
        </FadeUp>

        {/* Desktop: GSAP pinned scroll tour */}
        <div ref={tourSectionRef} className="hidden lg:block">
          <div className="px-6">
            <div className="max-w-5xl mx-auto flex gap-20" style={{ height: '100vh' }}>

              {/* Left: feature items stacked absolutely so the column stays 100vh tall.
                  GSAP crossfades between them — no natural-flow stacking needed. */}
              <div className="flex-1 relative">
                {FEATURE_TOUR.map((feature, i) => (
                  <div
                    key={feature.title}
                    ref={el => { featureRefs.current[i] = el }}
                    className="absolute inset-0 flex flex-col justify-center pr-4"
                    style={{ opacity: i === 0 ? 1 : 0 }}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                      <feature.Icon size={20} weight="fill" />
                    </div>
                    <h3 className="font-semibold text-2xl sm:text-3xl text-stone-800 mb-3">{feature.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed max-w-md">{feature.description}</p>
                  </div>
                ))}
              </div>

              {/* Right: phone centered vertically via flex — sticky is unnecessary
                  inside a GSAP-pinned (position:fixed) section. */}
              <div className="w-52 shrink-0 flex items-center">
                <div className="p-2 bg-stone-800 rounded-[1.75rem] shadow-2xl w-full">
                  <div className="rounded-[1.25rem] overflow-hidden relative" style={{ paddingBottom: '216%' }}>
                    {FEATURE_TOUR.map((f, i) => (
                      <img
                        key={f.title}
                        ref={el => { phoneImgRefs.current[i] = el }}
                        src={f.screenshot}
                        alt={f.alt}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top"
                        style={{ opacity: i === 0 ? 1 : 0 }}
                      />
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── What makes Coveyspace different ──────────── */}
      <section ref={diffSectionRef} className="px-6 py-20 bg-stone-50 relative overflow-hidden">
        <div ref={diffBlobRef} aria-hidden="true" className="absolute -right-40 -top-40 w-[560px] h-[560px] rounded-full bg-jade/[0.06] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-12">
            <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800 mb-3">
              What makes Coveyspace different.
            </SplitHeading>
            <FadeUp delay={0.3}>
              <p className="text-stone-500 text-sm">
                Designed specifically for small groups who share life together week after week.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFF_CARDS.map(({ label, title, desc }) => (
              <motion.div
                key={label}
                className="diff-card rounded-2xl border border-stone-200 bg-white p-6"
                whileHover={{ rotateX: -4, rotateY: 6, y: -10, scale: 1.04, boxShadow: '0 24px 48px -8px rgba(0,0,0,0.14)' }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                style={{ transformPerspective: 900 }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-2">{label}</p>
                <h3 className="font-semibold text-stone-800 text-base mb-2 leading-snug">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ─────────────────────────────────── */}
      <section ref={storyRef} id="about" className="px-6 py-20 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800">
              Our Story
            </SplitHeading>
          </div>

          <div className="flex flex-col gap-5 text-stone-600 text-[1.0625rem] leading-relaxed">
            {[
              "Hello, my name is Vuong, founder of Coveyspace. My wife and I serve as the meal coordinators for our Community Group at Bridgetown Church, where we share weekly meals, dive into discussion guides, and practice a monthly service rhythm. We love serving our community, but the weekly coordination was getting tough.",
              "Having built web apps before, I realized I could use my skills to solve this problem for our group. I started by building out a meals section, but quickly realized I could bring everything into one place including chat, birthday reminders, prayer requests, service schedules, and discussion guides.",
              "My hope is that Coveyspace helps your community group, church small group, house church, or Bible study group stay organized, so you can spend less time coordinating and more time focusing on spiritual formation.",
            ].map((text, i) => (
              <FadeUp key={i} delay={i * 0.1} className="story-para">
                <p>{text}</p>
              </FadeUp>
            ))}
            <FadeUp delay={0.3} className="story-para">
              <p className="font-semibold text-stone-800">Vuong Tran, Founder</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Install App ───────────────────────────────── */}
      <section id="install" className="px-6 py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800 mb-4">
              Use it like an app.
            </SplitHeading>
            <FadeUp delay={0.2}>
              <p className="text-stone-500 text-base max-w-xl mx-auto">
                Coveyspace is a web app with no app store required. Add it to your home screen in seconds for the full native experience.
              </p>
            </FadeUp>
          </div>

          <div ref={benefitsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
            {BENEFITS.map(({ Icon, title, desc }, i) => (
              <div
                key={title}
                ref={el => { benefitCardRefs.current[i] = el }}
              >
                <motion.div
                  whileHover={{ rotateX: -4, rotateY: 6, y: -10, scale: 1.04, boxShadow: '0 24px 48px -8px rgba(0,0,0,0.14)', transition: { type: 'spring', stiffness: 280, damping: 18 } }}
                  style={{ transformPerspective: 900 }}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-stone-200 bg-white shadow-sm h-full"
                >
                  <div className="w-10 h-10 rounded-xl bg-jade/10 text-jade flex items-center justify-center shrink-0">
                    <Icon size={20} weight="fill" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-800 mb-1 text-sm">{title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-12">
            <div className="flex-1 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FadeUp delay={0.1}>
                  <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
                    <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-5">iPhone / iPad</p>
                    <ol className="flex flex-col gap-4">
                      {IOS_STEPS.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-jade/10 text-jade text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                          <p className="text-stone-600 text-sm leading-relaxed">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
                    <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-5">Android</p>
                    <ol className="flex flex-col gap-4">
                      {ANDROID_STEPS.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-jade/10 text-jade text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                          <p className="text-stone-600 text-sm leading-relaxed">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </FadeUp>
              </div>
            </div>

            <div className="flex justify-center shrink-0">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-52 lg:w-56 p-2 bg-stone-800 rounded-[1.75rem] shadow-2xl">
                  <div className="rounded-[1.25rem] overflow-hidden">
                    <img src="/screenshots/add-to-home-2.jpg" alt="Add to Home Screen prompt in Safari" loading="lazy" className="w-full h-auto block" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section className="px-6 pt-20 pb-28 bg-white">
        <div className="max-w-2xl mx-auto">
          <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800 text-center mb-10">
            Common questions.
          </SplitHeading>

          <FadeUp delay={0.1}>
            <div className="flex flex-col divide-y divide-stone-200 border border-stone-200 rounded-2xl overflow-hidden">
              {FAQS.map(({ q, a }, i) => (
                <div key={i} className="bg-white">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-stone-50 transition-colors"
                  >
                    <span className="font-semibold text-stone-800 text-sm leading-snug">{q}</span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="shrink-0"
                    >
                      <Plus size={16} weight="bold" className={openFaq === i ? 'text-jade' : 'text-stone-400'} />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        key="answer"
                        id={`faq-answer-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="px-6 pb-5 text-sm text-stone-500 leading-relaxed">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Final CTA — background scrubs in from stone-50 → jade ── */}
      <section
        ref={ctaSectionRef}
        className="px-6 py-20 lg:py-28 text-center relative overflow-hidden"
        style={{ backgroundColor: '#fafaf9' }}
      >
        <div aria-hidden="true" className="absolute -left-32 -bottom-32 w-[480px] h-[480px] rounded-full bg-white/[0.05] pointer-events-none" />
        <div className="cta-content max-w-4xl mx-auto relative">
          <SplitHeading className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Bring your whole group together.
          </SplitHeading>
          <motion.button
            onClick={() => goToSignup('bottom')}
            disabled={leaving}
            whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 25 } }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-jade font-semibold rounded-2xl text-base hover:bg-jade-50 transition-colors shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Sign up for free <ArrowRight size={18} weight="bold" />
          </motion.button>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────── */}
      <section id="contact" className="px-6 py-20 bg-stone-50 text-center">
        <div className="max-w-lg mx-auto">
          <FadeUp>
            <div className="w-12 h-12 rounded-2xl bg-jade/10 flex items-center justify-center mx-auto mb-5">
              <EnvelopeSimple size={24} weight="fill" className="text-jade" />
            </div>
          </FadeUp>
          <SplitHeading className="font-extrabold text-3xl sm:text-4xl text-stone-800 mb-3">
            Have questions?
          </SplitHeading>
          <FadeUp delay={0.2}>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              Whether you're a pastor, group leader, or just curious. Reach out and I'll get back to you.
            </p>
            <motion.a
              href="mailto:hello@coveyspace.com"
              whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 25 } }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-jade hover:bg-jade-700 text-white font-semibold rounded-2xl text-sm transition-colors"
            >
              <EnvelopeSimple size={16} weight="bold" />
              hello@coveyspace.com
            </motion.a>
          </FadeUp>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  )
}
