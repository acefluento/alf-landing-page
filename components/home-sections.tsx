const categories = [
  'Assisted Living & Care Brands',
  'Churches & Organizations',
  'Local Service Businesses',
  'Select Digital Brands',
]

const cards = [
  {
    title: 'Attract',
    subtitle: 'Get in front of the right people with the right message.',
    bullets: ['High-intent Meta campaigns', 'Local visibility', 'Offer positioning', 'Content direction'],
  },
  {
    title: 'Convert',
    subtitle: 'Turn visits into calls, forms, and booked conversations.',
    bullets: ['Conversion-engineered landing pages', 'Website messaging', 'Offer framing', 'Clear calls to action'],
  },
  {
    title: 'Follow Through',
    subtitle: 'Make sure leads do not die in the gap.',
    bullets: ['Faster follow-up', 'Basic automation', 'Booking flow cleanup', 'Retargeting and nurture support'],
  },
]

const services = [
  {
    problem: 'For businesses that need a clearer first impression',
    title: 'Website & Landing Page Builds',
    description:
      'For businesses that need a stronger digital presence and better conversion flow — not just a site that looks presentable.',
  },
  {
    problem: 'For brands that sound too generic',
    title: 'Messaging & Positioning',
    description:
      'For brands that need sharper, trust-building language so the right people understand why you matter — and why to call.',
  },
  {
    problem: 'For businesses that need more qualified attention',
    title: 'Lead Generation Campaigns',
    description:
      'For businesses that need more qualified attention coming in consistently — not random clicks or cheap impressions.',
  },
  {
    problem: 'For businesses losing leads before they close',
    title: 'Follow-Up & Automation',
    description:
      'For businesses losing leads because nobody responds fast enough or consistently enough — and it is costing real revenue.',
  },
  {
    problem: 'For brands that want a partner, not a vendor',
    title: 'Ongoing Optimization',
    description:
      'For brands that want a strategic partner refining what already works — testing, improving, and keeping everything sharp.',
  },
  {
    problem: 'For brands building content with a purpose',
    title: 'Content Direction',
    description:
      'For brands that need a content system aligned to growth — not random posts that generate activity but no traction.',
  },
]

const audiences = [
  {
    title: 'Assisted Living & Care Brands',
    description:
      'Calm, trustworthy digital presence built to reassure families and support inquiries without feeling clinical or pushy.',
  },
  {
    title: 'Churches & Community Organizations',
    description:
      'Clear communication systems that support outreach, credibility, and engagement — so the right people can find you and take the next step.',
  },
  {
    title: 'Local Service Businesses',
    description:
      'Websites and lead systems for painters, contractors, and local operators who need more calls, quotes, and booked conversations.',
  },
]

const caseStudies = [
  {
    brand: 'Creative Living Care Group',
    industry: 'Assisted Living · Clearwater, FL',
    tag: 'Healthcare',
    problem:
      'Families need trust before they ever reach out. The business had no meaningful digital presence — nothing to reassure visitors or support inquiries.',
    changed:
      'We improved the website structure, messaging clarity, trust signals, and inquiry path so the brand could make a stronger first impression.',
    outcome:
      'A more professional online presence built to reassure families and support lead flow — moving from zero visibility to a functional digital foundation.',
    quote:
      'From zero online visibility to a fully optimized, lead-generating digital presence — Acefluento engineered a complete digital transformation for our brand.',
  },
  {
    brand: 'Euclid Church of Christ',
    industry: 'Church / Organization · Cleveland, OH',
    tag: 'Organization',
    problem:
      'The congregation had no clear digital presence for outreach, no consistent communication channel, and no way for new visitors to understand what the church offered.',
    changed:
      'Built a stronger online presence, deployed a content and communication system, and clarified how visitors could get connected and take the next step.',
    outcome:
      'Improved digital credibility and community engagement — making it easier for people to find, trust, and engage with the organization.',
    quote:
      "Acefluento helped us build a real digital presence and grow our congregation's online community effectively.",
  },
  {
    brand: 'JR Global',
    industry: 'Painting / Local Service',
    tag: 'Local Service',
    problem:
      'Needed more consistent local lead flow and a digital presence that supported credibility and quote intent — not just a basic website.',
    changed:
      'Built a cleaner web presence designed around local visibility, trust signals, and a clear path from visit to inquiry.',
    outcome:
      'A stronger digital foundation that supports local search visibility and gives the business legitimacy with new prospects.',
  },
  {
    brand: 'MissionCoach AI',
    industry: 'Software / AI Product',
    tag: 'Software / AI',
    problem:
      'A modern AI product with unclear positioning — the messaging was too broad, the value was hard to grasp quickly, and the funnel had no clear conversion path.',
    changed:
      'Refined the positioning and messaging to make the product feel actionable, useful, and easy to understand. Tightened the funnel toward a clear next step.',
    outcome:
      'Sharper product framing that makes the offer easier to understand and easier to act on.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Audit',
    description:
      'We identify the bottlenecks in your messaging, website, and conversion flow.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We map the pages, positioning, and systems needed to move the business forward.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We write, design, refine, and launch what matters most.',
  },
  {
    number: '04',
    title: 'Improve',
    description:
      'We monitor what is working, fix what is not, and keep optimizing.',
  },
]

const packages = [
  {
    name: 'Starter Build',
    badge: null,
    description: 'For businesses that need a stronger first impression and a clear path to action.',
    includes: [
      'Strategy session',
      'Homepage or landing page',
      'Messaging cleanup',
      'CTA and inquiry flow setup',
    ],
    cta: 'Start with a Build',
    featured: false,
  },
  {
    name: 'Growth System',
    badge: 'Most Popular',
    description: 'For businesses that need both presence and lead flow — not one or the other.',
    includes: [
      'Website or landing pages',
      'Campaign strategy',
      'Funnel guidance',
      'Follow-up recommendations',
      'Optimization support',
    ],
    cta: 'Build My Growth System',
    featured: true,
  },
  {
    name: 'Ongoing Partner',
    badge: null,
    description: 'For businesses that want strategic execution without hiring in-house.',
    includes: [
      'Monthly support',
      'Site updates',
      'Messaging refinement',
      'Campaign support',
      'Performance reviews',
    ],
    cta: 'Apply for Ongoing Support',
    featured: false,
  },
]


const frame = 'mx-auto max-w-7xl px-6'
const grid = 'grid gap-5 md:grid-cols-3'
const panel = 'rounded-2xl border border-white/10 bg-white/[.035] p-6 lg:p-8'
const muted = 'text-muted-foreground leading-relaxed'
const label = 'text-xs font-bold uppercase tracking-[.16em] text-[#ff847d]'

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className={label}>{eyebrow}</p>
      <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
    </header>
  )
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
      {items.map(item => (
        <li key={item} className="flex gap-3 text-sm">
          <span aria-hidden="true" className="text-[#ff847d]">✓</span>{item}
        </li>
      ))}
    </ul>
  )
}

export function TrustStrip() {
  return (
    <div className="border-y border-white/10 py-6">
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-3 px-5 text-sm font-semibold">
        {categories.map(item => <li key={item}><span className="mr-2 text-[#ff847d]" aria-hidden="true">✦</span>{item}</li>)}
      </ul>
    </div>
  )
}

export function Services() {
  return (
    <>
      <section id="system" className="py-20">
        <div className={frame}>
          <Heading eyebrow="How it works" title="From the first visit to a booked call" />
          <div className={grid}>
            {cards.map((card, index) => (
              <article key={card.title} className={panel}>
                <span className={label}>0{index + 1}</span>
                <h3 className="mt-6 mb-3 text-2xl font-bold">{card.title}</h3>
                <p className={muted}>{card.subtitle}</p>
                <Checklist items={card.bullets} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="services" className="band py-20">
        <div className={frame}>
          <Heading eyebrow="Services" title="What we build and manage" />
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(service => (
              <article key={service.title} className="border-t border-white/15 pt-6">
                <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                <p className={muted}>{service.description}</p>
              </article>
            ))}
          </div>
          <a className="btn-primary mt-10" href="#book">Talk through your project →</a>
        </div>
      </section>
      <section id="who-we-help" className="py-20">
        <div className={frame}>
          <Heading eyebrow="Who we help" title="Local businesses and community organizations" />
          <div className={grid}>
            {audiences.map(item => (
              <article key={item.title} className="border-l-2 border-[#d2253e] pl-5">
                <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                <p className={muted}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Work() {
  return (
    <section id="work" className="band py-20">
      <div className={frame}>
        <Heading eyebrow="Selected work" title="Client projects and results" />
        <div className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map(study => (
            <article key={study.brand} className={panel}>
              <p className={label}>{study.industry}</p>
              <h3 className="mt-3 mb-5 text-2xl font-bold">{study.brand}</h3>
              <p className={muted}>{study.problem}</p>
              <p className="mt-5 border-t border-white/10 pt-5"><strong>Result</strong></p>
              <p className="mt-2 leading-relaxed">{study.outcome}</p>
              <details className="mt-5">
                <summary className="cursor-pointer font-semibold text-[#ff958e]">What we changed</summary>
                <p className="mt-3 leading-relaxed">{study.changed}</p>
                {study.quote && <blockquote className="mt-4 border-l-2 border-[#d2253e] pl-4 italic">“{study.quote}”</blockquote>}
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProcessAndPackages() {
  return (
    <>
      <section id="process" className="py-20">
        <div className={frame}>
          <Heading eyebrow="Our process" title="How we work together" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(step => (
              <li key={step.number} className="border-t border-white/15 pt-5">
                <span className={label}>{step.number}</span>
                <h3 className="my-3 text-2xl font-bold">{step.title}</h3>
                <p className={muted}>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="pricing" className="band py-20">
        <div className={frame}>
          <Heading eyebrow="Packages" title="Choose the level of support that fits your stage" />
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map(pkg => (
              <article key={pkg.name} className={panel + ' relative flex flex-col ' + (pkg.featured ? 'ring-2 ring-[#d2253e]' : '')}>
                {pkg.badge && <span className="absolute -top-3 rounded-full bg-[#bf1f35] px-4 py-1 text-xs font-bold">{pkg.badge}</span>}
                <h3 className="mb-3 text-2xl font-bold">{pkg.name}</h3>
                <p className={muted}>{pkg.description}</p>
                <Checklist items={pkg.includes} />
                <div className="mt-auto pt-8">
                  <a className="btn-primary w-full text-center" href="#book">{pkg.cta}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
