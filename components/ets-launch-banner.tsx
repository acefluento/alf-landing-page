import { etsGuide } from '@/data/site-content'
import { Smartphone, Laptop, ShieldCheck, Sparkles } from 'lucide-react'
import { PreorderForm } from './preorder-form'

export function EtsLaunchBanner() {
  return (
    <section
      id="ets-launch"
      className="relative overflow-hidden border-y border-border"
      style={{
        background:
          'linear-gradient(135deg, #0A1628 0%, #0F1F38 45%, #1A1A2E 100%)',
      }}
    >
      {/* Crimson glow — left side */}
      <div
        className="absolute -left-32 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(175, 34, 46, 0.35) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Teal accent glow — right side */}
      <div
        className="absolute -right-24 -bottom-24 w-[360px] h-[360px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(14, 165, 233, 0.18) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="mono text-[#ff958e] mb-5">Digital guide</p>
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl text-white mb-5">
            {etsGuide.title}
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-5">
            Learn how to set up your devices, organize online accounts, and stay safe on the internet.
            Follow plain-language guidance at your own pace or share it with someone you help.
          </p>
          <p className="text-white/70 mb-6">
            Interested in a copy for yourself, your church, or a community group?
            Request details by email.
          </p>
          <PreorderForm variant="banner" />
        </div>
        <div className="mx-auto w-full max-w-md rounded-3xl border border-white/15 bg-[#101a30] p-6 sm:p-9 shadow-xl">
          <h3 className="text-xl font-bold mb-5">Inside the guide</h3>
          <ul className="divide-y divide-white/10">
            {[
              { Icon: Smartphone, topic: 'Phones', detail: 'Device setup and everyday settings' },
              { Icon: Laptop, topic: 'Computers and the internet', detail: 'Browsing and managing accounts' },
              { Icon: ShieldCheck, topic: 'Online safety', detail: 'Keeping your accounts safe' },
              { Icon: Sparkles, topic: 'Getting started with AI', detail: 'Using AI for everyday tasks' },
            ].map(({ Icon, topic, detail }) => (
              <li key={topic} className="flex items-center gap-4 py-4">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-[#ff847d]" />
                <div>
                  <p className="font-semibold">{topic}</p>
                  <p className="mt-1 text-sm text-white/65">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
