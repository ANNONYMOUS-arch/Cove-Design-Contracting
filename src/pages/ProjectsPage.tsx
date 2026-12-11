import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageSquare,
  X,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { ProjectVideoPlayer } from '../components/ProjectVideoPlayer';
import { ContactCtaBand } from '../components/ContactCtaBand';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  VIDEO_REELS,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from '../data/companyData';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <>
      <PageMeta
        title="Projects & Portfolio | Cove Design & Contracting LTD (CDC)"
        description="Browse construction photography, interior design finishes, architectural planning, electrical and solar installations, and project video reels from CDC in Nnewi."
      />

      {/* Page Header */}
      <section className="bg-[#0B1526] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-medium text-[#D4B26F] mb-3">
            Projects &amp; Portfolio · Cove Design &amp; Contracting LTD (CDC)
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Construction, interior finishing, and technical installation portfolio.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Explore our visual project gallery across building construction, architectural design, interior finishes, renovation, and electrical/solar installations.
          </p>
        </div>
      </section>

      {/* Interactive Photo Gallery */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0B1526]">
                Project Gallery
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Filter by discipline or select any photograph to view full size.
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-sm"
              role="group"
              aria-label="Filter projects by category"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B1526] text-white'
                        : 'text-slate-700 hover:text-[#0B1526] hover:bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48334]"
                  aria-label={`Open ${item.label} in lightbox`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white bg-[#0B1526]/85 rounded-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      {item.category} · {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#0B1526] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-semibold text-[#0B1526] hover:text-[#9A6E26] transition-colors cursor-pointer"
                    >
                      View Full Photo
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello CDC, I saw a ${item.category} showcase in your portfolio and would like to discuss a similar project.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6E26] hover:text-[#0B1526] transition-colors"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Showcase Gallery */}
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#9A6E26]">
              Motion Showcase
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1526]">
              Construction &amp; Finishing Video Reels
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Review multi-stage construction progress, interior POP and tiling finishes, and technical installations with full playback controls.
            </p>
          </div>

          <ProjectVideoPlayer reels={VIDEO_REELS} />
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#08101D]/92 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.label}
        >
          <div className="relative w-full max-w-5xl bg-[#0B1526] border border-slate-700 rounded-md overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <div className="text-xs sm:text-sm text-slate-300">
                <span className="text-[#D4B26F] font-medium">
                  {activeLightboxItem.category}
                </span>{' '}
                · {activeLightboxItem.label} (
                <span className="font-mono tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                )
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center h-9 w-9 rounded-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#08101D] flex items-center justify-center max-h-[72vh] overflow-hidden">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                loading="eager"
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center rounded-full bg-[#0B1526]/85 text-white border border-slate-600 hover:bg-[#0B1526] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredItems.length
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center rounded-full bg-[#0B1526]/85 text-white border border-slate-600 hover:bg-[#0B1526] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-[#0F1E36] border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-slate-200">{activeLightboxItem.caption}</p>
              <a
                href={getWhatsAppUrl(
                  `Hello CDC, I would like to discuss a ${activeLightboxItem.category} project similar to the one shown in your Project Gallery.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1526] bg-[#D4B26F] hover:bg-[#C59B4F] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Discuss Similar Project
              </a>
            </div>
          </div>
        </div>
      )}

      <ContactCtaBand
        heading="Planning a building, renovation, or installation project?"
        whatsappMessage={WHATSAPP_MESSAGES.construction}
        whatsappLabel="Discuss a Construction Project"
      />
    </>
  );
}
