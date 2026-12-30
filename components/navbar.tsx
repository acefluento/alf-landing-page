'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'
import { AcefluentoLogo } from './ace-logo'

const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Process', href: '/#process' },
  { label: 'Packages', href: '/#pricing' },
  { label: 'Products', href: '/#products' },
  { label: 'ETS Guide', href: '/#ets-launch' },
  { label: 'FAQs', href: '/#faqs' },
]

export function Navbar() {
  const booking = usePathname()?.startsWith('/alf-reputation-engine') ? '#demo' : '/#book'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-xl border-b border-border py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <AcefluentoLogo />
        </a>

        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] xl:text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a href={booking} className="btn-primary text-sm px-6 py-2.5">
            Book Strategy Call
          </a>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button className="lg:hidden p-2 text-muted-foreground hover:text-foreground" aria-label="Open menu">
              <Menu className="w-6 h-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="overflow-y-auto bg-background border-border w-[280px] sm:w-[320px] px-8 pt-10">
            <SheetTitle className="flex items-center gap-3 mb-10">
              <AcefluentoLogo />
            </SheetTitle>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground font-medium text-lg py-3 border-b border-border transition-colors">
                    {link.label}
                  </a>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <a href={booking} className="btn-primary text-sm mt-8">
                  Book Strategy Call
                </a>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
