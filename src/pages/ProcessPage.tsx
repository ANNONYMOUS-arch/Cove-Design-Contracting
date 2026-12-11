import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageSquare } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { ContactCtaBand } from '../components/ContactCtaBand';
import {
  COMPANY_IMAGES,
  PROCESS_STAGES,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

export function ProcessPage() {
  return (
    <>
      <PageMeta
        title="Our Process | Cove Design & Contracting LTD (CDC)"
        description="Discover how Cove Design & Contracting LTD (CDC) guides building and design projects from initial consultation and planning through execution, quality review, and handover."
      />

      {/* Page Header */}
      <section className="bg-[#0B1526] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-medium text-[#D4B26F] mb-3">
            Our Process · Structured Delivery
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            A clear, disciplined six-stage workflow from consultation to handover.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Every successful construction, renovation, or installation project depends on clear planning before site work begins and thorough checks before completion.
          </p>
        </div>
      </section>

      {/* Six-Stage Process Grid */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="bg-slate-50 border border-slate-200 rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
                    <span className="font-mono tabular-nums text-2xl font-bold text-[#9A6E26]">
                      {stage.step}
                    </span>
                    <span className="text-xs text-slate-500">
                      Stage {Number(stage.step)} of {PROCESS_STAGES.length}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-[#0B1526] mb-3">
                    {stage.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {stage.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-200">
                  {stage.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                    >
                      <Check
                        className="h-3.5 w-3.5 text-[#B48334] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Context & Consultation Callout */}
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-md overflow-hidden border border-slate-200">
                <SafeImage
                  src={COMPANY_IMAGES.siteInspection}
                  alt="Site supervision and quality review during active construction"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
                Start at Stage 01
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526] [text-wrap:balance]">
                Begin with a clear project discussion tailored to your site and goals.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you already have architectural drawings ready for execution or need CDC to guide your design and construction from scratch, our team in Nnewi will review your requirements carefully and outline practical next steps.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Request a Consultation
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1526] border border-slate-300 hover:border-[#0B1526] rounded-sm transition-colors whitespace-nowrap"
                >
                  Submit Project Enquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand />
    </>
  );
}
