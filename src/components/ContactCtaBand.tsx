import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

interface ContactCtaBandProps {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
  whatsappLabel?: string;
}

export function ContactCtaBand({
  heading = 'Ready to discuss your upcoming building or renovation project?',
  description = 'Speak directly with Cove Design & Contracting LTD (CDC) at No. 85 Nnobi Road, Nnewi, Anambra State, or reach our team immediately on WhatsApp and telephone.',
  whatsappMessage = WHATSAPP_MESSAGES.consultation,
  whatsappLabel = 'Request a Consultation',
}: ContactCtaBandProps) {
  return (
    <section className="bg-[#0B1526] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-[#D4B26F]">
              {COMPANY_INFO.fullTitle} · Nnewi, Anambra State
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:justify-end gap-3">
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              {whatsappLabel}
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-slate-600 hover:border-slate-400 rounded-sm transition-colors whitespace-nowrap"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              Call {COMPANY_INFO.phoneDisplay}
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 hover:text-white border border-transparent hover:border-slate-700 rounded-sm transition-colors whitespace-nowrap"
            >
              Contact Form
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
