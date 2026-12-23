'use client'

import { CALENDLY_URL } from '@/data/site-content'
import Script from 'next/script'
import { Reveal } from './reveal'

export function CalendlySection() {
  return (
    <section id="book" className="band py-20 md:py-28">
      <div id="contact" className="scroll-mt-28 max-w-4xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-10">
            <p className="section-label mono justify-center mb-4">
              <span className="dot" /> Book A Call
            </p>
            <h2 className="display text-3xl sm:text-4xl mb-4">
              Pick a time that{' '}
              <span className="text-brand-red">works for you.</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              30 minutes. No obligation. We&apos;ll review your current setup and map out
              a clear plan of action.
            </p>
          </div>
        </Reveal>

        <p className="text-center mb-5">
          <a href={CALENDLY_URL} className="underline underline-offset-4">Open Calendly directly</a>
        </p>
        <Reveal>
          <div className="rounded-2xl overflow-hidden border border-border">
            <div
              className="calendly-inline-widget"
              data-url={`${CALENDLY_URL}?hide_event_type_details=1&hide_gdpr_banner=1`}
              style={{ width: '100%', height: '700px' }}
            />
          </div>
        </Reveal>

        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </div>
    </section>
  )
}
