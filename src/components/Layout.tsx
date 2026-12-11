import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, Mail, MapPin, MessageSquare, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  COMPANY_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Process', to: '/process' },
  { label: 'Why CDC', to: '/why-choose-us' },
] as const;

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Projects & Portfolio', to: '/projects' },
  { label: 'Our Process', to: '/process' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Contact Us', to: '/contact' },
] as const;

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48334] rounded-sm"
            aria-label="Cove Design & Contracting LTD Home"
          >
            <BrandLogo variant="light" size="md" />
          </Link>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0B1526] border-[#B48334]'
                      : 'text-slate-600 border-transparent hover:text-[#0B1526] hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48334]"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-sm text-[#0B1526] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <nav
              aria-label="Mobile navigation"
              className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
            >
              {FOOTER_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-3 text-base font-medium rounded-sm transition-colors ${
                      isActive
                        ? 'bg-[#0B1526] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col sm:flex-row gap-2">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#B48334] hover:bg-[#9A6E26] rounded-sm transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B1526] border border-slate-300 hover:bg-slate-50 rounded-sm transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Corporate Footer */}
      <footer className="bg-[#0B1526] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <BrandLogo variant="dark" size="md" />
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">
                {COMPANY_INFO.fullTitle}, also known as {COMPANY_INFO.altName}, provides construction, architectural design, interior finishing, and building services across Nnewi and Anambra State.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-slate-600 hover:border-slate-400 rounded-sm transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-sm font-semibold text-white mb-4">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-300 hover:text-[#D4B26F] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display text-sm font-semibold text-white mb-4">
                Office &amp; Direct Contact
              </h2>
              <div className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin
                  className="h-4 w-4 text-[#D4B26F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Phone
                  className="h-4 w-4 text-[#D4B26F] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono tabular-nums hover:text-[#D4B26F] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <MessageSquare
                  className="h-4 w-4 text-[#D4B26F] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums hover:text-[#D4B26F] transition-colors"
                >
                  WhatsApp: {COMPANY_INFO.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Mail
                  className="h-4 w-4 text-[#D4B26F] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="break-all hover:text-[#D4B26F] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY_INFO.fullTitle}. All rights reserved.
            </p>
            <p className="font-mono">{COMPANY_INFO.websiteDisplay}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
