import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import {
  COMPANY_INFO,
  SERVICES,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  description?: string;
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    service: 'General Contracting',
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(
    null
  );
  const [preparedPreview, setPreparedPreview] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (!phoneDigits || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid telephone or WhatsApp number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.service.trim()) {
      nextErrors.service = 'Please select the service required.';
    }

    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description =
        'Please provide a brief description of your project (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formattedMessage = [
      'Hello Cove Design & Contracting LTD (CDC),',
      '',
      'New Project Enquiry from Website:',
      `Full Name: ${form.fullName.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Service Required: ${form.service}`,
      `Project Description: ${form.description.trim()}`,
    ].join('\n');

    const url = getWhatsAppUrl(formattedMessage);
    setPreparedWhatsAppUrl(url);
    setPreparedPreview(formattedMessage);
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedWhatsAppUrl) {
      setPreparedWhatsAppUrl(null);
      setPreparedPreview(null);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us | Cove Design & Contracting LTD (CDC) – Nnewi"
        description="Contact Cove Design & Contracting LTD (CDC) at No. 85 Nnobi Road, Nnewi, Anambra State. Call 0810 307 5739, send a WhatsApp enquiry, or email cdcdesignandconstruction@gmail.com."
      />

      {/* Page Header */}
      <section className="bg-[#0B1526] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-medium text-[#D4B26F] mb-3">
            Contact Us · Nnewi, Anambra State
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Discuss your construction, design, or renovation project with CDC.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach our Nnewi office directly by telephone, WhatsApp, or email, or prepare your structured project enquiry below to send straight to our WhatsApp desk.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Business Information & Direct Actions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-md p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#9A6E26] mb-1">
                    Business Information
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0B1526]">
                    {COMPANY_INFO.fullTitle}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Also known as {COMPANY_INFO.altName}
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-5 w-5 text-[#B48334] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-500">Office Address</p>
                      <p className="font-medium text-[#0B1526]">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="h-5 w-5 text-[#B48334] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-500">Telephone</p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="font-mono tabular-nums font-medium text-[#0B1526] hover:text-[#9A6E26] transition-colors"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare
                      className="h-5 w-5 text-[#B48334] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-500">WhatsApp</p>
                      <a
                        href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono tabular-nums font-medium text-[#0B1526] hover:text-[#9A6E26] transition-colors"
                      >
                        {COMPANY_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="h-5 w-5 text-[#B48334] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-500">Email Address</p>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="font-medium text-[#0B1526] break-all hover:text-[#9A6E26] transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick Direct Action Buttons */}
                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Call {COMPANY_INFO.phoneDisplay}
                  </a>

                  <a
                    href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>

                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B1526] bg-white border border-slate-300 hover:border-[#0B1526] rounded-sm transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Send an Email
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Enquiry Form -> WhatsApp Formatter */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8">
                <div className="mb-6 space-y-1.5">
                  <p className="text-xs font-semibold text-[#9A6E26]">
                    Project Enquiry Form
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#0B1526]">
                    Prepare Your WhatsApp Project Enquiry
                  </h2>
                  <p className="text-sm text-slate-600">
                    Complete the form below to validate your project details and generate a structured WhatsApp enquiry directly to CDC ({COMPANY_INFO.whatsappDisplay}).
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#0B1526] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="e.g. Chinedu Okafor"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B48334] ${
                          errors.fullName ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#0B1526] mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="e.g. 0803 000 0000"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B48334] ${
                          errors.phone ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#0B1526] mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="name@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B48334] ${
                          errors.email ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-[#0B1526] mb-1.5"
                      >
                        Service Required <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B48334] ${
                          errors.service ? 'border-red-600' : 'border-slate-300'
                        }`}
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                        <option value="Multiple Services / Full Project">
                          Multiple Services / Full Project
                        </option>
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-[#0B1526] mb-1.5"
                    >
                      Project Description <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      required
                      value={form.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      placeholder="Describe your property location, project type (new build, renovation, POP, solar, electrical, etc.), and key requirements."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B48334] ${
                        errors.description ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1526] hover:bg-[#13223A] rounded-sm transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Prepare WhatsApp Enquiry
                  </button>
                </form>

                {/* Ready-to-Send WhatsApp Dispatch Box */}
                {preparedWhatsAppUrl && preparedPreview && (
                  <div
                    className="mt-6 p-5 bg-slate-50 border border-slate-300 rounded-md space-y-4"
                    role="status"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-sm font-semibold text-[#0B1526]">
                          Your enquiry is formatted and ready to send via WhatsApp
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Click the button below to open WhatsApp with your complete project message pre-filled for {COMPANY_INFO.whatsappDisplay}.
                        </p>
                      </div>
                    </div>

                    <pre className="p-3.5 bg-white border border-slate-200 rounded-sm text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                      {preparedPreview}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={preparedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors"
                      >
                        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Send Enquiry on WhatsApp
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location Section */}
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#9A6E26] mb-1">
                Office Location
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B1526]">
                Visit Us in Nnewi, Anambra State
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {COMPANY_INFO.address}
              </p>
            </div>
            <a
              href={COMPANY_INFO.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1526] bg-white border border-slate-300 hover:border-[#0B1526] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-md overflow-hidden border border-slate-200 bg-white">
            <iframe
              title="Cove Design & Contracting LTD (CDC) Location - No. 85 Nnobi Road, Nnewi, Anambra State"
              src={`https://maps.google.com/maps?q=${COMPANY_INFO.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-[360px] sm:h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
