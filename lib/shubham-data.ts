export type ServiceCategoryId =
  | 'all'
  | 'banners-media'
  | 'digital-uv'
  | 'labels-stickers'
  | 'accounting-office'

export interface ServiceItem {
  number: string
  id: string
  category: Exclude<ServiceCategoryId, 'all'>
  categoryLabel: string
  title: string
  summary: string
  offerings: string[]
  materials: string
  specsHint: string
  enquiryLabel: string
  featuredBadge?: string
}

export interface ShowcaseItem {
  id: string
  serviceId: string
  tag: string
  title: string
  image: string
  imageAlt: string
  specs: string
  description: string
}

export interface MaterialSpec {
  code: string
  name: string
  usedFor: string
  finishOptions: string
}

export const serviceCategories: { id: ServiceCategoryId; label: string }[] = [
  { id: 'all', label: 'All Services (11)' },
  { id: 'banners-media', label: 'Banners & Advertising' },
  { id: 'digital-uv', label: 'Digital & UV Print' },
  { id: 'labels-stickers', label: 'Barcodes & Adhesives' },
  { id: 'accounting-office', label: 'Accounting & Registers' },
]

export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'outdoor-banners',
    serviceId: 'flex-banner-printing',
    tag: '01 · #1 IN NORTH GUJARAT',
    title: 'Outdoor Flex & Storefront Hoardings',
    image: '/images/showcase-banners.jpg',
    imageAlt:
      'Red and cream commercial retail storefront flex banners and outdoor street hoarding in Gujarat',
    specs: 'Star & Frontlit Flex · Custom Width × Height (ft)',
    description:
      'High-impact retail fascias, highway hoardings, and promotional street banners engineered for maximum legibility and weather endurance.',
  },
  {
    id: 'uv-stickers-barcodes',
    serviceId: 'advanced-uv-offset',
    tag: '02 · UV, DIGITAL & BARCODES',
    title: 'UV Offset, Glossy A3, Stickers & Barcodes',
    image: '/images/showcase-uv-stickers.jpg',
    imageAlt:
      'Glossy A3 brochures, spot-UV coated business cards, adhesive sticker sheets, and thermal barcode rolls',
    specs: 'Glossy Paper · Spot UV · Adhesive Stock · Thermal Rolls',
    description:
      'Tactile spot-UV finishing, sharp A3 digital colour prints, strong-tack adhesive sticker sheets, and scannable thermal barcode rolls.',
  },
  {
    id: 'accounting-registers',
    serviceId: 'account-register-offset',
    tag: '03 · OFFSET COMMERCIAL STATIONERY',
    title: 'Account Books, Registers & Office Forms',
    image: '/images/showcase-registers.jpg',
    imageAlt:
      'Hardbound custom account registers, open ruled ledger book, and carbonless invoice pad',
    specs: 'Ruled Ledger Sheets · Hardbound Spines · Custom Numbering',
    description:
      'Precision-ruled account books, offset registers, journals, and multi-copy business documents built for daily commercial bookkeeping.',
  },
]

export const materialSpecs: MaterialSpec[] = [
  {
    code: 'MAT 01',
    name: 'Glossy & Digital Printing Papers',
    usedFor: 'A3 colour prints, flyers, catalogues, inserts & custom-size digital prints.',
    finishOptions: '130–350 GSM Glossy, Matte Coated & High-Brightness Digital Stock',
  },
  {
    code: 'MAT 02',
    name: 'Outdoor & Promotional Flex Media',
    usedFor: 'Shopfront banners, event backdrops, hoardings & outdoor advertising campaigns.',
    finishOptions: 'Normal Flex, Star Heavy Flex, Backlit Flex & Eyelet / Frame Finishing',
  },
  {
    code: 'MAT 03',
    name: 'Thermal Paper & Barcode Labels',
    usedFor: 'Retail price tags, textile/spice mandi barcodes, pharmacy & carton labels.',
    finishOptions: 'Direct Thermal Rolls, Thermal Transfer & Custom Die-Cut Label Stock',
  },
  {
    code: 'MAT 04',
    name: 'Adhesive & Sticker Paper Stock',
    usedFor: 'Product packaging stickers, jar labels, brand seals & promotional decals.',
    finishOptions: 'Chromo Glossy Adhesive, Matte Sticker Paper & Custom Sheet Sizing',
  },
  {
    code: 'MAT 05',
    name: 'UV-Cured Offset & Art Boards',
    usedFor: 'Luxury business cards, packaging sleeves, folders & high-durability prints.',
    finishOptions: 'Full UV Gloss, Spot UV Highlight & Scuff-Resistant Cured Ink',
  },
  {
    code: 'MAT 06',
    name: 'Offset Ledger & Office Papers',
    usedFor: 'Account books, account registers, accounting journals & office documents.',
    finishOptions: 'Smooth Ledger Sheets, Bond, Maplitho & Section-Sewn Hardbound Covers',
  },
]

export const services: ServiceItem[] = [
  {
    number: '01',
    id: 'digital-printing',
    category: 'digital-uv',
    categoryLabel: 'Digital & UV',
    title: 'Digital Printing Services',
    summary:
      'High-definition short-run and bulk colour prints with sharp typography and vibrant saturation for flyers, brochures, menus, and promotional handouts.',
    offerings: [
      'Digital Paper Printing',
      'Glossy Paper Printing',
      'A3 Size Printing',
      'Custom Size Printing',
      'Colour Digital Printing',
    ],
    materials: 'Glossy Paper and other available printing papers.',
    specsHint: 'A3 / A4 / Custom Sheet · 130–350 GSM Glossy & Matte',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '02',
    id: 'flex-banner-printing',
    category: 'banners-media',
    categoryLabel: 'Flagship · North Gujarat #1',
    featuredBadge: '#1 IN NORTH GUJARAT',
    title: 'Flex & Banner Printing',
    summary:
      'North Gujarat’s top-ranked wide-format banner production engineered for high-visibility storefronts, hoardings, rallies, and outdoor campaigns.',
    offerings: [
      'Flex Banner Printing',
      'Advertising Banner Printing',
      'Promotional Banner Printing',
      'Custom Size Flex Printing',
      'Outdoor Advertising Banners',
    ],
    materials: 'Normal Flex, Star/Heavy Outdoor Flex, Backlit & Custom Roll Widths.',
    specsHint: 'Custom Dimensions (ft × ft) · Weather-Resistant Outdoor Inks',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '03',
    id: 'barcode-printing',
    category: 'labels-stickers',
    categoryLabel: 'Labels & Coding',
    title: 'Barcode Printing Job Works',
    summary:
      'Scannable, smudge-resistant barcode and product labels for retail stores, textile units, spice mandis, warehouses, and pharmacies.',
    offerings: [
      'Barcode Printing',
      'Thermal Paper Printing',
      'Label Printing',
      'Barcode Label Jobs',
      'Custom Barcode Printing Requirements',
    ],
    materials: 'Thermal Paper, Labels and other available materials.',
    specsHint: 'Roll / Sheet Labels · Custom Dimensions & Variable Data',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '04',
    id: 'account-book-printing',
    category: 'accounting-office',
    categoryLabel: 'Accounting Print',
    title: 'Account Book Printing Services',
    summary:
      'Durable, cleanly ruled account books tailored to your firm’s ledger layout, branding, and daily bookkeeping workflow.',
    offerings: [
      'Account Book Printing',
      'Business Account Books',
      'Custom Account Book Printing',
    ],
    materials: 'High-opacity writing & ledger paper with durable commercial binding.',
    specsHint: 'Custom Page Counts · Numbering & Firm Header Branding',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '05',
    id: 'account-register-offset',
    category: 'accounting-office',
    categoryLabel: 'Offset Production',
    title: 'Account Register Offset Production',
    summary:
      'Crisp, high-volume offset register production built for smooth pen glide, crisp column ruling, and long-term archival strength.',
    offerings: [
      'Account Register Printing',
      'Offset Register Production',
      'Custom Register Printing',
    ],
    materials: 'Offset ledger sheets with reinforced hardbound or section-sewn covers.',
    specsHint: 'Bulk & Repeat Runs · Custom Column Layouts',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '06',
    id: 'accounting-document-printing',
    category: 'accounting-office',
    categoryLabel: 'Office & Billing',
    title: 'Accounting Document Printing',
    summary:
      'Clean, accurate business forms, vouchers, challans, invoices, and office stationery printed for effortless daily operations.',
    offerings: [
      'Accounting Documents',
      'Business Documents',
      'Office Document Printing',
    ],
    materials: 'Standard Bond, Maplitho, Carbonless NCR & Custom Office Papers.',
    specsHint: 'Perforation, Serial Numbering & Multi-Copy Sets',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '07',
    id: 'accounting-journal-offset',
    category: 'accounting-office',
    categoryLabel: 'Offset Production',
    title: 'Accounting Journal Offset Printing',
    summary:
      'Precision offset journal books printed with tight registration, custom column formats, and strong spine construction.',
    offerings: [
      'Accounting Journal Printing',
      'Offset Journal Printing',
      'Custom Journal Printing',
    ],
    materials: 'Smooth high-grade offset paper with custom cover stock.',
    specsHint: 'Custom Ruling · Numbered Pages & Firm Imprinting',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '08',
    id: 'adhesive-paper-offset',
    category: 'labels-stickers',
    categoryLabel: 'Stickers & Packaging',
    title: 'Adhesive Paper Offset Printing',
    summary:
      'Strong-tack adhesive labels and brand stickers printed via offset for sharp micro-text, vibrant product branding, and clean peel.',
    offerings: [
      'Adhesive Paper Printing',
      'Sticker Paper Printing',
      'Custom Adhesive Printing',
    ],
    materials: 'Coated & Uncoated Adhesive Paper, Chromo Sticker Stock & Custom Cuts.',
    specsHint: 'Custom Sticker Shapes & Sheet Formats',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '09',
    id: 'advanced-uv-offset',
    category: 'digital-uv',
    categoryLabel: 'Premium Finishing',
    title: 'Advanced UV Offset Printing',
    summary:
      'Instant-cured UV offset printing delivering superior ink density, scratch resistance, and luxury tactile contrast on premium prints.',
    offerings: [
      'UV Offset Printing',
      'Premium Print Finishing',
      'Custom UV Printing Jobs',
    ],
    materials: 'Art Card, Coated Board, Packaging Stock & Specialty Substrates.',
    specsHint: 'High-Gloss / Matte / Spot UV Effect · Scuff-Resistant Finish',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '10',
    id: 'advanced-uv-printing',
    category: 'digital-uv',
    categoryLabel: 'UV Specialty',
    title: 'Advanced UV Printing Solutions',
    summary:
      'Specialized UV curing workflows for vivid colour pop, fast curing turnaround, and demanding commercial print applications.',
    offerings: [
      'UV Printing Solutions',
      'Custom UV Print Jobs',
      'Professional UV Printing',
    ],
    materials: 'Commercial cards, promotional sleeves, custom sheets & UV-ready media.',
    specsHint: 'Custom Dimensions · Crisp Detail & High Durability',
    enquiryLabel: 'Request for Price',
  },
  {
    number: '11',
    id: 'advertising-media-services',
    category: 'banners-media',
    categoryLabel: 'Brand & Outdoor',
    title: 'Advertising & Media Services',
    summary:
      'End-to-end promotional campaign production connecting outdoor hoardings, shopfront branding, and local market outreach across North Gujarat.',
    offerings: [
      'Advertising Solutions',
      'Promotional Advertising Materials',
      'Business Advertising Support',
      'Outdoor Advertising Solutions',
    ],
    materials: 'Outdoor Flex, Standees, Posters, Stickers & Promotional Print Media.',
    specsHint: 'Campaign Planning · Multi-Format Print Coordination',
    enquiryLabel: 'Request for Price',
  },
]

export const northGujaratPillars = [
  {
    metric: '#1',
    label: 'North Gujarat Banner Rank',
    detail: 'First-ranked banner printer trusted across Mehsana and neighbouring districts.',
  },
  {
    metric: '11',
    label: 'Print & Media Divisions',
    detail: 'Wide-format flex, digital A3, UV offset, thermal barcodes, and accounting books.',
  },
  {
    metric: '100%',
    label: 'Custom Size & Stock',
    detail: 'Exact width × height cuts, GSM choices, adhesive stocks, and durable bindings.',
  },
  {
    metric: '384002',
    label: 'Mehsana Production Hub',
    detail: 'Office No. 20/A, Royal Complex, Gayatri Shaktipith Road, Mehsana.',
  },
]

export const processSteps = [
  {
    number: '01 / SPECIFY',
    title: 'Share size, stock & quantity.',
    detail:
      'Send your dimensions, material preference (flex, glossy paper, thermal barcode roll, adhesive sticker, UV stock, or ledger format), and print quantity.',
  },
  {
    number: '02 / PRODUCE',
    title: 'Calibrated press & finishing.',
    detail:
      'We prepare print-ready proofs and run your job across wide-format flex plotters, digital colour presses, barcode units, or UV offset lines.',
  },
  {
    number: '03 / DELIVER',
    title: 'On-time across North Gujarat.',
    detail:
      'Every order is inspected for colour consistency, clean trimming, and sturdy binding—ready for pickup at Royal Complex or regional dispatch.',
  },
]

export const serviceAreas = [
  'Mehsana',
  'Unjha',
  'Visnagar',
  'Patan',
  'Sidhpur',
  'Palanpur',
  'Vijapur',
  'Kadi',
  'Kalol',
  'Himmatnagar',
  'Gandhinagar',
]

export const industriesServed = [
  'Retail Showrooms & Jewellery',
  'Agro, Dairy & Spice Mandis',
  'Manufacturing & Warehousing',
  'Real Estate & Infrastructure',
  'Hospitals, Clinics & Pharmacies',
  'Schools, Colleges & Coaching',
]

export const faqs = [
  {
    question: 'Why is Shubham Ads & Prints ranked #1 for banner printing in North Gujarat?',
    answer:
      'We combine wide-format colour precision, durable outdoor flex materials, custom sizing without wastage, and dependable turnaround from our Mehsana hub—making us the preferred banner and advertising print partner for businesses across North Gujarat.',
  },
  {
    question: 'How do I request the best price for a custom print or bulk order?',
    answer:
      'Click "Request for Price" on any of our 11 services or use the quote builder below. Share your required service, material, dimensions (for example, flex width × height in feet or A3/custom sheet sizes), and quantity, and we will prepare a clear price quote.',
  },
  {
    question: 'Which areas outside Mehsana do you serve?',
    answer:
      'Alongside Mehsana (384002), we regularly serve businesses, institutions, and agencies across Unjha, Visnagar, Patan, Sidhpur, Palanpur, Vijapur, Kadi, Kalol, Himmatnagar, and Gandhinagar.',
  },
  {
    question: 'Do you handle custom accounting books, registers, and barcode label jobs?',
    answer:
      'Yes. We produce custom-ruled account books, offset account registers, accounting journals, office documents, thermal barcode labels, and adhesive sticker sheets tailored to your exact column format, numbering, and brand details.',
  },
  {
    question: 'What print files or specifications should I have ready before ordering?',
    answer:
      'High-resolution PDF, CDR, AI, or print-ready artwork with exact dimensions works best. If you only have rough text, a sample register, or size measurements, visit our Royal Complex office or submit your details in the quote form and our team will guide you.',
  },
]

export const businessInfo = {
  name: 'Shubham Ads & Prints',
  category: 'Printing Services & Advertising Agency',
  ranking: '#1 Banner Printing & Commercial Print Partner in North Gujarat',
  addressLines: [
    'Office No. 20/A, Royal Complex,',
    'Near Old Dharam Cinema,',
    'Opposite Patel Saw Mill,',
    'Gayatri Shaktipith Road,',
    'Mehsana – 384002,',
    'Gujarat, India.',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Royal+Complex+Gayatri+Shaktipith+Road+Mehsana+384002+Gujarat+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Royal%20Complex%2C%20Gayatri%20Shaktipith%20Road%2C%20Mehsana%20384002%2C%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed',
}
