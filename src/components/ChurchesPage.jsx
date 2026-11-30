import { Helmet } from 'react-helmet-async'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ForkKnife, HandsPraying, ChatCircleDots, BookOpenText, Megaphone, ArrowsClockwise,
  ChartBar, LinkSimple, EnvelopeSimple, ArrowRight, ShieldCheck,
} from '@phosphor-icons/react'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import { trackEvent, trackSignupClick } from '../lib/analytics'
import { START_URL } from '../lib/links'

// For pastors and staff who run small groups: what Coveyspace does for their groups and their church,
// how it sits beside Planning Center, and how to start with a few groups.

const CONTACT_URL = 'mailto:hello@coveyspace.com?subject=' + encodeURIComponent('Coveyspace for our church')
const PAGE_URL = 'https://www.coveyspace.com/churches'
const TITLE = 'Coveyspace for Churches — Small Group App That Works with Planning Center'
const DESCRIPTION = 'Give every small group one place for meals, prayer and chat. Link them to your church and send announcements to every group at once. Works with Planning Center and is free for groups and churches.'

const FOR_GROUPS = [
  { Icon: ForkKnife,      title: 'Meals that organize themselves', desc: 'Weekly meal sign-ups that move to the next meal on their own, so no one has to run a spreadsheet or chase people in a group text.' },
  { Icon: HandsPraying,   title: 'Prayer that doesn’t get lost',   desc: 'Every member has a prayer page the group can look back on, instead of requests buried in a group text.' },
  { Icon: ChatCircleDots, title: 'A chat that isn’t anyone’s phone number', desc: 'A main group chat, direct messages, photos and polls live in the same app as everything else.' },
  { Icon: BookOpenText,   title: 'This week’s questions, one tap away', desc: 'Post sermon discussion questions or a study guide, and every member can open it from the home screen.' },
]

const FOR_CHURCH = [
  { Icon: LinkSimple,       title: 'Link every group with one code', desc: 'Share your Church Code with group leaders. They enter it once and their group is part of your church.' },
  { Icon: Megaphone,        title: 'Announcements that reach every group', desc: 'Message every member of every group at once, or reach just the leaders in their own channel.' },
  { Icon: ArrowsClockwise,  title: 'Works with Planning Center', desc: 'Connect Planning Center to invite people from your People list or import a whole group in one step. New members can be added back to a Planning Center group automatically if you turn that on.' },
  { Icon: ChartBar,         title: 'See which groups are thriving', desc: 'See how many groups and members you have and which groups have gone quiet, so you know who to check in on.' },
]

// Screens from a demo church ("Hillside Church"), captured by coveyspace-app
// e2e/fake-backend/tests/marketing-church-screenshots.mjs
const CHURCH_SCREENS = [
  { src: '/screenshots/church-settings.jpg', title: 'Your code and announcements', desc: 'Share one code with group leaders, then write to every group from one place.', alt: 'Church Settings for Hillside Church: the church code HILL24 and an announcement about Serve Day sent to all members' },
  { src: '/screenshots/church-announcement.jpg', title: 'What members see', desc: 'Announcements show up in every member’s Resources tab, marked as new.', alt: 'A member’s Resources tab with a new Church Bulletin from Hillside Church about Serve Day' },
  { src: '/screenshots/church-overview.jpg', title: 'Every group at a glance', desc: 'Group sizes, and which groups are active or have gone quiet.', alt: 'Church Analytics for Hillside Church: 6 groups and 65 members, with each group marked Active or Quiet' },
]

const PILOT_STEPS = [
  { title: 'Send a quick email', desc: 'Tell me how your groups run today and what you’d like help with. I’ll reply personally.' },
  { title: 'Start with a few groups', desc: 'Pick 3 to 5 groups, such as ones just forming. I’ll set up your church and help their leaders get going.' },
  { title: 'Look back together', desc: 'After 6 to 8 weeks we’ll look honestly at what worked, and you decide what’s next.' },
]

const QUESTIONS = [
  { q: 'What does it cost?', a: 'Coveyspace is free for small groups and the churches they belong to. There’s no subscription and no contract.' },
  { q: 'Do we have to stop using Planning Center?', a: 'No. Keep using Planning Center to list groups and sign people up. Coveyspace is where each group stays connected during the week. It can also read your Planning Center people and groups to make inviting easier.' },
  { q: 'Who can see what?', a: 'Each group’s chats, prayer requests and meals are visible only to that group’s members. As a church admin, you see each group’s size and activity and can send announcements. You don’t see anyone’s messages or prayer requests. We never sell data or share it with advertisers.' },
  { q: 'How much work is it for group leaders?', a: 'Setting up a group takes a couple of minutes. The leader shares an invite code, and members join from any phone or computer. There’s nothing to download from an app store.' },
]

function Card({ Icon, title, desc }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
      <div className="w-10 h-10 rounded-xl bg-jade-50 text-jade-700 flex items-center justify-center mb-4">
        <Icon size={22} weight="duotone" aria-hidden="true" />
      </div>
      <h3 className="font-bold text-lg text-stone-800 mb-1.5">{title}</h3>
      <p className="text-stone-600 leading-relaxed">{desc}</p>
    </div>
  )
}

function EmailLink({ where, children = 'Questions? Email me' }) {
  return (
    <a
      href={CONTACT_URL}
      onClick={() => trackEvent('church_contact_click', { where })}
      className="inline-flex items-center gap-1.5 min-h-11 font-semibold text-stone-700 hover:text-stone-900 hover:underline underline-offset-4"
    >
      <EnvelopeSimple size={18} weight="bold" aria-hidden="true" /> {children}
    </a>
  )
}

export default function ChurchesPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: QUESTIONS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }

  // The hero rises in piece by piece when the page opens (not for people who asked for less motion)
  const still = useReducedMotion()
  const rise = i => still ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content="https://www.coveyspace.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content="https://www.coveyspace.com/og-image.png" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Nav />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-jade-50 to-white px-6 pt-16 pb-14 lg:pt-24 lg:pb-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.p {...rise(0)} className="text-sm font-semibold uppercase tracking-wider text-jade-700 mb-3">For pastors and small group staff</motion.p>
            <motion.h1 {...rise(1)} className="font-display font-normal text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-tight mb-5">
              Help every group care for each other between Sundays.
            </motion.h1>
            <motion.p {...rise(2)} className="text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto mb-8">
              Planning Center gets people into a group. Coveyspace is where that group lives during the week, with meals, prayer, chat and this week’s questions in one place. Your church can link every group and reach all of them at once.
            </motion.p>
            <motion.div {...rise(3)} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a
                href={START_URL}
                onClick={() => trackSignupClick('churches')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-jade-700 text-white font-semibold uppercase tracking-[0.08em] text-sm rounded-md hover:bg-stone-800 transition-colors shadow-md"
              >
                Try it with your own group <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </a>
              <EmailLink where="hero" />
            </motion.div>
            <motion.p {...rise(4)} className="text-sm text-stone-600 mt-6">Free for groups and churches · Works with Planning Center</motion.p>
          </div>
        </section>

        {/* What groups get */}
        <section aria-labelledby="for-groups" className="px-6 py-14 lg:py-20">
          <div className="max-w-5xl mx-auto">
            <h2 id="for-groups" className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-3 text-center">What your groups get</h2>
            <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">Everything leaders juggle in group texts and spreadsheets today, now in one app every member can use.</p>
            <div className="grid sm:grid-cols-2 gap-5">
              {FOR_GROUPS.map(c => <Card key={c.title} {...c} />)}
            </div>
          </div>
        </section>

        {/* What the church gets */}
        <section aria-labelledby="for-church" className="px-6 py-14 lg:py-20 bg-stone-50">
          <div className="max-w-5xl mx-auto">
            <h2 id="for-church" className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-3 text-center">What your church gets</h2>
            <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">See all your groups in one place and reach them without replacing the tools you already use.</p>
            <div className="grid sm:grid-cols-2 gap-5">
              {FOR_CHURCH.map(c => <Card key={c.title} {...c} />)}
            </div>

            <ul className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 max-w-sm sm:max-w-none mx-auto">
              {CHURCH_SCREENS.map(s => (
                <li key={s.src} className="flex flex-col items-center text-center">
                  <div className="w-52 p-2 bg-stone-800 rounded-[1.75rem] shadow-xl">
                    <img src={s.src} alt={s.alt} width="600" height="1298" loading="lazy" className="block w-full rounded-[1.25rem]" />
                  </div>
                  <p className="mt-4 font-semibold text-stone-800">{s.title}</p>
                  <p className="text-sm text-stone-600 max-w-[16rem]">{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pilot */}
        <section aria-labelledby="pilot" className="px-6 py-14 lg:py-20">
          <div className="max-w-4xl mx-auto">
            <h2 id="pilot" className="font-display font-normal text-3xl sm:text-4xl text-stone-800 mb-3 text-center">Start small</h2>
            <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">You don’t need to roll it out to every group. Try it with a few and see.</p>
            <ol className="grid md:grid-cols-3 gap-5">
              {PILOT_STEPS.map((s, i) => (
                <li key={s.title} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
                  <span className="w-9 h-9 rounded-full bg-jade-700 text-white font-display text-lg flex items-center justify-center mb-4" aria-hidden="true">{i + 1}</span>
                  <h3 className="font-bold text-lg text-stone-800 mb-1.5">{s.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
            <div className="text-center mt-10">
              <EmailLink where="pilot">Email hello@coveyspace.com to start</EmailLink>
            </div>
          </div>
        </section>

        {/* Founder note */}
        <section aria-labelledby="founder" className="px-6 pb-14 lg:pb-20">
          <div className="max-w-3xl mx-auto bg-jade-50 rounded-2xl p-7 sm:p-9">
            <h2 id="founder" className="font-display font-normal text-xl text-stone-800 mb-3">Built inside a small group</h2>
            <p className="text-stone-700 leading-relaxed">
              I’m Vuong. I built Coveyspace for my own community group at Bridgetown Church in Portland, where my wife and I coordinate meals. Bridgetown now suggests it to its groups, and I’d love to help yours spend less time coordinating and more time with each other.
            </p>
          </div>
        </section>

        {/* Questions */}
        <section aria-labelledby="church-questions" className="px-6 pb-16 lg:pb-24">
          <div className="max-w-3xl mx-auto">
            <h2 id="church-questions" className="font-display font-normal text-3xl text-stone-800 mb-6 flex items-center gap-3">
              <ShieldCheck size={28} weight="duotone" className="text-jade-700" aria-hidden="true" /> Questions churches ask
            </h2>
            <dl className="divide-y divide-stone-100 border-y border-stone-100">
              {QUESTIONS.map(({ q, a }) => (
                <div key={q} className="py-5">
                  <dt className="font-semibold text-stone-800 mb-1.5">{q}</dt>
                  <dd className="text-stone-600 leading-relaxed">{a}</dd>
                </div>
              ))}
            </dl>
            <p className="text-stone-600 mt-6">
              Something else? Email <a href={CONTACT_URL} onClick={() => trackEvent('church_contact_click', { where: 'questions' })} className="font-semibold text-jade-700 hover:underline">hello@coveyspace.com</a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
