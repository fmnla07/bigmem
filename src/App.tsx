import { useEffect, useState } from 'react'
import './App.css'

type Theme = 'dark' | 'light'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#upcoming' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M4.5 15.5 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="site-shell min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <header className="site-header sticky top-0 z-50">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a className="brand-link flex items-center gap-3" href="#top" aria-label="BigMem Entertainment home">
            <img className="brand-logo" src="/Logo.jpg" alt="" />
            <span className="brand-name">BIGMEM<span>.</span></span>
          </a>

          <div className="relative">
            <button
              className={`nav-toggle inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ${menuOpen ? 'is-open' : ''}`}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="main-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Explore
              <span className={`chevron ${menuOpen ? 'rotate-180' : ''}`}><ChevronIcon /></span>
            </button>
            {menuOpen && (
              <nav
                className="menu-panel absolute right-0 top-[calc(100%+12px)] w-56 rounded-2xl p-2 shadow-2xl"
                id="main-menu"
                aria-label="Main navigation"
              >
                {navigation.map((item, index) => (
                  <a
                    className="menu-link flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium"
                    href={item.href}
                    key={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <span className="menu-index">0{index + 1}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div className="header-actions flex items-center gap-3">
            <button
              className="theme-toggle inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium"
              type="button"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <a className="button-primary header-cta hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-bold sm:inline-flex" href="#upcoming">
              Upcoming events <ArrowIcon />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16" id="top">
          <div className="hero-copy">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="eyebrow-line" />
              BIGMEM ENTERTAINMENT
            </p>
            <p className="hero-kicker mb-4">EXPERIENCES · CULTURE · CONNECTION</p>
            <h1 className="hero-title mb-6 font-black uppercase tracking-[-0.065em]">
              Make some<br />
              <span>noise.</span> Make<br />
              <span className="accent-text">memories.</span>
            </h1>
            <p className="hero-description mb-8 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
              Big nights, bold ideas, unforgettable experiences. We bring people together through entertainment that stays with you.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a className="button-primary inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-bold" href="#upcoming">
                Discover BigMem <ArrowIcon />
              </a>
              <a className="button-secondary inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold" href="#about">
                Get to know us <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-footnote mt-12 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="accent-text">01 / 03</span>
              <span className="footnote-rule" />
              <span>Events · Creativity · Community</span>
            </div>
          </div>

          <a className="feature-poster group relative mx-auto block w-full max-w-[440px] overflow-hidden rounded-[26px]" href="#events" aria-label="Explore the BigMem Halloween event">
            <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" src="/DP.jpg" alt="The Old Religion Halloween event poster featuring a costumed performer" />
            <div className="poster-shade absolute inset-0" />
            <div className="poster-tag absolute left-5 top-5 flex items-center gap-2 rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em]">
              <span className="live-dot" /> BIGMEM PRESENTS
            </div>
            <div className="poster-caption absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">A night to remember</p>
                <p className="text-xl font-black uppercase tracking-tight text-white sm:text-2xl">The Old Religion</p>
              </div>
              <span className="poster-arrow flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"><ArrowIcon /></span>
            </div>
          </a>
        </section>

        <section className="about-section border-y border-[var(--line)]" id="about">
          <div className="about-layout mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14 md:py-24">
            <div className="about-heading-wrap">
              <p className="eyebrow mb-5 flex items-center gap-3">
                <span className="eyebrow-line" />
                WHO WE ARE
              </p>
              <h2 className="about-headline uppercase">
                <span>We create</span>
                <span className="about-outline">experiences.</span>
                <span className="accent-text">We amplify</span>
                <span>brands.</span>
              </h2>
            </div>
            <div className="about-story">
              <div className="about-story-top">
                <span className="live-dot" />
                <p>EXPERIENCES · CULTURE · CONNECTION</p>
                <span className="about-story-number">01 — 03</span>
              </div>
              <p className="about-story-copy">
                BigMem is an entertainment company creating lively events and memorable experiences. From the first idea to the final song, we make space for people to connect, celebrate, and be part of something special.
              </p>
              <div className="about-story-bottom">
                <div className="about-tags" aria-label="What BigMem is about">
                  <span>Events</span>
                  <span>Creativity</span>
                  <span>Community</span>
                </div>
                <a className="text-link inline-flex items-center gap-2 text-sm font-bold" href="https://www.instagram.com/bigmem_ent/" target="_blank" rel="noreferrer">
                  Follow the BigMem story <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[0.75fr_1.25fr] md:items-center md:py-16" aria-labelledby="milestones-heading">
          <div>
            <p className="eyebrow mb-3">BIGMEM MILESTONES TO DATE</p>
            <h2 className="section-title text-2xl font-black uppercase tracking-[-0.05em] sm:text-3xl" id="milestones-heading">
              A growing crowd. Unforgettable nights.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="milestone-card rounded-2xl border border-[var(--line)] p-5 sm:p-7">
              <p className="text-4xl font-black tracking-[-0.06em] text-[var(--accent)] sm:text-5xl">10+</p>
              <p className="mt-2 text-sm font-semibold">Events held</p>
            </div>
            <div className="milestone-card rounded-2xl border border-[var(--line)] p-5 sm:p-7">
              <p className="text-4xl font-black tracking-[-0.06em] text-[var(--accent)] sm:text-5xl">200+</p>
              <p className="mt-2 text-sm font-semibold">Tickets sold across all events</p>
            </div>
          </div>
        </section>

        <section className="events-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24" id="events">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-4">MAKE IT A NIGHT</p>
              <h2 className="section-title text-3xl font-black uppercase tracking-[-0.05em] sm:text-5xl">BigMem events</h2>
            </div>
            <p className="section-note max-w-md text-sm leading-6 sm:text-right">
              From themed parties to one-of-a-kind gatherings, there's always a reason to get together.
            </p>
          </div>
          <article className="event-card grid overflow-hidden rounded-[24px] md:grid-cols-[0.8fr_1.2fr]">
            <div className="event-image relative min-h-[330px] overflow-hidden md:min-h-[470px]">
              <img className="absolute inset-0 h-full w-full object-cover object-[center_30%]" src="/DP.jpg" alt="Poster for The Old Religion Halloween event" />
              <div className="event-image-shade absolute inset-0" />
              <span className="event-stamp absolute left-5 top-5 rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em]">PAST EVENT · PLYMOUTH</span>
            </div>
            <div className="event-details flex flex-col justify-center p-7 sm:p-10 md:p-12">
              <p className="eyebrow mb-4">HALLOWEEN · 31 OCT</p>
              <h3 className="mb-5 text-3xl font-black uppercase leading-[1.05] tracking-[-0.05em] sm:text-5xl">The Old<br className="hidden sm:block" /> Religion</h3>
              <p className="event-copy max-w-lg text-sm leading-7 sm:text-base">
                A Halloween takeover for everyone brave enough to enter. BigMem brought the atmosphere, the music, and the memories to Plymouth.
              </p>
              <div className="event-meta mt-8 grid max-w-md grid-cols-2 gap-4 border-t border-[var(--line)] pt-5">
                <div><p className="meta-label">LOCATION</p><p className="mt-1 text-sm font-semibold">Plymouth</p></div>
                <div><p className="meta-label">THE VIBE</p><p className="mt-1 text-sm font-semibold">One for the books</p></div>
              </div>
              <a className="text-link mt-7 inline-flex items-center gap-2 self-start text-sm font-bold" href="https://www.instagram.com/bigmem_ent/" target="_blank" rel="noreferrer">
                See more BigMem updates <ArrowIcon />
              </a>
            </div>
          </article>
        </section>

        <section className="gallery-section border-y border-[var(--line)]" id="gallery">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow mb-4">THE SCENE, IN MOTION</p>
                <h2 className="section-title text-3xl font-black uppercase tracking-[-0.05em] sm:text-5xl">Feel the energy.</h2>
              </div>
              <p className="section-note max-w-sm text-sm leading-6 sm:text-right">A few favorite moments from the BigMem archive.</p>
            </div>

            <div className="video-carousel overflow-hidden rounded-[24px]">
              <div className="grid md:grid-cols-[1.25fr_0.75fr]">
                <div className="video-frame relative min-h-[260px] bg-black md:min-h-[480px]">
                  <video
                    className="absolute inset-0 h-full w-full object-contain"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/DP.jpg"
                    src="/videos/event-recap.mp4"
                  >
                    Your browser does not support the video element.
                  </video>
                </div>
                <div className="video-info flex flex-col justify-between p-6 sm:p-9">
                  <div>
                    <p className="eyebrow mb-4">EVENT RECAP</p>
                    <h3 className="text-2xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-3xl">The Old Religion — Halloween night</h3>
                    <p className="video-description mt-4 text-sm leading-6">
                      Relive the moments, the people, and the atmosphere that make every BigMem event its own story.
                    </p>
                  </div>
                  <div className="mt-8 border-t border-[var(--line)] pt-5">
                    <span className="video-count text-xs font-bold uppercase tracking-[0.16em]">BIGMEM ARCHIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="upcoming-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24" id="upcoming">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-4">COMING UP NEXT</p>
              <h2 className="section-title text-3xl font-black uppercase tracking-[-0.05em] sm:text-5xl">The next big night.</h2>
            </div>
            <p className="section-note max-w-sm text-sm leading-6 sm:text-right">Get a first look at the upcoming BigMem event.</p>
          </div>

          <div className="space-y-8">
            <article className="event-card grid overflow-hidden rounded-[24px] md:grid-cols-[0.8fr_1.2fr]">
              <div className="event-image relative min-h-[360px] overflow-hidden md:min-h-[620px]">
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  src="/DP3.jpg"
                  alt="Private Pyjamas Christmas Party poster for Friday December 18"
                />
                <div className="event-image-shade absolute inset-0" />
                <span className="event-stamp absolute left-5 top-5 rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em]">UPCOMING EVENT · DEC 18</span>
              </div>
              <div className="event-details flex flex-col justify-center p-7 sm:p-10 md:p-12">
                <p className="eyebrow mb-4">CHRISTMAS PARTY</p>
                <h3 className="mb-4 text-3xl font-black uppercase leading-[1.05] tracking-[-0.05em] sm:text-5xl">Private Pyjamas<br />Christmas Party</h3>
                <p className="event-copy max-w-lg text-sm leading-7 sm:text-base">
                  Celebrate the festive season at Private Pyjamas Party, hosted by BigMem.
                </p>
                <div className="event-meta mt-7 grid max-w-md grid-cols-2 gap-4 border-t border-[var(--line)] pt-5">
                  <div><p className="meta-label">DATE</p><p className="mt-1 text-sm font-semibold">Friday, December 18</p></div>
                  <div><p className="meta-label">ENTRY</p><p className="mt-1 text-sm font-semibold">Strictly by invitation</p></div>
                </div>
              </div>
            </article>

            <article className="event-card grid overflow-hidden rounded-[24px] md:grid-cols-[0.8fr_1.2fr]">
              <a
                className="event-image group relative min-h-[360px] overflow-hidden md:min-h-[620px]"
                href="#upcoming-event-video"
                aria-label="Jump to the DJ Essential event teaser"
              >
                <img
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  src="/DP2.jpg"
                  alt="DJ Essential live in Luton, December 26th, at Webs N Roots"
                />
                <div className="event-image-shade absolute inset-0" />
                <span className="event-stamp absolute left-5 top-5 rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em]">UPCOMING EVENT · DEC 26</span>
              </a>
              <div className="event-details flex flex-col justify-center p-7 sm:p-10 md:p-12">
                <p className="eyebrow mb-4">PREMIUM PARTY TOUR</p>
                <h3 className="mb-4 text-3xl font-black uppercase leading-[1.05] tracking-[-0.05em] sm:text-5xl">DJ Essential<br />Live in Luton</h3>
                <p className="event-copy max-w-lg text-sm leading-7 sm:text-base">
                  Join BigMem for a night with DJ Essential, live at Webs N Roots. The event poster and teaser are right here.
                </p>
                <div className="event-meta mt-7 grid max-w-md grid-cols-2 gap-4 border-t border-[var(--line)] pt-5">
                  <div><p className="meta-label">DATE &amp; TIME</p><p className="mt-1 text-sm font-semibold">December 26 · 9 PM</p></div>
                  <div><p className="meta-label">VENUE</p><p className="mt-1 text-sm font-semibold">Webs N Roots, LU1 2EP</p></div>
                </div>
                <a className="button-primary mt-7 inline-flex items-center gap-2 self-start rounded-full px-5 py-3 text-sm font-bold" href="#upcoming-event-video">
                  Watch the event teaser <ArrowIcon />
                </a>
                <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-black">
                  <video
                    className="block aspect-video w-full object-contain"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/DP2.jpg"
                    src="/videos/vid2.mp4"
                    id="upcoming-event-video"
                    aria-label="DJ Essential live in Luton event teaser"
                  >
                    Your browser does not support the video element.
                  </video>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24" id="contact">
          <div className="contact-card relative overflow-hidden rounded-[26px] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="contact-orb" />
            <p className="eyebrow relative mb-4">LET'S MAKE SOMETHING MATTER</p>
            <h2 className="relative mx-auto max-w-3xl text-3xl font-black uppercase leading-[1.05] tracking-[-0.055em] sm:text-5xl md:text-6xl">
              Got a big idea?<br /><span className="accent-text">Let's make it happen.</span>
            </h2>
            <a className="button-primary relative mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-bold" href="https://www.instagram.com/bigmem_ent/" target="_blank" rel="noreferrer">
              Connect with BigMem <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between">
          <a className="brand-link flex items-center gap-3" href="#top" aria-label="BigMem Entertainment home">
            <img className="brand-logo footer-logo" src="/Logo.jpg" alt="" />
            <span className="brand-name">BIGMEM<span>.</span></span>
          </a>
          <p className="footer-note text-xs">Experiences, culture, and ideas worth sharing.</p>
          <div className="flex items-center gap-5 text-xs font-semibold">
            <a className="footer-link" href="https://www.instagram.com/bigmem_ent/" target="_blank" rel="noreferrer">Instagram <ArrowIcon /></a>
            <a className="footer-link" href="#top">Back to top ↑</a>
          </div>
          <p className="copyright text-[10px] font-bold uppercase tracking-[0.12em]">© {new Date().getFullYear()} BigMem Entertainment</p>
        </div>
      </footer>
    </div>
  )
}

export default App
