import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { EtsLaunchBanner } from '@/components/ets-launch-banner'
import { TrustStrip, Services, Work, ProcessAndPackages } from '@/components/home-sections'
import { ProblemStrip } from '@/components/problem-strip'
import { ProductsSection } from '@/components/products-section'
import { FaqSection } from '@/components/faq-section'
import { CtaSection } from '@/components/cta-section'
import { CalendlySection } from '@/components/calendly-section'
import { SiteFooter } from '@/components/site-footer'

const title = 'Cleveland Web Design & Lead Generation | Acefluento'
const description = 'Acefluento builds websites and automates lead follow-up for assisted living communities, churches, and local businesses. Book a free strategy call.'
const url = 'https://www.acefluento.com/'
const images = [{ url: '/og-image.png', width: 1200, height: 630, alt: title }]

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Acefluento', title, description, url, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustStrip />
        <ProblemStrip />
        <Services />
        <Work />
        <ProcessAndPackages />
        <EtsLaunchBanner />
        <ProductsSection />
        <FaqSection />
        <CtaSection />
        <CalendlySection />
      </main>
      <SiteFooter />
    </>
  )
}
