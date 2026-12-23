import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { AlfHero } from '@/components/alf/alf-hero'
import { AlfFeatures } from '@/components/alf/alf-features'
import { AlfHowItWorks } from '@/components/alf/alf-how-it-works'
import { AlfPricing } from '@/components/alf/alf-pricing'
import { AlfCta } from '@/components/alf/alf-cta'
import { SiteFooter } from '@/components/site-footer'

const title = 'Assisted Living Review Management | ALF Reputation Engine'
const description = 'Monitor reviews, draft responses with AI, and request feedback from families. Explore Acefluento’s reputation management plans for assisted living communities.'
const url = 'https://www.acefluento.com/alf-reputation-engine'
const images = [{ url: '/og-image.png', width: 1200, height: 630, alt: title }]

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Acefluento', title, description, url, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function AlfReputationEnginePage() {
  return (
    <>
      <Navbar />
      <main>
        <AlfHero />
        <AlfFeatures />
        <AlfHowItWorks />
        <AlfPricing />
        <AlfCta />
      </main>
      <SiteFooter />
    </>
  )
}
