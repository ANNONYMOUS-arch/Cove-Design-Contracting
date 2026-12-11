import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageSquare } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { ContactCtaBand } from '../components/ContactCtaBand';
import {
  COMPANY_IMAGES,
  COMPANY_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

const PHILOSOPHY_POINTS = [
  {
    code: '01',
    title: 'Approach to Construction and Design',
    body: 'Every building performs best when architectural layout, structural buildability, and finishing trades are planned together. At CDC, design decisions take practical site conditions, material durability, and everyday building function into account from the beginning.',
  },
  {
    code: '02',
    title: 'Commitment to Quality Workmanship',
    body: 'Quality shows in the details clients live with daily—level floors, aligned tile joints, crisp POP ceiling lines, clean electrical routing, and smooth exterior finishes. We supervise every stage carefully rather than rushing work at the expense of durability.',
  },
  {
    code: '03',
    title: 'Professionalism and Customer Satisfaction',
    body: 'Clear expectations and responsive communication build trust. With a 4.9/5 Google Business rating across 32 reviews, CDC remains committed to respectful client engagement, transparent scope discussions, and attentive follow-through.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us | Cove Design & Contracting LTD (CDC) – Nnewi"
        description="Learn about Cove Design & Contracting LTD (CDC), a construction, architectural design, and building contracting company at No. 85 Nnobi Road, Nnewi, Anambra State."
      />

      {/* Page Header */}
      <section className="bg-[#0B1526] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-medium text-[#D4B26F] mb-3">
            About Us · {COMPANY_INFO.fullTitle}
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Engineering reliability and architectural discipline in Nnewi, Anambra State.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {COMPANY_INFO.fullTitle}—also known as {COMPANY_INFO.altName}—is a full-scope construction, architectural design, and contracting company committed to durable workmanship and client satisfaction.
          </p>
        </div>
      </section>

      {/* Company Introduction & Business Overview */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                Company Profile &amp; Business Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                Unified design, construction, finishing, and building systems.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Headquartered at {COMPANY_INFO.address}, Cove Design &amp; Contracting LTD serves homeowners, commercial developers, and property managers across Nnewi and Anambra State.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our capabilities span general contracting, architectural planning, design-and-build delivery, remodelling, interior decorating, POP ceilings, floor fitting, tiling, painting, electrical engineering, solar and generator integration, access control, parking lot lighting, and ongoing facility maintenance.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm">
                  <p className="text-xs text-slate-500 mb-1">Registered Office</p>
                  <p className="text-sm font-semibold text-[#0B1526] flex items-start gap-2">
                    <MapPin
                      className="h-4 w-4 text-[#B48334] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{COMPANY_INFO.address}</span>
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm">
                  <p className="text-xs text-slate-500 mb-1">Google Business Rating</p>
                  <p className="text-sm font-semibold text-[#0B1526] font-mono tabular-nums">
                    {COMPANY_INFO.googleRating} / 5 ({COMPANY_INFO.googleReviewsCount} reviews)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-md overflow-hidden border border-slate-200">
                <SafeImage
                  src={COMPANY_IMAGES.architecturalDesign}
                  alt="Architectural floor plans, scale ruler, and material samples at CDC"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
              Construction &amp; Design Philosophy
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
              How we uphold workmanship and professionalism on every site.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHILOSOPHY_POINTS.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-slate-200 rounded-md p-6 space-y-3"
              >
                <p className="font-mono tabular-nums text-xs font-semibold text-[#9A6E26]">
                  {item.code}.
                </p>
                <h3 className="font-display text-lg font-semibold text-[#0B1526]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Standards Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[300px] rounded-md overflow-hidden border border-slate-200">
                <SafeImage
                  src={COMPANY_IMAGES.buildingExterior}
                  alt="Finished contemporary exterior architecture and compound paving"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                Client-Centered Execution
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                Practical solutions tailored to your building requirements.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether a client needs new architectural planning and ground-up construction, a commercial interior transformation, or specialized electrical, solar, and security installations, CDC coordinates every phase with attention to detail.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#B48334] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Clear scope alignment before site mobilization and execution.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#B48334] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Coordinated trades covering structural works, interior finishes, and power systems.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#B48334] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Direct accessibility via telephone, WhatsApp, email, and our Nnewi office.
                  </span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1526] border border-slate-300 hover:border-[#0B1526] rounded-sm transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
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
