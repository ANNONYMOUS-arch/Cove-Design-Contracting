export const COMPANY_INFO = {
  legalName: 'Cove Design & Contracting LTD',
  shortName: 'CDC',
  fullTitle: 'Cove Design & Contracting LTD (CDC)',
  altName: 'CDC Construction Company LTD',
  address: 'No. 85 Nnobi Road, Nnewi, Anambra State, Nigeria',
  phoneDisplay: '0810 307 5739',
  phoneHref: 'tel:+2348103075739',
  whatsappDisplay: '+2348103075739',
  whatsappBaseUrl: 'https://wa.me/2348103075739',
  email: 'cdcdesignandconstruction@gmail.com',
  emailHref: 'mailto:cdcdesignandconstruction@gmail.com',
  websiteDisplay: 'www.cdcdesignconstruction.com',
  googleRating: '4.9',
  googleReviewsCount: 32,
  mapsEmbedQuery: 'No.+85+Nnobi+Road,+Nnewi,+Anambra+State,+Nigeria',
  mapsShareUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+85+Nnobi+Road,+Nnewi,+Anambra+State,+Nigeria',
} as const;

export function getWhatsAppUrl(message: string): string {
  return `${COMPANY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Hello Cove Design & Contracting LTD (CDC), I would like to make a general enquiry regarding your construction and design services.',
  consultation:
    'Hello CDC, I would like to request a consultation to discuss an upcoming building or design project.',
  construction:
    'Hello CDC, I would like to discuss a construction project in Anambra State.',
  architectural:
    'Hello CDC, I would like to enquire about your architectural design and planning services.',
  renovation:
    'Hello CDC, I would like to request a quote for a renovation or remodelling project.',
  electricalSolar:
    'Hello CDC, I would like to enquire about electrical, solar, or power system installation services.',
} as const;

export const COMPANY_IMAGES = {
  heroConstruction: '/src/assets/images/cdc_hero_construction_1796985009108.jpg',
  buildingExterior: '/src/assets/images/cdc_building_exterior_1796985009153.jpg',
  interiorPop: '/src/assets/images/cdc_interior_pop_1796985009385.jpg',
  architecturalDesign: '/src/assets/images/cdc_architectural_design_1796985009813.jpg',
  electricalSolar: '/src/assets/images/cdc_electrical_solar_1796985010794.jpg',
  siteInspection: '/src/assets/images/cdc_site_inspection_1796985010629.jpg',
} as const;

export type ServiceIconKey =
  | 'hard-hat'
  | 'compass'
  | 'layers'
  | 'hammer'
  | 'sofa'
  | 'grid'
  | 'square-stack'
  | 'panel-top'
  | 'paintbrush'
  | 'zap'
  | 'sun'
  | 'battery-charging'
  | 'shield-check'
  | 'lightbulb'
  | 'wrench'
  | 'tv'
  | 'building';

export interface ServiceItem {
  id: string;
  name: string;
  categoryId: 'construction-design' | 'building-installation' | 'maintenance-other';
  categoryLabel: string;
  description: string;
  icon: ServiceIconKey;
  whatsappMessage: string;
}

export interface ServiceCategory {
  id: 'construction-design' | 'building-installation' | 'maintenance-other';
  code: string;
  title: string;
  summary: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'construction-design',
    code: '01',
    title: 'Construction and Design',
    summary:
      'Comprehensive contracting, architectural planning, integrated design-and-build delivery, structural remodelling, and interior finishing.',
  },
  {
    id: 'building-installation',
    code: '02',
    title: 'Building and Installation',
    summary:
      'Precision interior and exterior trades covering flooring, tiling, POP ceilings, painting, electrical, solar, backup power, and site security systems.',
  },
  {
    id: 'maintenance-other',
    code: '03',
    title: 'Maintenance and Other Services',
    summary:
      'Responsive facility upkeep, technical mounting installations, and targeted property upgrades for residential and commercial spaces.',
  },
];

export const SERVICES: ServiceItem[] = [
  // A. Construction and Design
  {
    id: 'general-contracting',
    name: 'General Contracting',
    categoryId: 'construction-design',
    categoryLabel: 'Construction and Design',
    description:
      'End-to-end execution of residential and commercial building works with coordinated site supervision, material management, and structured trade scheduling.',
    icon: 'hard-hat',
    whatsappMessage:
      'Hello CDC, I would like to enquire about General Contracting services for a building project.',
  },
  {
    id: 'architectural-services',
    name: 'Architectural Services',
    categoryId: 'construction-design',
    categoryLabel: 'Construction and Design',
    description:
      'Functional floor plans, elevations, spatial layouts, and technical architectural drawings tailored to site requirements and practical buildability.',
    icon: 'compass',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Architectural Services and building design.',
  },
  {
    id: 'design-and-build',
    name: 'Design and Build',
    categoryId: 'construction-design',
    categoryLabel: 'Construction and Design',
    description:
      'Unified architectural design and physical construction managed by one accountable team from initial concept through final handover.',
    icon: 'layers',
    whatsappMessage:
      'Hello CDC, I would like to discuss a Design and Build project with your team.',
  },
  {
    id: 'remodelling',
    name: 'Remodelling',
    categoryId: 'construction-design',
    categoryLabel: 'Construction and Design',
    description:
      'Structural reconfiguration, space modernization, and full interior or facade upgrades for existing residential and business properties.',
    icon: 'hammer',
    whatsappMessage:
      'Hello CDC, I would like to request a quote for property Remodelling.',
  },
  {
    id: 'interior-decorating',
    name: 'Interior Decorating',
    categoryId: 'construction-design',
    categoryLabel: 'Construction and Design',
    description:
      'Cohesive interior styling, surface material coordination, lighting placement, and finishing details that elevate everyday usability.',
    icon: 'sofa',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Interior Decorating services.',
  },

  // B. Building and Installation
  {
    id: 'floor-fitting',
    name: 'Floor Fitting',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Levelled subfloor preparation and neat installation of hard-wearing flooring systems suited to residential living spaces and high-traffic commercial areas.',
    icon: 'grid',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Floor Fitting services.',
  },
  {
    id: 'tile-work-replacement',
    name: 'Tile Work and Replacement',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Accurate wall and floor tiling, clean grouting, waterproofing preparation, and replacement of damaged or outdated ceramic and porcelain tiles.',
    icon: 'square-stack',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Tile Work and Replacement.',
  },
  {
    id: 'pop-ceiling-installation',
    name: 'POP Ceiling Installation',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Custom-moulded Plaster of Paris (POP) ceilings, recessed lighting coves, and crisp architectural cornices crafted with smooth surface finishing.',
    icon: 'panel-top',
    whatsappMessage:
      'Hello CDC, I would like to enquire about POP Ceiling Installation.',
  },
  {
    id: 'painting',
    name: 'Painting',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Thorough surface preparation, wall screeding, priming, and weather-resistant interior and exterior paint application with clean edges.',
    icon: 'paintbrush',
    whatsappMessage:
      'Hello CDC, I would like to request a Painting quote for my property.',
  },
  {
    id: 'electrical-services',
    name: 'Electrical Services',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Safe conduit wiring, distribution board setup, circuit protection, and interior/exterior electrical installations built around dependable load management.',
    icon: 'zap',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Electrical Services.',
  },
  {
    id: 'solar-systems',
    name: 'Solar Systems',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Clean mounting of solar photovoltaic panels, inverter integration, and battery storage wiring for dependable backup and off-grid power.',
    icon: 'sun',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Solar Systems installation.',
  },
  {
    id: 'generator-systems',
    name: 'Generator Systems',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Site positioning, changeover panel integration, and safe cabling for standby commercial and residential generator installations.',
    icon: 'battery-charging',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Generator Systems installation.',
  },
  {
    id: 'access-control-systems',
    name: 'Access Control Systems',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Structured installation of electronic entry control hardware, gate access points, and perimeter entry systems for controlled premises security.',
    icon: 'shield-check',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Access Control Systems.',
  },
  {
    id: 'parking-lot-lighting',
    name: 'Parking Lot and Lighting',
    categoryId: 'building-installation',
    categoryLabel: 'Building and Installation',
    description:
      'Compound surfacing, parking bay preparation, and outdoor perimeter or bollard lighting layouts for safe visibility after dusk.',
    icon: 'lightbulb',
    whatsappMessage:
      'Hello CDC, I would like to enquire about Parking Lot and Lighting works.',
  },

  // C. Maintenance and Other Services
  {
    id: 'repairs-maintenance',
    name: 'Repairs and Maintenance',
    categoryId: 'maintenance-other',
    categoryLabel: 'Maintenance and Other Services',
    description:
      'Scheduled and reactive building repairs covering masonry, plastering, fittings, electrical troubleshooting, and general property upkeep.',
    icon: 'wrench',
    whatsappMessage:
      'Hello CDC, I would like to request Repairs and Maintenance support.',
  },
  {
    id: 'tv-mounting',
    name: 'TV Mounting',
    categoryId: 'maintenance-other',
    categoryLabel: 'Maintenance and Other Services',
    description:
      'Secure wall-bracket mounting on masonry or framed walls with tidy cable concealment and level alignment.',
    icon: 'tv',
    whatsappMessage:
      'Hello CDC, I would like to book professional TV Mounting.',
  },
  {
    id: 'building-improvements',
    name: 'Building Improvements',
    categoryId: 'maintenance-other',
    categoryLabel: 'Maintenance and Other Services',
    description:
      'Practical upgrades to existing structures—from external finishing and drainage refinements to interior space enhancements.',
    icon: 'building',
    whatsappMessage:
      'Hello CDC, I would like to discuss Building Improvements for an existing property.',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Building Construction'
  | 'Interior Design'
  | 'Architectural Design'
  | 'Renovation'
  | 'Electrical and Installation'
  | 'Other Projects';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Building Construction',
  'Interior Design',
  'Architectural Design',
  'Renovation',
  'Electrical and Installation',
  'Other Projects',
];

export interface PortfolioItem {
  id: string;
  label: string;
  category: Exclude<PortfolioCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'project-01',
    label: 'Construction Project',
    category: 'Building Construction',
    caption: 'Multi-storey concrete structural frame and facade glazing progress.',
    image: COMPANY_IMAGES.heroConstruction,
    alt: 'Multi-storey concrete and glass building under construction by CDC',
  },
  {
    id: 'project-02',
    label: 'Project Gallery',
    category: 'Building Construction',
    caption: 'Completed contemporary exterior facade with bronze louvers and interlocked driveway.',
    image: COMPANY_IMAGES.buildingExterior,
    alt: 'Completed modern exterior facade and paved compound lighting',
  },
  {
    id: 'project-03',
    label: 'Interior Finish Showcase',
    category: 'Interior Design',
    caption: 'Recessed POP gypsum ceiling, cove lighting, and large-format porcelain floor tiling.',
    image: COMPANY_IMAGES.interiorPop,
    alt: 'Interior hall featuring POP ceiling cove lighting and polished floor tiles',
  },
  {
    id: 'project-04',
    label: 'Architectural Planning',
    category: 'Architectural Design',
    caption: 'Technical floor plan drafting, elevation detailing, and finish material selection.',
    image: COMPANY_IMAGES.architecturalDesign,
    alt: 'Architectural blueprints, scale ruler, and material samples on drafting desk',
  },
  {
    id: 'project-05',
    label: 'Electrical & Solar Installation',
    category: 'Electrical and Installation',
    caption: 'Commercial rooftop solar photovoltaic array with galvanized electrical conduit routing.',
    image: COMPANY_IMAGES.electricalSolar,
    alt: 'Rooftop solar array and precision galvanized conduit installation',
  },
  {
    id: 'project-06',
    label: 'Site Supervision & Renovation',
    category: 'Renovation',
    caption: 'On-site structural column inspection and masonry finishing verification.',
    image: COMPANY_IMAGES.siteInspection,
    alt: 'Construction specialists inspecting structural concrete and masonry finishes',
  },
  {
    id: 'project-07',
    label: 'Project Gallery',
    category: 'Other Projects',
    caption: 'Compound paving, exterior perimeter lighting, and finished facade integration.',
    image: COMPANY_IMAGES.buildingExterior,
    alt: 'Exterior compound paving and architectural lighting showcase',
  },
];

export interface VideoShowcaseReel {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  summary: string;
  durationSeconds: number;
  frames: {
    image: string;
    caption: string;
  }[];
}

export const VIDEO_REELS: VideoShowcaseReel[] = [
  {
    id: 'reel-structural',
    title: 'Construction Project',
    category: 'Building Construction',
    summary: 'Visual walkthrough of structural frame execution, masonry inspection, and exterior completion.',
    durationSeconds: 18,
    frames: [
      {
        image: COMPANY_IMAGES.heroConstruction,
        caption: 'Multi-level structural frame & glazing installation',
      },
      {
        image: COMPANY_IMAGES.siteInspection,
        caption: 'Structural column & masonry quality inspection',
      },
      {
        image: COMPANY_IMAGES.buildingExterior,
        caption: 'Completed exterior facade & compound surfacing',
      },
    ],
  },
  {
    id: 'reel-interiors',
    title: 'Project Gallery',
    category: 'Interior Design',
    summary: 'Architectural drafting through recessed POP ceilings, tiling, and solar power integration.',
    durationSeconds: 18,
    frames: [
      {
        image: COMPANY_IMAGES.architecturalDesign,
        caption: 'Architectural drafting & finish specification',
      },
      {
        image: COMPANY_IMAGES.interiorPop,
        caption: 'POP ceiling, cove lighting & porcelain flooring',
      },
      {
        image: COMPANY_IMAGES.electricalSolar,
        caption: 'Solar & electrical distribution engineering',
      },
    ],
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  focusPoints: string[];
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    summary:
      'Every project begins with a direct conversation—at our Nnewi office, on site, or via phone and WhatsApp—to understand your objectives and property context.',
    focusPoints: [
      'Clarifying the scope of residential, commercial, or renovation works',
      'Discussing site location and practical access considerations',
      'Identifying the right mix of design, construction, or installation services',
    ],
  },
  {
    step: '02',
    title: 'Project Discussion and Requirements',
    summary:
      'We gather detailed project requirements, inspect the site or existing structure where needed, and align on functional priorities before technical drafting begins.',
    focusPoints: [
      'Documenting room layouts, structural needs, and technical installations',
      'Reviewing finish preferences such as tiling, POP ceilings, lighting, and power',
      'Establishing clear communication channels for client decision-making',
    ],
  },
  {
    step: '03',
    title: 'Planning and Design',
    summary:
      'Our architectural and contracting specialists translate agreed requirements into coordinated drawings, material specifications, and a structured work sequence.',
    focusPoints: [
      'Preparing architectural floor plans and technical elevations',
      'Coordinating electrical, solar, generator, and access control provisions',
      'Sequencing construction and finishing trades to avoid rework',
    ],
  },
  {
    step: '04',
    title: 'Project Execution',
    summary:
      'Skilled trades execute structural works, installations, and interior finishes under active site supervision with attention to alignment, safety, and neatness.',
    focusPoints: [
      'Coordinating masonry, concrete, electrical, tiling, POP, and painting teams',
      'Keeping clients informed on active site progress and key milestones',
      'Maintaining organized work areas and disciplined material handling',
    ],
  },
  {
    step: '05',
    title: 'Inspection and Quality Review',
    summary:
      'Completed stages and technical installations undergo thorough visual and functional checks against project specifications before handover.',
    focusPoints: [
      'Checking structural finishes, tile alignment, plaster smoothness, and paintwork',
      'Testing electrical circuits, solar/generator changeovers, lighting, and access hardware',
      'Addressing any snagging items or finishing refinements promptly',
    ],
  },
  {
    step: '06',
    title: 'Project Handover',
    summary:
      'Once final checks are complete, we walk you through the finished building or installation, review installed systems, and remain available for ongoing maintenance.',
    focusPoints: [
      'On-site client walkthrough of all completed areas and installations',
      'Guidance on operating installed electrical, solar, or access systems',
      'Continued availability for future repairs, maintenance, and building improvements',
    ],
  },
];
