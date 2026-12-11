import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Layers,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { ContactCtaBand } from '../components/ContactCtaBand';
import {
  COMPANY_IMAGES,
  COMPANY_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

const REASONS = [
  {
    code: '01',
    title: 'Professional Approach',
    description:
      'Every project is handled with structured planning, organized site conduct, and clear accountability from the initial conversation through handover.',
    icon: ShieldCheck,
  },
  {
    code: '02',
    title: 'Construction and Design Capabilities',
    description:
      'Clients benefit from both architectural planning and contracting execution, ensuring drawings translate smoothly into practical site construction.',
    icon: Compass,
  },
  {
    code: '03',
    title: 'Multiple Service Offerings',
    description:
      'From structural building and remodelling to POP ceilings, tiling, painting, electrical wiring, solar, generator systems, and access control—all coordinated under one roof.',
    icon: Layers,
  },
  {
    code: '04',
    title: 'Attention to Project Requirements',
    description:
      'We take time to understand the specific functional, spatial, and technical requirements of each property before execution begins.',
    icon: Wrench,
  },
  {
    code: '05',
    title: 'Commitment to Workmanship',
    description:
      'We prioritize clean lines, accurate alignment, sound installations, and durable finishing standards across every trade on site.',
    icon: ShieldCheck,
  },
  {
    code: '06',
    title: 'Customer Communication',
    description:
      'Clients can reach our team directly by phone, WhatsApp, email, or at our No. 85 Nnobi Road office in Nnewi for timely updates and clear answers.',
    icon: Phone,
  },
  {
    code: '07',
    title: 'Project-Focused Solutions',
    description:
      'Whether tackling a full commercial build, residential interior upgrade, or targeted repair, we tailor our work to what the project actually requires.',
    icon: Compass,
  },
];

export function WhyChooseUsPage() {
  return (
    <>
      <PageMeta
        title="Why Choose Us | Cove Design & Contracting LTD (CDC) – Nnewi"
        description="Discover why clients across Nnewi and Anambra State trust Cove Design & Contracting LTD (CDC) for construction, architecture, interior design, and technical installations."
      />

      {/* Page Header */}
      <section className="bg-[#0B1526] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-medium text-[#D4B26F] mb-3">
            Why Choose CDC · {COMPANY_INFO.fullTitle}
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Dependable workmanship, integrated trades, and clear client communication.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Choosing a construction partner requires confidence in both technical capability and everyday reliability. Here is how Cove Design &amp; Contracting LTD delivers for clients across Nnewi and Anambra State.
          </p>
        </div>
      </section>

      {/* Visual Split Highlight + Verified Google Rating */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-md overflow-hidden border border-slate-200">
                <SafeImage
                  src={COMPANY_IMAGES.interiorPop}
                  alt="Completed interior living space with recessed POP ceiling and porcelain floor tiles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                  Proven Client Satisfaction
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                  Built around practical execution and lasting finish quality.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Clients return to CDC because we combine architectural thinking, skilled trade execution, and responsive communication across structural works, interior finishing, and power systems.
                </p>
              </div>

              <div className="p-6 bg-slate-50 border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    Verified Google Business Rating
                  </p>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono tabular-nums text-3xl font-bold text-[#0B1526]">
                      {COMPANY_INFO.googleRating} / 5
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label="4.9 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#B48334] text-[#B48334]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 font-mono tabular-nums mt-1">
                    Based on {COMPANY_INFO.googleReviewsCount} client reviews on Google
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  View Portfolio
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seven Core Reasons */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
              What Sets CDC Apart
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526]">
              Seven pillars of our service delivery.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <article
                  key={reason.code}
                  className="bg-white border border-slate-200 rounded-md p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center justify-center h-10 w-10 rounded-sm bg-[#0B1526] text-[#D4B26F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono tabular-nums text-xs text-slate-400">
                      {reason.code}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1526]">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {reason.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Installations & Site Focus */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                Technical Depth
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                From structural work to solar power and access control systems.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Many construction delays happen when electrical, solar, generator, POP ceiling, and tiling contractors work independently without shared supervision. CDC integrates these disciplines into one cohesive workflow so finishes and building systems align cleanly.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Speak With Our Team
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1526] border border-slate-300 hover:border-[#0B1526] rounded-sm transition-colors"
                >
                  Review All Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-md overflow-hidden border border-slate-200">
                <SafeImage
                  src={COMPANY_IMAGES.electricalSolar}
                  alt="Commercial rooftop solar array and electrical conduit installation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
}
