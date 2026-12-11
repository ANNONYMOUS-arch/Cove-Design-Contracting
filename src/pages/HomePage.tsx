import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { ContactCtaBand } from '../components/ContactCtaBand';
import {
  COMPANY_IMAGES,
  COMPANY_INFO,
  PORTFOLIO_ITEMS,
  SERVICES,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

const FEATURED_SERVICES = [
  SERVICES[0], // General Contracting
  SERVICES[1], // Architectural Services
  SERVICES[2], // Design and Build
  SERVICES[7], // POP Ceiling Installation
  SERVICES[10], // Solar Systems
  SERVICES[14], // Repairs and Maintenance
];

const HOME_PILLARS = [
  {
    number: '01',
    title: 'Integrated Design & Contracting',
    detail:
      'From architectural floor plans to structural construction and interior finishing under one coordinated team.',
  },
  {
    number: '02',
    title: 'Multi-Trade Technical Capability',
    detail:
      'Covering masonry, tiling, POP ceilings, painting, electrical wiring, solar power, generators, and access control.',
  },
  {
    number: '03',
    title: 'Direct Accountability in Nnewi',
    detail:
      'Accessible local office at No. 85 Nnobi Road with clear client communication throughout every stage.',
  },
  {
    number: '04',
    title: 'Attention to Finishing Detail',
    detail:
      'Disciplined site supervision focused on structural neatness, material accuracy, and dependable workmanship.',
  },
];

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Cove Design & Contracting LTD (CDC) | Construction Company in Nnewi"
        description="Cove Design & Contracting LTD (CDC) provides general contracting, architectural design, interior finishing, and building services in Nnewi, Anambra State, Nigeria."
      />

      {/* Hero Section */}
      <section className="relative bg-[#0B1526] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={COMPANY_IMAGES.heroConstruction}
            alt="Modern multi-storey building construction by Cove Design & Contracting LTD (CDC)"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#08101D]/95 via-[#0B1526]/82 to-[#0B1526]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4B26F]">
              {COMPANY_INFO.fullTitle} · {COMPANY_INFO.altName} · Nnewi, Anambra State
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Building Excellence. Designing the Future.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Cove Design &amp; Contracting LTD delivers dependable building construction, architectural design, interior finishing, electrical and solar installations, and property maintenance across Nnewi and Anambra State.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors whitespace-nowrap"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.construction)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-sm transition-colors whitespace-nowrap backdrop-blur-xs"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                Discuss Your Project
              </a>
            </div>
          </div>

          {/* Verified Company Snapshot Strip */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
            <div className="flex items-start gap-3">
              <MapPin
                className="h-5 w-5 text-[#D4B26F] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-300">Office Location</p>
                <p className="text-sm font-medium text-white">
                  No. 85 Nnobi Road, Nnewi, Anambra State
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Star
                className="h-5 w-5 text-[#D4B26F] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-300">Google Business Rating</p>
                <p className="text-sm font-medium text-white font-mono tabular-nums">
                  {COMPANY_INFO.googleRating} / 5 from {COMPANY_INFO.googleReviewsCount} reviews
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                className="h-5 w-5 text-[#D4B26F] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-300">Direct Telephone &amp; WhatsApp</p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-sm font-medium text-white font-mono tabular-nums hover:text-[#D4B26F] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                  About Cove Design &amp; Contracting LTD
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                  Practical engineering, architectural precision, and accountable project delivery.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Operating from Nnewi, Anambra State, Cove Design &amp; Contracting LTD (CDC) bridges architectural design and physical construction. Whether managing a ground-up build, remodelling an existing structure, or installing critical electrical and solar systems, our focus remains consistent: neat execution, structured planning, and lasting quality.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  Clients rely on CDC for a single accountable partner capable of handling planning, structural contracting, interior finishing, and post-handover maintenance.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors whitespace-nowrap"
                >
                  Company Profile
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1526] border border-slate-300 hover:border-[#0B1526] rounded-sm transition-colors whitespace-nowrap"
                >
                  View Our Process
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={COMPANY_IMAGES.siteInspection}
                  alt="CDC site engineers inspecting structural concrete and masonry finishes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                Core Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                Construction, architectural design, and specialist installations.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1526] hover:text-[#9A6E26] transition-colors whitespace-nowrap shrink-0"
            >
              View All 17 Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((service, index) => (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-md p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="inline-flex items-center justify-center h-10 w-10 rounded-sm bg-[#0B1526] text-[#D4B26F]">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono tabular-nums text-xs text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mb-1.5">
                    {service.categoryLabel}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#0B1526] mb-2.5">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6E26] hover:text-[#0B1526] transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Construction Projects & Photography Showcase */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                Selected Work &amp; Project Photography
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                Construction, interior finishing, and technical installation showcase.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              Open Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Primary Marquee Project Card */}
            <Link
              to="/projects"
              className="md:col-span-7 group block border border-slate-200 rounded-md overflow-hidden bg-slate-50"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <SafeImage
                  src={PORTFOLIO_ITEMS[1].image}
                  alt={PORTFOLIO_ITEMS[1].alt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-slate-500 mb-1">
                  {PORTFOLIO_ITEMS[1].category} · {PORTFOLIO_ITEMS[1].label}
                </p>
                <p className="font-display text-lg font-semibold text-[#0B1526]">
                  {PORTFOLIO_ITEMS[1].caption}
                </p>
              </div>
            </Link>

            {/* Secondary Stacked Project Card */}
            <Link
              to="/projects"
              className="md:col-span-5 group block border border-slate-200 rounded-md overflow-hidden bg-slate-50"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                <SafeImage
                  src={PORTFOLIO_ITEMS[2].image}
                  alt={PORTFOLIO_ITEMS[2].alt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-slate-500 mb-1">
                  {PORTFOLIO_ITEMS[2].category} · {PORTFOLIO_ITEMS[2].label}
                </p>
                <p className="font-display text-lg font-semibold text-[#0B1526]">
                  {PORTFOLIO_ITEMS[2].caption}
                </p>
              </div>
            </Link>

            {/* Supporting 3-up Gallery Row */}
            {PORTFOLIO_ITEMS.slice(3, 6).map((item) => (
              <Link
                key={item.id}
                to="/projects"
                className="md:col-span-4 group block border border-slate-200 rounded-md overflow-hidden bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-500 mb-1">
                    {item.category} · {item.label}
                  </p>
                  <p className="font-display text-base font-semibold text-[#0B1526]">
                    {item.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose CDC + Customer Confidence (Google Rating 4.9 / 5 from 32 reviews) */}
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                  Why Choose CDC
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                  Built on clear communication, technical discipline, and lasting workmanship.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {HOME_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="bg-white border border-slate-200 rounded-md p-5 space-y-2"
                  >
                    <p className="font-mono tabular-nums text-xs font-medium text-[#9A6E26]">
                      {pillar.number}.
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#0B1526]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/why-choose-us"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1526] hover:text-[#9A6E26] transition-colors"
                >
                  Read Why Clients Choose CDC
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Verified Customer Confidence Panel */}
            <div className="lg:col-span-5 bg-[#0B1526] text-white rounded-md p-8 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <p className="text-xs text-[#D4B26F] font-medium mb-1">
                    Verified Google Business Profile
                  </p>
                  <p className="font-display text-lg font-semibold text-white">
                    Client Confidence
                  </p>
                </div>
                <ShieldCheck
                  className="h-7 w-7 text-[#D4B26F] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-mono tabular-nums text-5xl font-bold text-white">
                  {COMPANY_INFO.googleRating}
                </span>
                <div>
                  <div
                    className="flex items-center gap-1 text-[#D4B26F] mb-1"
                    aria-label="Rated 4.9 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#D4B26F] text-[#D4B26F]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 font-mono tabular-nums">
                    Out of 5 · Based on {COMPANY_INFO.googleReviewsCount} Google reviews
                  </p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#D4B26F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Direct engagement from initial architectural concept to finished handover.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Compass
                    className="h-4 w-4 text-[#D4B26F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Verified physical office at {COMPANY_INFO.address}.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Building2
                    className="h-4 w-4 text-[#D4B26F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Comprehensive residential, commercial, and renovation expertise across Anambra State.
                  </span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Discuss Your Project
                </a>
                <a
                  href={COMPANY_INFO.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white border border-slate-600 hover:border-slate-400 rounded-sm transition-colors whitespace-nowrap"
                >
                  View Office on Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
}
