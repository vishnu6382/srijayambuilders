export interface PackageSpecRow {
  category: 'Structure' | 'MEP & Bath' | 'Finishes' | 'Doors & Joinery';
  item: string;
  basic: string;
  standard: string;
  premium: string;
}

export const BRAND_INFO = {
  name: 'Sri Jayam Builders',
  tagline: 'Building Your Dream Home',
  subTagline: 'New Home Construction & Renovation',
  highlights: ['Affordable Pricing', 'Best Design', 'Premium Quality'],
  phone: '98420 44300',
  whatsappNumber: '919842044300',
  email: 'srijayambuildersedappadi@gmail.com',
  address: 'Edappadi, Salem – 637 105, Tamil Nadu',
  shortLocation: 'Edappadi, Salem',
};

export const HERO_STAGES = [
  {
    id: 1,
    code: '01',
    title: 'Site study & foundation',
    subtitle: 'Excavation, soil prep & reinforced RCC column footing.',
    range: [0, 0.25] as const,
    seekProgress: 0.04,
  },
  {
    id: 2,
    code: '02',
    title: 'Structure & masonry',
    subtitle: 'Columns, roof slabs, precision brickwork & structural scaffolding.',
    range: [0.25, 0.52] as const,
    seekProgress: 0.34,
  },
  {
    id: 3,
    code: '03',
    title: 'Walls, glass & louvers',
    subtitle: 'Architectural facade panels, vertical wood louvers & toughened glazing.',
    range: [0.52, 0.78] as const,
    seekProgress: 0.62,
  },
  {
    id: 4,
    code: '04',
    title: 'Finishes & handover',
    subtitle: 'Landscaped courtyard, warm lighting & turnkey home handover.',
    range: [0.78, 1] as const,
    seekProgress: 0.96,
  },
];

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Welcome to Sri Jayam Builders',
    description:
      'Based in Edappadi, Salem, we provide construction and renovation services, dedicated to turning your dreams into homes you will be proud of.',
  },
  {
    number: '02',
    title: 'Our Commitment to Excellence',
    description:
      'Sri Jayam Builders stands for excellence, craftsmanship and commitment to our clients. In every project we undertake, we strive not only to meet but to exceed expectations, with a strong focus on quality and innovation.',
  },
  {
    number: '03',
    title: 'Expertise You Can Rely On',
    description:
      'Our team of professionals, craftsmen, planners and designers works together to bring every project to life with creativity and precision.',
  },
  {
    number: '04',
    title: 'Homes and Commercial Spaces',
    description:
      'From custom residential homes to elegant, functional commercial spaces, each project is crafted with passion, integrity and care for detail.',
  },
];

export const VISION_MISSION = {
  vision:
    'To be a builder that families in Edappadi and across Salem trust for strong, beautiful and comfortable homes.',
  mission:
    'To deliver quality construction with honest guidance, clear communication and careful workmanship at an affordable price.',
};

export const PROMISE_ITEMS = [
  {
    number: '01',
    title: 'Customer-Centric Approach',
    description:
      'Our clients are at the heart of everything we do. Each project is unique, and we tailor our services to your needs and preferences. From concept to completion we walk with you, with transparency and clear communication.',
  },
  {
    number: '02',
    title: 'Building Tomorrow, Today',
    description:
      'We embrace modern technology, eco-friendly practices and forward-thinking solutions, to build not just for today but for generations to come.',
  },
  {
    number: '03',
    title: 'Join Hands with Sri Jayam Builders',
    description:
      'Whether you are planning the perfect home, renovating a commercial space or starting a large construction project, we are your trusted partner at every step.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Quality Materials',
    description: 'Trusted brands for cement, steel, wiring, plumbing and paint, listed clearly in our packages.',
    metric: '100% Branded',
  },
  {
    title: 'Clear Pricing',
    description: 'Per sq.ft packages, so you can plan your budget before work begins.',
    metric: 'From ₹1,999/sq.ft',
  },
  {
    title: 'Complete Support',
    description: 'Plan, approval, loan assistance and construction, all through one team.',
    metric: 'End-to-End Team',
  },
  {
    title: 'Design Your Way',
    description: 'Layouts and elevations planned around your family, your plot and Vastu.',
    metric: '100% Vastu Ready',
  },
];

export const JOURNEY_STEPS = [
  'Consultation',
  'Design & Plan',
  'Approval',
  'Construction',
  'Handover',
];

export const SERVICES = [
  {
    number: '01',
    title: 'Approval Plan',
    description: 'Building plan preparation and local authority approval support.',
  },
  {
    number: '02',
    title: 'Architectural Drawing',
    description: 'Clear, detailed drawings for accurate execution on site.',
  },
  {
    number: '03',
    title: 'Architectural Design',
    description: 'Elevations and layouts planned thoughtfully around your family.',
  },
  {
    number: '04',
    title: 'Building Construction',
    description: 'New homes and commercial buildings, start to finish.',
  },
  {
    number: '05',
    title: 'Renovation',
    description: 'Giving existing spaces a fresh, modern structural & visual life.',
  },
  {
    number: '06',
    title: 'Consulting',
    description: 'Practical guidance on budget, materials and phased planning.',
  },
  {
    number: '07',
    title: 'Interior & Vastu',
    description: 'Beautiful interiors planned harmoniously with Vastu principles.',
  },
  {
    number: '08',
    title: 'Loan Facility',
    description: 'Documentation & end-to-end assistance with home construction loans.',
  },
];

export const VISUAL_SERVICES = [
  {
    number: '01',
    title: 'Building Construction',
    subtitle: 'Turnkey Homes & Commercial Builds',
    description:
      'From excavation and RCC structure to final painting and handover, we build strong, durable independent homes, duplexes, villas, and commercial spaces with transparent per sq.ft pricing.',
    image: '/services/building-construction.jpg',
    highlights: ['UltraTech / Ramco Cement', 'Tata / JSW / Agni Steel', '10-Stage Quality Check'],
  },
  {
    number: '02',
    title: 'Real Estate',
    subtitle: 'Homes, Plots & Commercial Properties',
    description:
      'We serve families and investors across Edappadi and Salem with verified residential plots, ready-to-move independent homes, villas, commercial buildings, and rental spaces.',
    image: '/services/real-estate.jpg',
    highlights: ['Clear Title & EC Ready', 'Residential & Commercial', 'Loan Assistance'],
  },
  {
    number: '03',
    title: 'Interior Design',
    subtitle: 'Modular Kitchens & Vastu Interiors',
    description:
      'Thoughtful, warm interiors planned with Vastu principles — modular kitchens, teak wood joinery, false ceilings, wardrobe systems, and luxury ambient lighting.',
    image: '/services/interior-design.jpg',
    highlights: ['Modular Kitchen & Wardrobes', 'Vastu Compliant Layout', 'Teak & Veneer Finishes'],
  },
  {
    number: '04',
    title: 'Structural Design',
    subtitle: 'Seismic-Safe Civil Engineering',
    description:
      'Backed by experienced civil & structural engineers, we design accurate column grids, footing depths, plinth beams, and roof slabs for multi-generation strength.',
    image: '/services/structural-design.jpg',
    highlights: ['Footing & Column Grids', 'M25 / M20 Concrete Mix', 'Bar-Bending Accuracy'],
  },
  {
    number: '05',
    title: 'Architectural Works',
    subtitle: '3D Elevations, Plans & Renovations',
    description:
      'Custom architectural floor plans, contemporary 3D front elevations, local body approval drawings, and complete modern renovations tailored around your family.',
    image: '/services/architectural-works.jpg',
    highlights: ['3D Front Elevation', 'Approval Plan Support', 'Modern Renovation'],
  },
  {
    number: '06',
    title: 'Land Survey',
    subtitle: 'FMB Verification & Site Marking',
    description:
      'Precision total-station land surveying, FMB sketch alignment, plot boundary verification, and Bhoomi Pooja site marking before foundation work begins.',
    image: '/services/land-survey.jpg',
    highlights: ['Total-Station Precision', 'FMB & Patta Alignment', 'Corner Boundary Marking'],
  },
];

export const WE_TAKE_UP = [
  'Independent houses',
  'Duplex homes',
  'Villas',
  'Commercial buildings',
  'Shops & complexes',
  'Home extensions',
  'Renovation works',
  'Modular kitchen & interiors',
];

export const BUILDING_STAGES = [
  {
    number: '01',
    title: 'Site Visit & Discussion',
    description: 'We understand your plot, needs and budget.',
    elevationPct: 8,
  },
  {
    number: '02',
    title: 'Plan & Elevation',
    description: 'Floor plan and front design are finalised with you.',
    elevationPct: 18,
  },
  {
    number: '03',
    title: 'Approval & Estimate',
    description: 'Plan approval, package selection and cost estimate.',
    elevationPct: 28,
  },
  {
    number: '04',
    title: 'Bhoomi Pooja & Marking',
    description: 'The work begins with traditional pooja and accurate site marking.',
    elevationPct: 38,
  },
  {
    number: '05',
    title: 'Foundation',
    description: 'Excavation, footing, columns and plinth beam.',
    elevationPct: 48,
  },
  {
    number: '06',
    title: 'Structure',
    description: 'Columns, beams, roof slab and scientific curing.',
    elevationPct: 60,
  },
  {
    number: '07',
    title: 'Brickwork & Plastering',
    description: 'Walls, door and window frames, and precision plastering.',
    elevationPct: 72,
  },
  {
    number: '08',
    title: 'Electrical & Plumbing',
    description: 'Concealed wiring, water supply and drainage lines.',
    elevationPct: 82,
  },
  {
    number: '09',
    title: 'Flooring, Doors & Painting',
    description: 'Tiles or granite, joinery, fittings and weatherproof paint.',
    elevationPct: 92,
  },
  {
    number: '10',
    title: 'Final Check & Handover',
    description: 'Thorough quality inspection, cleaning and handing over the keys.',
    elevationPct: 100,
  },
];

export const PACKAGES = [
  {
    id: 'basic' as const,
    name: 'Basic',
    pricePerSqFt: 1999,
    badge: 'Value Foundation',
    summary: 'Reliable structural quality with trusted regional & national brands.',
  },
  {
    id: 'standard' as const,
    name: 'Standard',
    pricePerSqFt: 2200,
    badge: 'Most Popular',
    summary: 'Balanced modern upgrade with UPVC glazing, Finolex wiring & semi-polished granite.',
  },
  {
    id: 'premium' as const,
    name: 'Premium',
    pricePerSqFt: 2500,
    badge: 'Signature Luxury',
    summary: 'First-quality Ghana teak, Jaquar fittings, Royale Luxury & Apex Ultima finish.',
  },
];

export const PACKAGE_SPECS: PackageSpecRow[] = [
  {
    category: 'Structure',
    item: 'Cement',
    basic: 'Bharathi / UltraTech / Chettinad',
    standard: 'JSW / Chettinad / Ramco / UltraTech',
    premium: 'UltraTech / Ramco / Chettinad',
  },
  {
    category: 'Structure',
    item: 'Steel',
    basic: 'Pulkit / Prime Gold',
    standard: 'Agni / Prime Gold',
    premium: 'Agni / Tata / JSW',
  },
  {
    category: 'Structure',
    item: 'Fine aggregate',
    basic: 'M-Sand',
    standard: 'M-Sand',
    premium: 'M-Sand',
  },
  {
    category: 'Structure',
    item: 'Bricks',
    basic: 'Fly ash brick',
    standard: 'Country brick / AAC blocks',
    premium: 'Country brick / AAC blocks',
  },
  {
    category: 'MEP & Bath',
    item: 'Wire',
    basic: 'Kundan',
    standard: 'Finolex / V-Guard',
    premium: 'Finolex / V-Guard',
  },
  {
    category: 'MEP & Bath',
    item: 'Switches',
    basic: 'Norwood',
    standard: 'Anchor / Legrand (basic model)',
    premium: 'Anchor / Legrand',
  },
  {
    category: 'MEP & Bath',
    item: 'Plumbing (concealed, CPVC)',
    basic: 'Supreme & Ashirvad',
    standard: 'Supreme & Ashirvad',
    premium: 'Supreme & Ashirvad',
  },
  {
    category: 'MEP & Bath',
    item: 'Plumbing (open, PVC)',
    basic: 'Lakshmi',
    standard: 'Supreme & Ashirvad',
    premium: 'Supreme & Ashirvad (PVC + CPVC)',
  },
  {
    category: 'MEP & Bath',
    item: 'Sanitary fittings',
    basic: 'Rs.10,000 (Kajaria)',
    standard: 'Rs.20,000 (Kajaria / Parryware)',
    premium: 'Rs.30,000 (Jaquar)',
  },
  {
    category: 'Finishes',
    item: 'Interior paint',
    basic: 'JK putty, Asian Tractor Emulsion',
    standard: 'JK putty, Premium Emulsion (Asian / Berger)',
    premium: 'JK putty, Royale Luxury Emulsion',
  },
  {
    category: 'Finishes',
    item: 'Exterior paint',
    basic: 'Ace Exterior Emulsion (Asian / Berger)',
    standard: 'Asian primer + Apex Exterior Emulsion',
    premium: 'Asian primer + Apex Ultima (Asian / Berger)',
  },
  {
    category: 'Doors & Joinery',
    item: 'Main door',
    basic: 'Readymade basic teak door, 5×4 inch teak frame',
    standard: 'Malaysian teak door, 5×4 inch frame, 38 mm',
    premium: 'First quality teak, 5×4 inch frame, 38 mm',
  },
  {
    category: 'Doors & Joinery',
    item: 'Bedroom doors',
    basic: 'Laminated flush door, sal wood frame 4×2 inch (door cost 3000)',
    standard: 'Laminated flush door, sal wood frame 4×2 inch (door cost 4000)',
    premium: 'Teak wood door, teak frame 4×2 inch',
  },
  {
    category: 'Doors & Joinery',
    item: 'Bathroom doors',
    basic: 'PVC',
    standard: 'High density PVC door',
    premium: 'Waterproof flush door',
  },
  {
    category: 'Doors & Joinery',
    item: 'Windows',
    basic: 'Sal wood',
    standard: 'UPVC (white), basic MS grills with enamel paint',
    premium: 'Wooden (Ghana teak), MS grills with enamel paint',
  },
  {
    category: 'Doors & Joinery',
    item: 'Ventilators',
    basic: 'Wooden ventilator',
    standard: 'UPVC with louvre pinned glass',
    premium: 'UPVC louvre pinned glass with exhaust',
  },
  {
    category: 'Finishes',
    item: 'Staircase handrail (internal)',
    basic: 'MS handrail',
    standard: 'Stainless steel',
    premium: 'Wooden handrail with glass',
  },
  {
    category: 'Finishes',
    item: 'Staircase flooring (internal)',
    basic: 'Tiles',
    standard: 'Semi-polished granite Rs.100/sq.ft',
    premium: 'Semi-polished granite Rs.150/sq.ft',
  },
  {
    category: 'Finishes',
    item: 'Kitchen counter',
    basic: 'Granite Rs.80/sq.ft',
    standard: 'Granite Rs.120/sq.ft',
    premium: 'Granite Rs.180/sq.ft',
  },
];

export const DOCUMENTS_NEEDED = [
  'Sale deed of the land',
  'Patta / Chitta',
  'Encumbrance certificate (EC)',
  'Property tax receipt',
  'FMB sketch / layout copy',
  'Aadhaar and PAN card',
  'Income proof (for loan)',
  'Bank statements (for loan)',
];

export const FAQS = [
  {
    number: '01',
    question: 'How is the cost calculated?',
    answer:
      'It is based on the built-up area (sq.ft) and the package you choose. Ask us for a detailed estimate.',
  },
  {
    number: '02',
    question: 'Can I change the materials?',
    answer:
      'Tell us your preferred brands during discussion, and we will explain the change in cost.',
  },
  {
    number: '03',
    question: 'Do you help with a home loan?',
    answer:
      'Yes, we assist you with the loan process. Approval depends on the bank.',
  },
  {
    number: '04',
    question: 'Can you build as per Vastu?',
    answer: 'Yes, we plan the layout with Vastu principles in mind.',
  },
];

export const BLUEPRINT_CALLOUTS = [
  {
    id: 1,
    label: 'Reinforced RCC Frame',
    detail: 'Seismic-ready UltraTech / Ramco concrete columns, plinth beam & cured roof slabs.',
    cx: 215,
    cy: 225,
    tag: '+0.45m Plinth',
  },
  {
    id: 2,
    label: 'Double-Height Living & Glazing',
    detail: 'Floor-to-ceiling UPVC / Ghana teak glazed bays for sunlit natural cross-ventilation.',
    cx: 410,
    cy: 175,
    tag: '+3.60m First Floor',
  },
  {
    id: 3,
    label: 'Vertical Teak Louver Screen',
    detail: 'Architectural solar-shading timber fins paired with toughened glass balcony balustrades.',
    cx: 545,
    cy: 120,
    tag: '+6.80m Second Floor',
  },
  {
    id: 4,
    label: 'Cantilevered Terrace & Pergola',
    detail: 'Weather-shielded Apex Ultima exterior coating with insulated terrace slab.',
    cx: 360,
    cy: 62,
    tag: '+9.80m Parapet',
  },
];
