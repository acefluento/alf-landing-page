import { alfEngine, instructorClasses } from '@/data/site-content'
import { Reveal } from './reveal'
import { Check, Shield, Monitor } from 'lucide-react'

function AlfCard() {
  return (
    <div className="feature-card flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <Shield className="w-5 h-5 text-brand-red" />
        <p className="mono text-foreground/40">SaaS Product</p>
      </div>
      <h3 className="text-xl font-bold mb-3">{alfEngine.title}</h3>
      <p className="text-sm text-foreground/50 mb-5 flex-1">{alfEngine.description}</p>
      <div className="space-y-2 mb-6">
        {alfEngine.features.map((f) => (
          <div key={f} className="flex items-start gap-2 text-sm text-foreground/50">
            <Check className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
            {f}
          </div>
        ))}
      </div>
      <p className="text-sm text-foreground/30 mb-4">
        Starting at <span className="text-foreground font-semibold">{alfEngine.startingPrice}</span>
      </p>
      <a href="/alf-reputation-engine" className="btn-ghost text-sm mt-auto">
        Learn More
      </a>
    </div>
  )
}

function ClassesCard() {
  return (
    <div className="feature-card flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <Monitor className="w-5 h-5 text-brand-red" />
        <p className="mono text-foreground/40">Live Training</p>
      </div>
      <h3 className="text-xl font-bold mb-3">{instructorClasses.title}</h3>
      <p className="text-sm text-foreground/50 mb-5 flex-1">
        {instructorClasses.description}
      </p>
      <div className="space-y-2 mb-6">
        {instructorClasses.features.map((f) => (
          <div key={f} className="flex items-start gap-2 text-sm text-foreground/50">
            <Check className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
            {f}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {instructorClasses.topics.map((t) => (
          <span key={t} className="pill text-xs">{t}</span>
        ))}
      </div>
      <a href="#book" className="btn-ghost text-sm mt-auto">
        Inquire About Classes
      </a>
    </div>
  )
}

export function ProductsSection() {
  return (
    <section id="products" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="mb-14">
            <p className="section-label mono mb-4">
              <span className="dot" /> Products &amp; Tools
            </p>
            <h2 className="display text-3xl sm:text-4xl lg:text-5xl max-w-2xl">
              Systems you can{' '}
              <span className="text-brand-red">buy, deploy, and grow with.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          <Reveal className="fade-left">
            <AlfCard />
          </Reveal>
          <Reveal className="fade-right">
            <ClassesCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
