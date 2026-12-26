import { motion, useScroll, useSpring } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import Art from './components/Art.jsx'
import ClaimCheck from './components/ClaimCheck.jsx'
import Lens from './components/Lens.jsx'
import { bench, community, journey, keyboard, person, projects, roles } from './content.js'
import ThemeToggle from './components/ThemeToggle.jsx'

const nav = [
  ['#about', 'About'],
  ['#hakiki', 'Hakiki'],
  ['#work', 'Projects'],
  ['#journey', 'Journey'],
  ['#contact', 'Contact'],
]

function Header() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <header className="sticky top-0 z-20 bg-slide/90 backdrop-blur">
      <div className="wrap flex items-center justify-between gap-4 py-4">
        <a href="#top" className="font-display text-lg font-bold">{person.name}</a>
        <div className="flex items-center gap-3 md:gap-7">
          <nav className="hidden gap-7 text-sm font-semibold md:flex">
            {nav.map(([href, label]) => <a key={href} href={href} className="hover:text-violet">{label}</a>)}
          </nav>
          <ThemeToggle />
          <a href="#contact" className="btn bg-ink py-2 text-sm text-white md:hidden">Contact</a>
        </div>
      </div>
      <motion.div className="h-[3px] origin-left bg-eosin" style={{ scaleX }} />
    </header>
  )
}

// Shows public/joseph.jpg when you add it, and your initials until then
function Portrait() {
  const [missing, setMissing] = useState(false)
  return (
    <div className="portrait">
      {missing ? (
        <span className="font-display text-7xl font-extrabold text-violet">JM</span>
      ) : (
        <img src="/joseph.jpg" alt="Joseph Macharia" onError={() => setMissing(true)} className="size-full object-cover" />
      )}
    </div>
  )
}

// Appears only once you put your CV at public/cv.pdf
function CvButton() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    fetch('/cv.pdf', { method: 'HEAD' })
      .then((r) => setReady(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => {})
  }, [])
  return ready ? <a href="/cv.pdf" download className="btn border-2 border-current">Download my CV</a> : null
}

function CopyEmail() {
  const [done, setDone] = useState(false)
  const copy = () => navigator.clipboard?.writeText(person.email).then(() => setDone(true))
  return (
    <button onClick={copy} className="btn border-2 border-white/40" aria-live="polite">
      {done ? 'Email copied' : 'Copy email address'}
    </button>
  )
}

function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  return (
    <ol ref={ref} className="relative mt-12 ml-2 space-y-10 pl-8">
      <span className="absolute inset-y-1 left-0 w-0.5 bg-ink/10" />
      <motion.span className="absolute inset-y-1 left-0 w-0.5 origin-top bg-violet" style={{ scaleY: scrollYProgress }} />
      {journey.map((step, i) => {
        const future = i === journey.length - 1
        return (
          <li key={step.title} className="relative">
            <span className={`absolute top-1.5 -left-[39px] size-4 rounded-full border-4 border-violet ${future ? 'bg-slide' : 'bg-violet'}`} />
            <p className="text-sm font-semibold text-violet">{step.when}</p>
            <h3 className="font-display text-xl font-bold">{step.title}</h3>
            <p className="max-w-xl text-ink/70">{step.text}</p>
          </li>
        )
      })}
    </ol>
  )
}

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <section className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
              I learn at the lab bench. Then I build what’s missing.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink/75">
  I’m Joseph, a fourth-year Medical Laboratory Sciences student in Kenya. I’m working towards healthcare where emerging technology makes diagnosis faster, records more reliable and financing fairer.
</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#hakiki" className="btn bg-violet text-white">See what I’m building</a>
              <CvButton />
              <a href="#contact" className="btn border-2 border-ink/20">Work with me</a>
            </div>
          </motion.div>
          <Lens />
        </section>

        <section id="about" className="bg-white py-20">
          <div className="wrap">
            <div className="grid items-center gap-10 md:grid-cols-[280px_1fr]">
              <Portrait />
              <div>
                <h2 className="h2">Health is where I start. Technology is how I help.</h2>
                <p className="mt-4 max-w-2xl text-lg text-ink/75">
                  Clinical attachment at Kerugoya County Referral Hospital showed me the work behind every result, and the paperwork that follows it. I build from what I see there, alongside people whose skills complete mine.
                </p>
              </div>
            </div>
            <div className="mt-14 grid overflow-hidden rounded-3xl md:grid-cols-2">
              {[
                ['At the bench', bench, 'bg-[#fbe4ea]'],
                ['At the keyboard', keyboard, 'bg-[#e6e1fa]'],
              ].map(([title, items, bg]) => (
                <div key={title} className={`${bg} p-7 sm:p-10`}>
                  <h3 className="font-display text-2xl font-bold">{title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => <li key={item} className="chip">{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="hakiki" className="bg-ink py-20 text-white">
          <div className="wrap grid items-start gap-12 lg:grid-cols-2">
            <div>
              <h2 className="h2">Hakiki catches claim errors before they cost a hospital time</h2>
              <p className="mt-5 max-w-xl text-lg text-white/80">
                During my attachment, claims officers showed us how claims to the Social Health Authority pass through several reviews, where avoidable errors delay the money hospitals depend on. Hakiki checks a draft claim first, scores it and explains each problem in plain language. The officer still makes the decision.
              </p>
              <dl className="mt-8 space-y-5">
                {[
                  ['My role', 'Founder. I spoke with claims officers and, with my team, interviewed Kirinyaga County’s Head of Insurance and a claims management lead. Our backend engineer did most of the technical build.'],
                  ['So far', 'A working prototype, and second place at a Digital Health Financing Hackathon in July 2026.'],
                  ['Next', 'Complete Digital Health Agency registration, then pursue a partnership agreement with Kerugoya Level 5 Hospital.'],
                ].map(([term, text]) => (
                  <div key={term} className="border-l-4 border-eosin pl-4">
                    <dt className="font-display font-bold">{term}</dt>
                    <dd className="text-white/75">{text}</dd>
                  </div>
                ))}
              </dl>
              <a href="https://github.com/Linnnetteseven/claimsense" className="mt-8 inline-block font-semibold underline">Read the Hakiki code</a>
            </div>
            <ClaimCheck />
          </div>
        </section>

        <section id="work" className="wrap py-20">
          <h2 className="h2">Other things I’ve helped build</h2>
          <div className="mt-10 space-y-6">
            {projects.map((p, i) => (
              <article key={p.id} className="project grid overflow-hidden rounded-3xl bg-white md:grid-cols-5">
                <div className={`grid place-items-center bg-[#eceaf8] p-6 md:col-span-2 ${i % 2 ? 'md:order-2' : ''}`}>
                  <div className="w-full max-w-xs"><Art id={p.id} /></div>
                </div>
                <div className="p-7 md:col-span-3 md:p-10">
                  <h3 className="font-display text-3xl font-bold">{p.name}</h3>
                  <p className="text-sm font-semibold text-violet">{p.kind}</p>
                  <p className="mt-3 max-w-xl text-ink/75">{p.text}</p>
                  <p className="mt-3 text-sm text-ink/55">{p.note}</p>
                  {p.link && <a href={p.link} className="mt-5 inline-block font-semibold underline">View {p.name} code</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="bg-white py-20">
          <div className="wrap grid gap-14 lg:grid-cols-2">
            <div>
              <h2 className="h2">The path so far</h2>
              <Journey />
            </div>
            <div>
              <h2 className="h2">Leading and serving</h2>
              <ul className="mt-10 divide-y divide-ink/10">
                {roles.map((r) => (
                  <li key={r.title} className="py-5">
                    <h3 className="font-display text-xl font-bold">{r.title}</h3>
                    <p className="text-ink/70">{r.where}</p>
                    {r.link && <a href={r.link} className="text-sm font-semibold underline">{r.linkText}</a>}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 font-display text-xl font-bold">For my community</h3>
              <ul className="mt-3 space-y-2 text-ink/75">
                {community.map((c) => (
                  <li key={c.text}>{c.link ? <a className="underline" href={c.link}>{c.text}</a> : c.text}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-violet py-24 text-white">
          <div className="wrap">
            <h2 className="h2 max-w-3xl">Let’s make healthcare work better</h2>
            <dl className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ['Investors', 'Ask me about Hakiki, what we have learned and what we need for a first hospital pilot.'],
                ['Institutions', 'I’m looking for health-tech scholarships, training, research and pilot partnerships.'],
                ['Employers', 'I bring laboratory training and hands-on software work to health teams.'],
              ].map(([who, text]) => (
                <div key={who}>
                  <dt className="font-display text-xl font-bold">{who}</dt>
                  <dd className="mt-1 text-white/80">{text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${person.email}`} className="btn bg-white text-ink">Email me</a>
              <CopyEmail />
              <a href={person.linkedin} className="btn border-2 border-white/40">LinkedIn</a>
              <a href={person.github} className="btn border-2 border-white/40">GitHub</a>
              <CvButton />
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap py-8 text-sm text-ink/60">{person.name}, Kerugoya, Kenya</footer>
    </div>
  )
}
