import { MessageSquare } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ServiceIcon } from '../components/ServiceIcon';
import { ContactCtaBand } from '../components/ContactCtaBand';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Our Services | Cove Design & Contracting LTD (CDC) – Nnewi"
        description="Explore CDC services in Nnewi and Anambra State: general contracting, architectural design, design & build, POP ceilings, tiling, electrical, solar, generator & maintenance."
      />

      {/* Page Header */}
      <section className="bg-[#0B1526] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-medium text-[#D4B26F] mb-3">
            Our Services · Cove Design &amp; Contracting LTD (CDC)
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Comprehensive construction, architectural, and technical installation services.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            CDC provides structured contracting, design-and-build delivery, interior finishing, electrical and power engineering, and ongoing maintenance across Nnewi and Anambra State.
          </p>

          {/* Category Jump Links */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SERVICE_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-sm transition-colors whitespace-nowrap"
              >
                <span className="font-mono text-[#D4B26F]">{category.code}.</span>
                {category.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categorized Services */}
      <div className="divide-y divide-slate-200">
        {SERVICE_CATEGORIES.map((category, catIndex) => {
          const categoryServices = SERVICES.filter(
            (service) => service.categoryId === category.id
          );
          const isAltBg = catIndex % 2 === 1;

          return (
            <section
              key={category.id}
              id={category.id}
              className={isAltBg ? 'bg-slate-50' : 'bg-white'}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
                  <div className="lg:col-span-8 space-y-2">
                    <p className="font-mono text-xs font-semibold text-[#9A6E26]">
                      Category {category.code}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526]">
                      {category.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                      {category.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-4 lg:text-right">
                    <span className="font-mono tabular-nums text-xs text-slate-500">
                      {categoryServices.length} Services Available
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryServices.map((service) => (
                    <article
                      key={service.id}
                      className="bg-white border border-slate-200 rounded-md p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
                    >
                      <div>
                        <div className="inline-flex items-center justify-center h-11 w-11 rounded-sm bg-[#0B1526] text-[#D4B26F] mb-5">
                          <ServiceIcon icon={service.icon} className="h-5 w-5" />
                        </div>

                        <h3 className="font-display text-lg font-semibold text-[#0B1526] mb-2">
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
                          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-semibold text-[#0B1526] bg-slate-100 hover:bg-[#0B1526] hover:text-white rounded-sm transition-colors"
                        >
                          <MessageSquare
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          Enquire About {service.name}
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ContactCtaBand
        heading="Need multiple services coordinated for one property?"
        description="Whether you require an architectural blueprint, full construction contracting, or interior and electrical installations, reach out to discuss your scope."
        whatsappMessage={WHATSAPP_MESSAGES.construction}
        whatsappLabel="Discuss a Construction Project"
      />
    </>
  );
}
