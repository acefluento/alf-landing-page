import { trustChecks, clientLogos, heroTestimonial } from '@/data/site-content'
import { Check, Star } from 'lucide-react'

function DashboardMockup() {
  return (
    <div className="relative animate-hero-img" style={{ perspective: '1200px' }}>
      <div
        className="dark-island rounded-2xl p-6 space-y-5"
        style={{ transform: 'rotateY(-8deg) rotateX(4deg)' }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Acquisition Pipeline</h3>
          <span className="mono text-teal">Live</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="kpi-box">
            <p className="mono text-white/40 mb-1">Active Inquiries</p>
            <p className="display text-2xl">+24</p>
          </div>
          <div className="kpi-box">
            <p className="mono text-white/40 mb-1">Cost / Lead</p>
            <p className="display text-2xl">$14.30</p>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Lead Captured', color: 'bg-teal', time: '2m ago' },
            { label: 'New Booking', color: 'bg-teal-dark', time: '14m ago' },
            { label: 'Strategy Call', color: 'bg-brand-red', time: '1h ago' },
          ].map((e) => (
            <div key={e.label} className="flex items-center gap-3 text-sm">
              <div className={`w-2 h-2 rounded-full ${e.color}`} />
              <span className="text-white/70">{e.label}</span>
              <span className="ml-auto mono text-white/30">{e.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="float-card absolute -bottom-4 -right-4 animate-float-delayed z-20">
        <p className="text-sm font-semibold">Follow-up that happens.</p>
      </div>

      <div className="hidden lg:block absolute -top-6 -left-10 max-w-[220px] z-20 animate-float">
        <div className="bg-card border-2 border-border rounded-2xl p-4 shadow-2xl">
          <div className="flex gap-0.5 mb-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <p className="text-sm text-foreground/90 leading-snug mb-3">
            &ldquo;{heroTestimonial.quote}&rdquo;
          </p>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-red to-teal" />
            <div>
              <p className="text-xs font-semibold text-foreground leading-tight">
                {heroTestimonial.name}
              </p>
              <p className="text-[10px] text-muted-foreground leading-tight">
                {heroTestimonial.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <>
      <section className="city-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-location">Web design &amp; lead generation in Cleveland, Ohio</p>
          <h1 id="hero-title">Turn website visits<br />into <em>booked calls.</em></h1>
          <p className="hero-summary">
            We build websites and automate follow-up for assisted living communities,
            churches, and local service businesses so every inquiry has a next step.
          </p>
          <div className="hero-actions">
            <a href="#book" className="btn-primary">
              Book a free strategy call
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </a>
            <a href="#work" className="work-link">See our work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <img className="skyline" src="/cleveland.svg" alt="" width="1600" height="360" />
      </section>
    
    <section id="work" className="scroll-mt-20 py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="display text-3xl mb-6">Our work</h2>
          <div className="space-y-2 animate-hero-5">
            {trustChecks.map((check) => (
              <div key={check} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-teal flex-shrink-0" />
                {check}
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-border animate-hero-5">
            <p className="mono text-muted-foreground/60 mb-4">Trusted By Local Brands</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 opacity-60">
              {clientLogos.map((logo) => (
                <span
                  key={logo}
                  className="font-bold text-sm md:text-base tracking-tight text-muted-foreground"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <DashboardMockup />
        </div>
      </div>
    </section>
    </>
  )
}
