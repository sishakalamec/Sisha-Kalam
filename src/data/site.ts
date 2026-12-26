export interface ServiceItem {
  number: string;
  title: string;
  shortScope: string;
  description: string;
  deliverable: string;
}

export interface ProcessPhase {
  number: string;
  title: string;
  duration: string;
  stageLabel: string;
  summary: string;
  description: string;
  deliverables: string[];
  codeRef: string;
  image?: string;
  imageAlt: string;
  caption: string;
  useBlueprint?: boolean;
  blueprintVariant?: 'elevation' | 'section' | 'framing';
}

export interface Founder {
  name: string;
  role: string;
  focus: string;
  note: string;
}

export interface StudioArchiveSlide {
  id: string;
  number: string;
  title: string;
  location: string;
  year: string;
  discipline: string;
  caption: string;
  image?: string;
  imageAlt: string;
  useBlueprint?: boolean;
  blueprintVariant?: 'elevation' | 'section' | 'framing';
}

export const SITE_INFO = {
  brandShort: 'Sisha Kalam',
  companyName: "Sisha Kalam Engineers' Consultancy Pvt. Ltd.",
  devanagari: 'सिशा कलम',
  established: 'ESTD 2021 A.D.',
  location: 'Sallaghari, Suryabinayak-5, Bhaktapur',
  region: 'Kathmandu Valley, Nepal',
  phones: ['+977-9851203897', '+977-9841916499'],
  email: 'sishakalamengineersconsultancy@gmail.com',
  logoMark: './assets/aistudio/LOGO_Only_bb0a851e.png',
  logoFull: './assets/aistudio/LOGO_f9878327.jpg',
  officeHours: 'Sunday – Friday, 9:30 AM – 6:00 PM NPT',
};

export const FOUNDERS: Founder[] = [
  {
    name: 'Er. Purnima Vaidhya',
    role: 'Founder',
    focus: 'Structural Analysis, Seismic Design & Municipal Compliance',
    note: 'Leads analytical modeling, NBC 105 seismic detailing, and technical coordination across residential, commercial, and heritage retrofit commissions in Bhaktapur and the Kathmandu Valley.',
  },
  {
    name: 'Er. Amir Kushma',
    role: 'Co-Founder',
    focus: 'Architectural Planning, Cost Engineering & Site Supervision',
    note: 'Directs architectural drafting, turnkey house construction planning, bill of quantities preparation, and regular field supervision to align built tolerances with drawing intent.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Structural Analysis & Design',
    shortScope: 'ETABS & Seismic Modeling',
    description:
      'Nonlinear and linear-elastic seismic modeling tailored to Nepal soil conditions, ductile detailing, foundation sizing, and peer-ready engineering calculation reports.',
    deliverable: 'Certified structural report & rebar detailing',
  },
  {
    number: '02',
    title: 'House Design & Construction',
    shortScope: 'End-to-End Residential Delivery',
    description:
      'Thoughtful family residences shaped around daylight, courtyard ventilation, local brick and timber craft, and disciplined structural framing from soil test to handover.',
    deliverable: 'Architectural brief, design & build coordination',
  },
  {
    number: '03',
    title: 'Architectural & Structural Drawing',
    shortScope: 'Municipal & Working Sets',
    description:
      'Coordinated working drawings uniting spatial plans, sections, elevations, joinery notes, column schedules, beam-slab reinforcement, and Bhaktapur/Valley municipal submissions.',
    deliverable: 'Permit-ready blueprint & GFC drawing sheets',
  },
  {
    number: '04',
    title: 'Detailed Estimate & Cost Estimation',
    shortScope: 'BOQ & Valuation Schedules',
    description:
      'Transparent item-by-item Bills of Quantities, material take-offs, current Nepal district rate analyses, and phased cash-flow budgets to prevent mid-construction surprises.',
    deliverable: 'Abstract of cost, rate analysis & material schedule',
  },
  {
    number: '05',
    title: 'Interior Design',
    shortScope: 'Warm Minimalist Spaces',
    description:
      'Calm, daylight-led interiors pairing honed local stone, lime plaster, and carved walnut or sal timber with considered lighting, built-in millwork, and acoustic proportion.',
    deliverable: 'Interior layouts, finishes board & joinery drawings',
  },
  {
    number: '06',
    title: 'Construction Work Supervision',
    shortScope: 'Quality & Stage Sign-Off',
    description:
      'Dedicated site inspections at excavation, footing, column shuttering, slab reinforcement, concreting, and masonry curing stages to safeguard structural integrity.',
    deliverable: 'Stage inspection logs & contractor coordination',
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    number: '01',
    title: 'Site Survey & Client Brief',
    duration: 'Weeks 1–2',
    stageLabel: 'Discovery',
    summary:
      'Measuring topography, solar path, neighboring setbacks, and geotechnical conditions alongside family or institutional requirements.',
    description:
      'Every commission begins on the ground in Nepal—with tape, level, and pencil. We walk the plot in morning and afternoon light, verify municipal right-of-way setbacks and road access, review soil bearing capacity needs, and document the client’s spatial, budget, and Vastu or heritage priorities.',
    deliverables: [
      'Site boundary & level verification sheet',
      'Solar, wind & view corridor notes',
      'Preliminary program & spatial adjacency brief',
      'Applicable municipal bylaw & setback summary',
    ],
    codeRef: 'Local Bylaws · Topographical Survey',
    image: './src/assets/images/nepal_hero_bhaktapur_villa_1798269480568.jpg',
    imageAlt: 'Contemporary brick and concrete Nepalese hillside residence overlooking terraced fields in Bhaktapur',
    caption: 'Plate 01 — Terraced plot alignment and solar elevation study, Suryabinayak Ridge.',
  },
  {
    number: '02',
    title: 'Architectural Concept & Planning',
    duration: 'Weeks 3–5',
    stageLabel: 'Form & Light',
    summary:
      'Translating brief into proportional floor plans, courtyards, sections, and material studies built for Kathmandu Valley climate.',
    description:
      'Inspired by the quiet poise of a drafting pencil—Sisha Kalam—we iterate hand-sketched spatial diagrams into calibrated floor plans and massing studies. Living rooms capture winter southern sun, service cores cluster cleanly for plumbing efficiency, and load-bearing or RCC column grids sit naturally inside wall lines.',
    deliverables: [
      'Two to three schematic plan & section options',
      'Daylight courtyard & cross-ventilation strategy',
      'Material palette direction (brick, concrete, timber)',
      'Refined 3D massing views for client review',
    ],
    codeRef: 'Spatial Proportion · Passive Climate',
    image: './src/assets/images/nepal_kathmandu_courtyard_house_1798269482169.jpg',
    imageAlt: 'Modern courtyard residence in Patan with red clay brickwork, white plaster, and shallow reflection pool',
    caption: 'Plate 02 — Inner courtyard massing and natural light calibration, Patan.',
  },
  {
    number: '03',
    title: 'Structural Analysis & Seismic Design',
    duration: 'Weeks 6–8',
    stageLabel: 'Engineering',
    summary:
      'Rigorous three-dimensional seismic modeling to engineer resilient frames, shear walls, and foundations suited to active Himalayan geology.',
    description:
      'Kathmandu Valley and the mid-hills sit in a high-seismic zone where geometry and detailing matter as much as concrete strength. We model gravity, lateral earthquake, and drift combinations, verify beam-column capacity ratios, check soft-story behavior, and size footings and retaining walls for long-term durability.',
    deliverables: [
      '3D finite-element structural analysis model',
      'Foundation design (isolated, combined, or mat)',
      'Seismic ductile detailing & drift check report',
      'Retaining wall & hillside stability calculations',
    ],
    codeRef: 'NBC 105:2020 · IS 456:2000 · IS 1893',
    useBlueprint: true,
    blueprintVariant: 'framing',
    imageAlt: 'Technical structural elevation and seismic moment frame blueprint drawing in Prussian navy',
    caption: 'Plate 03 — Seismic moment-resisting frame grid and lateral shear distribution diagram.',
  },
  {
    number: '04',
    title: 'Architectural & Structural Drawings',
    duration: 'Weeks 9–11',
    stageLabel: 'Documentation',
    summary:
      'Producing coordinated municipal permit sets and crystal-clear Good-for-Construction working drawings for site teams.',
    description:
      'Great engineering fails if a mason or bar-bender cannot read the sheet. We cross-check every architectural opening, staircase riser, electrical sleeve, and plumbing drop against the structural beam and slab layouts—delivering both municipal approval dossiers and crisp site-scale working drawings.',
    deliverables: [
      'Municipal permit drawing package (EBPS ready)',
      'Column center-line, footing & tie-beam plans',
      'Beam, slab & staircase rebar bending schedules',
      'Door, window, railing & interior finish details',
    ],
    codeRef: 'EBPS Compliant · GFC Drawing Standard',
    image: './src/assets/images/nepal_interior_studio_drafting_1798269481513.jpg',
    imageAlt: 'Sunlit architectural study in Bhaktapur with rolled blueprints and brass scale ruler on oak drafting table',
    caption: 'Plate 04 — Coordinated GFC blueprint review at the Sallaghari drafting desk.',
  },
  {
    number: '05',
    title: 'Detailed Estimate & Cost Estimation',
    duration: 'Weeks 12–13',
    stageLabel: 'Cost Control',
    summary:
      'Itemized quantities, rate analyses, and phased expenditure forecasts grounded in prevailing Nepal construction markets.',
    description:
      'Before breaking ground, our clients know where every rupee goes. We extract exact quantities of excavation, PCC, RCC, TMT rebar, Dachi Appa or machine-made brick, formwork, glazing, and finishes—separating labor and material schedules so bidding between contractors stays fair and verifiable.',
    deliverables: [
      'Comprehensive Bill of Quantities (BOQ)',
      'Steel tonnage, cement & aggregate take-off',
      'Current rate analysis & contingency allowance',
      'Milestone-based payment & procurement schedule',
    ],
    codeRef: 'DUDBC Norms · District Rate Analysis',
    image: './src/assets/images/nepal_commercial_atrium_1798269483372.jpg',
    imageAlt: 'Boutique reinforced concrete commercial building facade in Kathmandu with sandstone cladding and glass lobby',
    caption: 'Plate 05 — Material schedule verification for exposed concrete and sandstone envelope.',
  },
  {
    number: '06',
    title: 'Construction Work Supervision',
    duration: 'Build Duration',
    stageLabel: 'Execution',
    summary:
      'On-site engineering verification at every structural milestone to ensure drawings become enduring architecture.',
    description:
      'Our engagement continues through excavation, rebar binding, formwork alignment, concrete pouring, curing, and finishing. We verify lap lengths, stirrup spacing, cover blocks, concrete cube test results, and joinery tolerances—issuing concise written site observations after every visit.',
    deliverables: [
      'Pre-pour steel, formwork & cover inspections',
      'Material & concrete slump/cube test review',
      'Contractor bill verification against measured work',
      'As-built record updates & handover walkthrough',
    ],
    codeRef: 'Stage-Wise QA/QC · Field Inspection Logs',
    image: './src/assets/images/nepal_pokhara_lakeview_pavilion_1798269481040.jpg',
    imageAlt: 'Minimalist cantilevered concrete pavilion overlooking Phewa Lake and snow-capped Annapurna peaks in Pokhara',
    caption: 'Plate 06 — Completed cantilevered terrace geometry overlooking Phewa Lake, Pokhara.',
  },
];

export const STUDIO_ARCHIVE_SLIDES: StudioArchiveSlide[] = [
  {
    id: 'archive-01',
    number: '01',
    title: 'Sallaghari Drafting Studio',
    location: 'Suryabinayak-5, Bhaktapur',
    year: '2021–Present',
    discipline: 'Practice & Craft',
    caption:
      'Our studio takes its name from the Nepali word for the lead pencil — Sisha Kalam — honoring disciplined hand-drawn clarity paired with contemporary structural computation.',
    image: './src/assets/images/nepal_interior_studio_drafting_1798269481513.jpg',
    imageAlt: 'Sunlit architectural studio and interior living space in Bhaktapur with rolled blueprints on oak drafting table',
  },
  {
    id: 'archive-02',
    number: '02',
    title: 'Terraced Hillside Typology',
    location: 'Suryabinayak Ridge, Bhaktapur',
    year: '2024',
    discipline: 'Residential Architecture',
    caption:
      'Stepped concrete slabs anchor lightly into agricultural contours, framing uninterrupted Himalayan vistas while respecting natural monsoon drainage channels.',
    image: './src/assets/images/nepal_hero_bhaktapur_villa_1798269480568.jpg',
    imageAlt: 'Contemporary Nepalese brick and concrete residence perched on terraced hillside in Bhaktapur',
  },
  {
    id: 'archive-03',
    number: '03',
    title: 'Newari Heritage Conservation',
    location: 'Taumadhi Precinct, Bhaktapur',
    year: '2023',
    discipline: 'Seismic Retrofit',
    caption:
      'Sensitive steel tie-elements and breathable lime-mortar repointing strengthen historic load-bearing brickwork without concealing hand-carved sal wood joinery.',
    image: './src/assets/images/nepal_bhaktapur_heritage_retrofit_1798269481957.jpg',
    imageAlt: 'Restored historic Newari residence facade in Bhaktapur with carved dark wood windows and brick courtyard',
  },
  {
    id: 'archive-04',
    number: '04',
    title: 'Structural Frame Section Studies',
    location: 'Kathmandu Valley Standard',
    year: '2025',
    discipline: 'Seismic Engineering',
    caption:
      'Analytical grid drawings govern every span before a single brick is ordered—aligning column centers, shear cores, and footing depths for NBC 105 compliance.',
    useBlueprint: true,
    blueprintVariant: 'elevation',
    imageAlt: 'Architectural structural elevation blueprint drawn in crisp white over Prussian navy',
  },
  {
    id: 'archive-05',
    number: '05',
    title: 'Urban Courtyard Microclimate',
    location: 'Jhamsikhel, Lalitpur',
    year: '2024',
    discipline: 'House Design & Build',
    caption:
      'Reinterpreting the traditional Valley chowk: a quiet water court cools summer airflows, gathers soft reflected daylight, and buffers rooms from street acoustics.',
    image: './src/assets/images/nepal_kathmandu_courtyard_house_1798269482169.jpg',
    imageAlt: 'Modern Patan courtyard home with exposed red clay brickwork, white plaster, and reflection pool',
  },
  {
    id: 'archive-06',
    number: '06',
    title: 'Mid-Hill Cantilever Engineering',
    location: 'Sarangkot Foothills, Pokhara',
    year: '2025',
    discipline: 'Structural & Supervision',
    caption:
      'Anchored into fractured slate strata overlooking Phewa Lake, deep stone plinth walls counterbalance slender concrete decks opening cleanly toward the Annapurna massif.',
    image: './src/assets/images/nepal_pokhara_lakeview_pavilion_1798269481040.jpg',
    imageAlt: 'Hillside concrete and glass residence overlooking Phewa Lake and Annapurna range in Pokhara',
  },
];
