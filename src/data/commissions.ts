export type CommissionTypology =
  | 'Residential'
  | 'Commercial'
  | 'Heritage & Retrofit'
  | 'Interior & Structural';

export interface CommissionSpec {
  label: string;
  value: string;
}

export interface CommissionPlate {
  caption: string;
  image?: string;
  imageAlt: string;
  useBlueprint?: boolean;
  blueprintVariant?: 'elevation' | 'section' | 'framing';
  objectPosition?: string;
}

export interface Commission {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  typology: CommissionTypology;
  location: string;
  district: string;
  year: string;
  status: string;
  areaSqft: string;
  areaSqm: string;
  stories: string;
  structuralSystem: string;
  seismicCode: string;
  leadEngineer: string;
  coverImage?: string;
  coverAlt: string;
  coverPosition?: string;
  useBlueprintCover?: boolean;
  blueprintVariant?: 'elevation' | 'section' | 'framing';
  featuredRank?: number;
  summary: string;
  overview: string;
  challenge: string;
  structuralApproach: string;
  outcome: string;
  pullQuote: string;
  deliverables: string[];
  specs: CommissionSpec[];
  plates: CommissionPlate[];
}

export const COMMISSION_FILTERS: Array<'All' | CommissionTypology> = [
  'All',
  'Residential',
  'Commercial',
  'Heritage & Retrofit',
  'Interior & Structural',
];

/**
 * Single source of truth for all seven case studies.
 * Every case study page (/commissions/:slug), the home page featured spread,
 * and the hover-gliding Commissions index are generated directly from this array.
 */
export const COMMISSIONS: Commission[] = [
  {
    slug: 'suryabinayak-terrace-residence',
    code: 'SK-01',
    title: 'Suryabinayak Terrace Residence',
    subtitle: 'Stepped brick-and-concrete family home anchored into the eastern valley ridge',
    typology: 'Residential',
    location: 'Suryabinayak-5, Bhaktapur',
    district: 'Bhaktapur',
    year: '2025',
    status: 'Completed',
    areaSqft: '4,280 sq ft',
    areaSqm: '398 m²',
    stories: '2.5 Stories',
    structuralSystem: 'RCC Special Moment Resisting Frame',
    seismicCode: 'NBC 105:2020',
    leadEngineer: 'Er. Purnima Vaidhya',
    coverImage: './src/assets/images/nepal_hero_bhaktapur_villa_1798269480568.jpg',
    coverAlt:
      'Contemporary terraced brick and concrete residence in Suryabinayak, Bhaktapur with distant Himalayan peaks',
    featuredRank: 1,
    summary:
      'Full structural design, architectural drawing set, detailed BOQ, and stage-wise construction supervision for a sloping hillside family plot minutes from our Sallaghari studio.',
    overview:
      'Positioned above terraced paddy fields in Suryabinayak, this multi-generational residence balances the warmth of hand-laid Bhaktapur terracotta brickwork with the quiet discipline of cantilevered board-formed concrete slabs. Rather than flattening the slope, the structural datum steps gracefully in two half-levels.',
    challenge:
      'A 19-degree north-facing slope and soft silty-loam topsoil posed both differential settlement concerns and seasonal monsoon runoff pressure behind the lower terrace retaining edges.',
    structuralApproach:
      'We combined a tied raft-strip footing on compacted gravel strata with stepped RCC shear-retaining walls perforated with graded weep drains. Deep 1.8m perimeter cantilevers shade timber screens from high monsoon sun while keeping lateral eccentricity strictly within NBC 105 drift limits.',
    outcome:
      'Delivered on budget within 2.8% of the initial itemized BOQ estimate, the residence frames morning Himalayan views across calm stone courts and stays comfortably warm through Bhaktapur winters.',
    pullQuote:
      'Good hillside engineering never fights the contour line—it steps with it until the concrete feels quiet against the brick.',
    deliverables: [
      'Geotechnical review & terraced retaining wall design',
      'Architectural & structural working drawings (38 sheets)',
      'Detailed Bill of Quantities & steel bar-bending schedule',
      'Full construction stage supervision across 14 months',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-01' },
      { label: 'Location', value: 'Suryabinayak-5, Bhaktapur' },
      { label: 'Built-Up Area', value: '398 m² (4,280 sq ft)' },
      { label: 'Structural System', value: 'RCC SMRF + Retaining Shear Wall' },
      { label: 'Seismic Standard', value: 'NBC 105:2020 (Zone V equiv.)' },
      { label: 'Foundation', value: 'Stepped Strip & Tied Footings' },
      { label: 'Lead Engineer', value: 'Er. Purnima Vaidhya' },
      { label: 'Completion', value: '2025' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — West terrace elevation capturing Dachi Appa brick screens and overhanging concrete soffits.',
        image: './src/assets/images/nepal_hero_bhaktapur_villa_1798269480568.jpg',
        imageAlt: 'West terrace elevation of Suryabinayak Terrace Residence',
      },
      {
        caption: 'Fig. 02 — Coordinated section geometry detailing stepped footing datums and cantilever reinforcement.',
        useBlueprint: true,
        blueprintVariant: 'section',
        imageAlt: 'Cross-section structural drawing of hillside terraced foundation',
      },
    ],
  },
  {
    slug: 'patan-courtyard-house',
    code: 'SK-02',
    title: 'Patan Courtyard House',
    subtitle: 'Inward-looking brick and lime-plaster sanctuary built around a reflective water court',
    typology: 'Residential',
    location: 'Jhamsikhel, Lalitpur',
    district: 'Lalitpur',
    year: '2024',
    status: 'Completed',
    areaSqft: '3,640 sq ft',
    areaSqm: '338 m²',
    stories: '2 Stories + Mezzanine',
    structuralSystem: 'RCC Frame with Exposed Brick Infill',
    seismicCode: 'NBC 105:2020',
    leadEngineer: 'Er. Amir Kushma',
    coverImage: './src/assets/images/nepal_kathmandu_courtyard_house_1798269482169.jpg',
    coverAlt:
      'Modern courtyard home in Patan with exposed red brick walls, crisp white plaster, and shallow reflection pool',
    featuredRank: 2,
    summary:
      'Architectural planning, structural detailing, waterproofing specification, and municipal permitting for a serene urban residence set within dense Lalitpur fabric.',
    overview:
      'On a tight urban parcel bounded by neighboring party walls on three sides, the Patan Courtyard House turns completely inward. Drawing from the spatial generosity of the Valley chowk, every living and sleeping wing opens onto a central basalt-paved reflection pool shaded by potted bamboo.',
    challenge:
      'Dense adjacent buildings limited side setbacks and crane access, requiring careful foundation sequencing to safeguard neighboring older masonry footings during excavation.',
    structuralApproach:
      'We engineered eccentric strap-beam footings along the east and north boundaries to keep excavation entirely within the owner’s line, paired with crisp double-layer waterproofed slab details beneath the shallow courtyard pool and exposed architectural beams cast in single continuous pours.',
    outcome:
      'The water court cools interior temperatures naturally during pre-monsoon heat while giving the family an acoustic haven separated from city traffic.',
    pullQuote:
      'By pulling the footprint inward around sky and water, a compact Patan plot feels twice as wide as its boundary survey.',
    deliverables: [
      'Municipal EBPS permit drawings & approval liaison',
      'Eccentric boundary footing & strap-beam structural design',
      'Exposed concrete & courtyard waterproofing details',
      'Detailed estimate & contractor bid evaluation',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-02' },
      { label: 'Location', value: 'Jhamsikhel, Lalitpur' },
      { label: 'Built-Up Area', value: '338 m² (3,640 sq ft)' },
      { label: 'Structural System', value: 'RCC Frame with Brick Infill' },
      { label: 'Seismic Standard', value: 'NBC 105:2020' },
      { label: 'Foundation', value: 'Strap-Beam Isolated Footings' },
      { label: 'Lead Engineer', value: 'Er. Amir Kushma' },
      { label: 'Completion', value: '2024' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — Inner courtyard reflection pool framed by board-formed concrete lintels and clay brick bays.',
        image: './src/assets/images/nepal_kathmandu_courtyard_house_1798269482169.jpg',
        imageAlt: 'Inner courtyard reflection pool of Patan Courtyard House',
      },
      {
        caption: 'Fig. 02 — Structural column axis grid balancing courtyard openness with symmetrical lateral stiffness.',
        useBlueprint: true,
        blueprintVariant: 'framing',
        imageAlt: 'Structural framing diagram of courtyard residence',
      },
    ],
  },
  {
    slug: 'taumadhi-heritage-retrofit',
    code: 'SK-03',
    title: 'Taumadhi Heritage Retrofit',
    subtitle: 'Seismic strengthening and adaptive glass insertion for a historic Newari residence',
    typology: 'Heritage & Retrofit',
    location: 'Taumadhi Precinct, Bhaktapur',
    district: 'Bhaktapur',
    year: '2024',
    status: 'Completed',
    areaSqft: '3,120 sq ft',
    areaSqm: '290 m²',
    stories: '3 Stories',
    structuralSystem: 'Load-Bearing Brick + Steel Tie Retrofit',
    seismicCode: 'NBC 201 / Conservation Guidelines',
    leadEngineer: 'Er. Purnima Vaidhya',
    coverImage: './src/assets/images/nepal_bhaktapur_heritage_retrofit_1798269481957.jpg',
    coverAlt:
      'Restored historic Newari brick residence in Bhaktapur featuring intricately carved sal wood windows and minimal steel glass bay',
    featuredRank: 3,
    summary:
      'Non-invasive seismic assessment, lime-pozzolana mortar rehabilitation, concealed steel tie-frame retrofitting, and architectural documentation in historic Bhaktapur.',
    overview:
      'Following progressive weathering and subtle out-of-plumb movement after the 2015 earthquake cycle, this three-story Newari residence required careful stabilization to remain both structurally safe and faithful to Bhaktapur’s heritage precinct guidelines.',
    challenge:
      'Thick mud-mortar brick walls could not tolerate heavy concrete jacketing without erasing historic facade proportions, while the client needed a sunlit contemporary stair enclosure along the eastern courtyard bay.',
    structuralApproach:
      'We inserted a slender, reversible dark-steel moment portal framing the double-height glazed stair bay, diaphragm-tying all timber joists into continuous stainless steel perimeter bands. Decayed bricks were stitched selectively with lime-surkhi mortar matched in color and compressive elasticity.',
    outcome:
      'The historic carved sal wood windows, stone plinth, and paved chowk remain untouched in character, while lateral seismic capacity increased substantially with fully reversible modern steel insertions.',
    pullQuote:
      'Conservation engineering succeeds when the intervention is honest enough to be read, yet quiet enough to let the old timber speak first.',
    deliverables: [
      'Condition survey, crack mapping & plumb documentation',
      'Reversible steel portal & diaphragm tie engineering',
      'Heritage-compliant facade elevation drawings',
      'Specialized lime-mortar BOQ & craft supervision',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-03' },
      { label: 'Location', value: 'Taumadhi Precinct, Bhaktapur' },
      { label: 'Built-Up Area', value: '290 m² (3,120 sq ft)' },
      { label: 'Structural System', value: 'Masonry + Reversible Steel Portal' },
      { label: 'Seismic Standard', value: 'Heritage Retrofit Guidelines' },
      { label: 'Mortar System', value: 'Hydraulic Lime & Surkhi' },
      { label: 'Lead Engineer', value: 'Er. Purnima Vaidhya' },
      { label: 'Completion', value: '2024' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — Restored south courtyard facade juxtaposing original carved sal joinery and new steel stair glazing.',
        image: './src/assets/images/nepal_bhaktapur_heritage_retrofit_1798269481957.jpg',
        imageAlt: 'Restored facade of Taumadhi Heritage Retrofit in Bhaktapur',
      },
      {
        caption: 'Fig. 02 — Structural elevation tracking steel diaphragm anchors and historic timber floor bearings.',
        useBlueprint: true,
        blueprintVariant: 'elevation',
        imageAlt: 'Architectural elevation diagram of heritage retrofit structure',
      },
    ],
  },
  {
    slug: 'phewa-ridge-pavilion',
    code: 'SK-04',
    title: 'Phewa Ridge Pavilion',
    subtitle: 'Cantilevered concrete and stone lookout house overlooking the Annapurna massif',
    typology: 'Residential',
    location: 'Sarangkot Foothills, Pokhara',
    district: 'Kaski',
    year: '2025',
    status: 'In Supervision',
    areaSqft: '3,950 sq ft',
    areaSqm: '367 m²',
    stories: '2 Stories',
    structuralSystem: 'Anchored Concrete Frame + Steel Edge Trim',
    seismicCode: 'NBC 105:2020',
    leadEngineer: 'Er. Purnima Vaidhya',
    coverImage: './src/assets/images/nepal_pokhara_lakeview_pavilion_1798269481040.jpg',
    coverAlt:
      'Minimalist cantilevered concrete and glass pavilion overlooking Phewa Lake and Annapurna mountains in Pokhara',
    summary:
      'High-wind and seismic structural design, rock-anchored foundation engineering, architectural detailing, and milestone inspection for a scenic hillside residence in Pokhara.',
    overview:
      'Perched above the western shoreline of Phewa Lake, the pavilion dissolves the boundary between structural shelter and alpine horizon. A local gray slate plinth roots the lower bedrooms into the hillside while an uninterrupted concrete terrace floats outward toward Machhapuchhre and the Annapurnas.',
    challenge:
      'Steep fractured slate beds, heavy Pokhara monsoon rainfall, and sustained valley wind uplift demanded zero-compromise anchoring for the sweeping 3.4-meter corner cantilever.',
    structuralApproach:
      'Deeply socketed concrete pedestals pin the back-span shear walls directly into sound bedrock. Post-tension-free deep edge beams concealed within the parapet zone control long-term deflection and vibration along the full-height glazed corner.',
    outcome:
      'Frameless corner glazing opens cleanly without disruptive perimeter columns, anchoring a calm architectural retreat engineered for decades of Himalayan weather.',
    pullQuote:
      'At Phewa Lake, the finest detail is the column you refuse to put in front of the mountain.',
    deliverables: [
      'Rock-anchor slope stability & foundation engineering',
      'Cantilever deflection & seismic wind-load analysis',
      'Minimalist low-iron glazing & drainage coordination',
      'Periodic structural milestone supervision in Pokhara',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-04' },
      { label: 'Location', value: 'Sarangkot Foothills, Pokhara' },
      { label: 'Built-Up Area', value: '367 m² (3,950 sq ft)' },
      { label: 'Structural System', value: 'Anchored RCC + Shear Back-Span' },
      { label: 'Seismic Standard', value: 'NBC 105:2020 + Wind Loads' },
      { label: 'Foundation', value: 'Socketed Rock Pedestals' },
      { label: 'Lead Engineer', value: 'Er. Purnima Vaidhya' },
      { label: 'Status', value: 'In Supervision (2025)' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — Cantilevered concrete slab resting on dry-laid slate plinth facing Phewa Lake and Annapurna peaks.',
        image: './src/assets/images/nepal_pokhara_lakeview_pavilion_1798269481040.jpg',
        imageAlt: 'View of cantilevered slab over Phewa Lake at Phewa Ridge Pavilion',
      },
      {
        caption: 'Fig. 02 — Back-span structural equilibrium section resolving corner cantilever overturning moments.',
        useBlueprint: true,
        blueprintVariant: 'section',
        imageAlt: 'Section diagram of rock-anchored cantilever back-span',
      },
    ],
  },
  {
    slug: 'kalimati-civic-offices',
    code: 'SK-05',
    title: 'New Baneshwor Civic Offices',
    subtitle: 'Disciplined exposed concrete grid building with passive deep shading fins',
    typology: 'Commercial',
    location: 'New Baneshwor, Kathmandu',
    district: 'Kathmandu',
    year: '2023',
    status: 'Completed',
    areaSqft: '11,400 sq ft',
    areaSqm: '1,059 m²',
    stories: '4 Stories + Basement',
    structuralSystem: 'RCC Dual Frame-Shear Wall System',
    seismicCode: 'NBC 105:2020 / IS 13920',
    leadEngineer: 'Er. Amir Kushma',
    coverImage: './src/assets/images/nepal_commercial_atrium_1798269483372.jpg',
    coverAlt:
      'Contemporary exposed concrete grid office building in Kathmandu with sandstone panels and glazed double-height lobby',
    summary:
      'Complete structural engineering, architectural facade coordination, basement retaining design, detailed cost estimate, and construction supervision for a boutique commercial headquarters.',
    overview:
      'Commissioned by an independent Nepali publishing and consulting group, this four-story commercial house rejects reflective curtain-wall clichés in favor of a calm structural grid. Deep vertical concrete fins soften harsh afternoon glare while sandstone infill bays bring tactile permanence to the street.',
    challenge:
      'Integrating an open column-free double-height reception lobby on the ground level while eliminating soft-story seismic vulnerability in a busy urban Kathmandu zone.',
    structuralApproach:
      'We established a dual moment-frame and elevator-core shear wall system extending continuously to a watertight basement mat foundation. Deep perimeter fins double as architectural shading elements and stiffened perimeter spandrels, ensuring uniform lateral stiffness from basement through roof.',
    outcome:
      'Lowered daytime cooling demand across office floors while producing a timeless, low-maintenance civic facade framed by a modest birch-lined forecourt.',
    pullQuote:
      'When structure doubles as shade and rhythm, an office building needs almost no applied ornament.',
    deliverables: [
      'Full dual-system seismic analysis & peer review dossier',
      'Basement mat foundation & waterproofing drawings',
      'Architectural facade fin & sandstone cladding details',
      'Complete BOQ, tender packaging & site QA/QC supervision',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-05' },
      { label: 'Location', value: 'New Baneshwor, Kathmandu' },
      { label: 'Built-Up Area', value: '1,059 m² (11,400 sq ft)' },
      { label: 'Structural System', value: 'RCC Dual Frame + Core Shear Wall' },
      { label: 'Seismic Standard', value: 'NBC 105:2020 / IS 13920' },
      { label: 'Foundation', value: 'Watertight RCC Mat Raft' },
      { label: 'Lead Engineer', value: 'Er. Amir Kushma' },
      { label: 'Completion', value: '2023' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — Primary street elevation illustrating structural concrete grid fins and glazed double-height lobby.',
        image: './src/assets/images/nepal_commercial_atrium_1798269483372.jpg',
        imageAlt: 'Street elevation of New Baneshwor Civic Offices in Kathmandu',
      },
      {
        caption: 'Fig. 02 — Structural elevation grid balancing lobby transparency with shear-core stiffness.',
        useBlueprint: true,
        blueprintVariant: 'elevation',
        imageAlt: 'Structural facade elevation blueprint of commercial grid building',
      },
    ],
  },
  {
    slug: 'thimi-walnut-study-interior',
    code: 'SK-06',
    title: 'Thimi Study & Living Interior',
    subtitle: 'Quiet interior refurbishment uniting honed terrazzo, carved walnut, and natural daylight',
    typology: 'Interior & Structural',
    location: 'Madhyapur Thimi, Bhaktapur',
    district: 'Bhaktapur',
    year: '2024',
    status: 'Completed',
    areaSqft: '1,860 sq ft',
    areaSqm: '173 m²',
    stories: '2nd Floor Suite',
    structuralSystem: 'Internal Wall Reconfiguration + Steel Lintel',
    seismicCode: 'NBC 105 / Non-Structural Safety',
    leadEngineer: 'Er. Amir Kushma',
    coverImage: './src/assets/images/nepal_interior_studio_drafting_1798269481513.jpg',
    coverAlt:
      'Calm sunlit Nepalese living room and drafting study with honed gray terrazzo floor, walnut cabinetry, and valley views',
    summary:
      'Interior architecture, structural opening verification, custom millwork joinery drawings, itemized interior estimate, and finish supervision for a private writer and architect residence.',
    overview:
      'Tasked with transforming a dark partitioned upper floor in Madhyapur Thimi into an airy living room and private drafting study, we stripped back redundant plaster ceilings and partition walls to reveal timber joists and open wide steel-framed apertures toward the surrounding green terraces.',
    challenge:
      'Removing two interior masonry partitions and enlarging the corner window aperture without compromising diaphragm stiffness or loading the existing slab below.',
    structuralApproach:
      'Prior to demolition, we verified column-beam continuity with cover-meter scanning and installed discreet flush steel header lintels wrapped inside lime-plaster reveals. Built-in Nepalese walnut storage frames the window recess, keeping loose furniture minimal and calm.',
    outcome:
      'A deeply serene daylight studio grounded by locally poured honed gray terrazzo and brass hardware—quietly proving that small interiors deserve the same rigor as ground-up buildings.',
    pullQuote:
      'A well-proportioned room needs only daylight, honest stone underfoot, and timber that ages with the hand.',
    deliverables: [
      'Existing slab verification & structural opening calculation',
      'Full interior layout, lighting & ceiling plan',
      'Custom walnut cabinetry & steel window joinery sheets',
      'Interior BOQ, material sourcing & craft supervision',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-06' },
      { label: 'Location', value: 'Madhyapur Thimi, Bhaktapur' },
      { label: 'Built-Up Area', value: '173 m² (1,860 sq ft)' },
      { label: 'Scope', value: 'Interior Architecture & Opening Design' },
      { label: 'Primary Materials', value: 'Honed Terrazzo · Walnut · Lime Plaster' },
      { label: 'Window System', value: 'Powder-Coated Steel Frame' },
      { label: 'Lead Engineer', value: 'Er. Amir Kushma' },
      { label: 'Completion', value: '2024' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — Sunlit study opening directly onto the terrace horizon with custom walnut drafting nook.',
        image: './src/assets/images/nepal_interior_studio_drafting_1798269481513.jpg',
        imageAlt: 'Interior view of Thimi Study and Living Interior',
      },
      {
        caption: 'Fig. 02 — Structural framing check confirming load path clearance around enlarged corner glazing.',
        useBlueprint: true,
        blueprintVariant: 'framing',
        imageAlt: 'Framing reinforcement check diagram',
      },
    ],
  },
  {
    slug: 'dhulikhel-seismic-frame-study',
    code: 'SK-07',
    title: 'Dhulikhel Ridge Structural Package',
    subtitle: 'Full analytical model, GFC working blueprints, and BOQ estimate for a hillside school annex',
    typology: 'Interior & Structural',
    location: 'Dhulikhel-4, Kavrepalanchok',
    district: 'Kavrepalanchok',
    year: '2025',
    status: 'Design Issued',
    areaSqft: '8,720 sq ft',
    areaSqm: '810 m²',
    stories: '3 Stories',
    structuralSystem: 'RCC Ductile Frame + External Stair Core',
    seismicCode: 'NBC 105:2020 (Importance Class II)',
    leadEngineer: 'Er. Purnima Vaidhya',
    useBlueprintCover: true,
    blueprintVariant: 'elevation',
    coverAlt:
      'Detailed Prussian navy structural elevation blueprint of a three-story seismic-resilient school annex in Dhulikhel',
    summary:
      'Comprehensive structural analysis, seismic importance-factor verification, full Good-for-Construction drawing dossier, and institutional cost estimate issued for tender in Kavrepalanchok.',
    overview:
      'Educational buildings in Nepal carry the highest civic responsibility during seismic events. Commissioned as lead structural consultants, Sisha Kalam delivered the complete analytical, drawing, and BOQ documentation package for a three-story ridge-side classroom annex in Dhulikhel.',
    challenge:
      'Long 7.2-meter classroom clear spans combined with an elevated Importance Factor (1.25) required disciplined beam depth economy and zero shear-hinging along short captive window piers.',
    structuralApproach:
      'We separated spandrel infill panels along corridor windows with compressible seismic joints to eliminate short-column failures, decoupled the exterior escape staircase with a crisp expansion joint, and detailed continuous ductile confining reinforcement throughout every column-beam joint.',
    outcome:
      'Issued a complete 46-sheet municipal and GFC blueprint package paired with a transparent institutional BOQ enabling competitive local contractor bidding before monsoon mobilization.',
    pullQuote:
      'A drawing sheet is a promise of safety—every millimeter on paper must leave zero ambiguity on site.',
    deliverables: [
      'Importance Class II seismic analysis & calculation book',
      '46-sheet structural GFC & municipal drawing set',
      'Short-column isolation & ductile joint detailing',
      'Institutional BOQ, steel tonnage & phase cost estimate',
    ],
    specs: [
      { label: 'Commission Code', value: 'SK-07' },
      { label: 'Location', value: 'Dhulikhel-4, Kavrepalanchok' },
      { label: 'Built-Up Area', value: '810 m² (8,720 sq ft)' },
      { label: 'Structural System', value: 'RCC Ductile Frame + Shear Core' },
      { label: 'Seismic Standard', value: 'NBC 105:2020 (Class II, I=1.25)' },
      { label: 'Foundation', value: 'Combined Tied Ridge Footings' },
      { label: 'Lead Engineer', value: 'Er. Purnima Vaidhya' },
      { label: 'Status', value: 'GFC Package Issued (2025)' },
    ],
    plates: [
      {
        caption: 'Fig. 01 — Issued principal elevation blueprint illustrating classroom bay axes, datum heights, and decoupled stair core.',
        useBlueprint: true,
        blueprintVariant: 'elevation',
        imageAlt: 'Principal structural elevation blueprint for Dhulikhel annex',
      },
      {
        caption: 'Fig. 02 — Beam-column moment frame plan and foundation footing schedule.',
        useBlueprint: true,
        blueprintVariant: 'framing',
        imageAlt: 'Structural framing plan blueprint for Dhulikhel annex',
      },
    ],
  },
];
