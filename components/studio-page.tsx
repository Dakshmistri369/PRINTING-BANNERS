'use client'

import { useCallback, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Box,
  CheckCircle2,
  Layers,
  MapPin,
  Menu,
  Printer,
  Search,
  X,
} from 'lucide-react'
import QuoteSection from '@/components/quote-section'
import ShubhamLogo from '@/components/shubham-logo'

const IntroBanner3D = dynamic(() => import('@/components/intro-banner-3d'), {
  ssr: false,
})
import {
  businessInfo,
  faqs,
  industriesServed,
  materialSpecs,
  northGujaratPillars,
  processSteps,
  serviceAreas,
  serviceCategories,
  services,
  showcaseItems,
  type ServiceCategoryId,
} from '@/lib/shubham-data'

function Divider() {
  return <div aria-hidden="true" className="h-[1.5px] w-full bg-[var(--line)]" />
}

export default function StudioPage() {
  const [showIntro, setShowIntro] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedServiceId, setSelectedServiceId] = useState<string>('flex-banner-printing')
  const [selectionTrigger, setSelectionTrigger] = useState(0)

  const closeMenu = () => setMenuOpen(false)
  const closeIntro = useCallback(() => setShowIntro(false), [])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredServices = services.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory
    if (!matchesCategory) return false
    if (!normalizedQuery) return true
    return (
      service.title.toLowerCase().includes(normalizedQuery) ||
      service.summary.toLowerCase().includes(normalizedQuery) ||
      service.materials.toLowerCase().includes(normalizedQuery) ||
      service.offerings.some((item) => item.toLowerCase().includes(normalizedQuery))
    )
  })

  const handleRequestPrice = (serviceId: string) => {
    setSelectedServiceId(serviceId)
    setSelectionTrigger((prev) => prev + 1)
    setMenuOpen(false)
    const enquiryEl = document.getElementById('enquiry')
    enquiryEl?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {showIntro && <IntroBanner3D onEnter={closeIntro} />}
      <main id="top" className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="bg-deep px-6 py-2.5 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1432px] flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold tracking-[0.08em] md:text-xs">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={12} aria-hidden="true" />
            ROYAL COMPLEX, GAYATRI SHAKTIPITH ROAD, MEHSANA – 384002
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Award size={13} aria-hidden="true" />
            RANKED #1 IN NORTH GUJARAT · BANNER &amp; COMMERCIAL PRINTING
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b-[1.5px] border-[var(--line)] bg-[#fdf0d5]/95 backdrop-blur-sm">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex min-h-20 w-full max-w-[1560px] items-center gap-4 px-6 md:px-10 xl:gap-6 xl:px-16"
        >
          <a
            href="#top"
            onClick={closeMenu}
            className="mr-auto shrink-0"
            aria-label="Shubham Ads & Prints home"
          >
            <ShubhamLogo size="lg" priority />
          </a>

          <div
            className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-[80px] z-20 flex-col gap-5 border-b-2 border-[var(--line)] bg-background px-6 py-6 text-sm lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 lg:border-none lg:bg-transparent lg:p-0 xl:gap-7`}
          >
            <a onClick={closeMenu} className="nav-link" href="#north-gujarat">
              North Gujarat #1
            </a>
            <a onClick={closeMenu} className="nav-link" href="#showcase">
              Print Showcase
            </a>
            <a onClick={closeMenu} className="nav-link" href="#services">
              Services (11)
            </a>
            <a onClick={closeMenu} className="nav-link" href="#materials">
              Materials
            </a>
            <a onClick={closeMenu} className="nav-link" href="#faq">
              FAQ
            </a>
            <a onClick={closeMenu} className="pill-button lg:hidden" href="#enquiry">
              Request a Quote <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              onClick={() => {
                closeMenu()
                setShowIntro(true)
              }}
              className="pill-button lg:hidden"
            >
              <Box size={15} /> Replay 3D Intro
            </button>
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={() => setShowIntro(true)}
              className="pill-button min-h-11 px-4 text-xs"
            >
              <Box size={14} /> 3D Intro
            </button>
            <a className="pill-button-solid" href="#enquiry">
              Get Best Price <ArrowUpRight size={15} />
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex size-11 items-center justify-center lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <section
        aria-labelledby="hero-title"
        className="mx-auto flex w-full max-w-[1560px] flex-col gap-8 px-6 py-10 md:px-10 md:py-14 lg:px-16"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 border-2 border-foreground bg-[#fff7e6] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.08em]">
              <Printer size={14} aria-hidden="true" />
              PRINTING SERVICES &amp; ADVERTISING AGENCY · MEHSANA
            </span>

            <h1
              id="hero-title"
              className="alfa-slab-one-regular text-[clamp(2.65rem,5.4vw,5.1rem)] leading-[1.02] tracking-[-0.01em]"
            >
              Bold Banners.
              <br />
              Sharp Print.
              <br />
              North Gujarat’s #1.
            </h1>

            <p className="max-w-2xl text-base font-semibold leading-relaxed md:text-xl">
              Shubham Ads &amp; Prints delivers outdoor flex hoardings, glossy A3 digital colour,
              advanced UV offset finishing, thermal barcode job works, and custom accounting
              registers for businesses across Mehsana and North Gujarat.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 border-y-2 border-[var(--line)] py-3 font-mono text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} aria-hidden="true" />
                Wide-Format Flex &amp; Hoardings
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} aria-hidden="true" />
                UV Offset &amp; Adhesive Stickers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} aria-hidden="true" />
                Barcodes &amp; Accounting Books
              </span>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3 pt-1">
              <a href="#enquiry" className="pill-button-solid">
                Request Best Price <ArrowUpRight size={15} />
              </a>
              <a href="#services" className="pill-button">
                Explore All 11 Services <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="flex flex-col border-2 border-foreground bg-[#fff7e6] p-3">
            <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] font-bold tracking-[0.08em]">
              <span>+ WIDE-FORMAT PRODUCTION FLOOR</span>
              <span>3200 MM FLEX &amp; UV LINES +</span>
            </div>

            <div className="relative overflow-hidden border-2 border-foreground">
              <Image
                src="/images/hero-print-press.jpg"
                alt="Shubham Ads & Prints wide-format flex banner printing machine printing red and cream outdoor vinyl"
                width={1200}
                height={675}
                priority
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-2.5 font-mono text-[11px] font-bold">
              <span>MEHSANA – 384002 · CUSTOM DIMENSIONS</span>
              <a
                href="#showcase"
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-75"
              >
                See Real Output <ArrowDown size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="north-gujarat" className="bg-deep px-6 py-14 md:px-10 md:py-16 lg:px-16">
        <div className="mx-auto flex max-w-[1432px] flex-col gap-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 font-mono text-xs font-bold tracking-[0.08em]">
                01 / NORTH GUJARAT’S #1 BANNER &amp; PRINT LEADER
              </p>
              <h2 className="text-3xl leading-[1.08] tracking-[-0.01em] md:text-5xl">
                First-ranked across North Gujarat for outdoor banners &amp; commercial printing.
              </h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-relaxed md:text-base">
              Serving businesses, retail showrooms, agro mandis, schools, and organizations from
              Mehsana across every major town in North Gujarat.
            </p>
          </div>

          <div className="grid gap-6 border-t-2 border-[var(--line)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {northGujaratPillars.map((pillar) => (
              <div key={pillar.label} className="flex flex-col gap-2">
                <span className="alfa-slab-one-regular text-4xl md:text-5xl">{pillar.metric}</span>
                <strong className="text-sm font-extrabold tracking-[0.01em]">{pillar.label}</strong>
                <p className="text-sm font-medium leading-relaxed opacity-95">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="showcase"
        className="mx-auto flex max-w-[1560px] flex-col gap-8 px-6 py-14 md:px-10 md:py-16 lg:px-16"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold tracking-[0.08em]">
              02 / REAL PRESS OUTPUT
            </p>
            <h2 className="text-3xl leading-[1.08] tracking-[-0.01em] md:text-[44px]">
              Built for streets, storefronts &amp; offices.
            </h2>
          </div>
          <p className="max-w-md text-sm font-semibold leading-relaxed md:text-base">
            From showroom flex fascias to UV-cured cards, adhesive stickers, and hardbound ledgers.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {showcaseItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-2 border-foreground bg-[#fff7e6] p-4"
            >
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden border-2 border-foreground">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={960}
                    height={720}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em]">{item.tag}</p>
                  <h3 className="text-xl leading-snug tracking-[0.01em] md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t-2 border-[var(--line)] pt-4">
                <p className="font-mono text-[11px] font-bold">{item.specs}</p>
                <button
                  type="button"
                  onClick={() => handleRequestPrice(item.serviceId)}
                  className="pill-button w-full justify-between text-xs"
                >
                  Request Price for Similar Job <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="services"
        className="mx-auto flex max-w-[1560px] flex-col gap-8 px-6 py-12 md:px-10 md:py-16 lg:px-16"
      >
        <Divider />

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-bold tracking-[0.08em]">
              03 / OUR SERVICES — ALL 11 PRINTING &amp; ADVERTISING DIVISIONS
            </p>
            <h2 className="max-w-3xl text-3xl leading-[1.08] tracking-[-0.01em] md:text-[44px]">
              Professional printing, advertising &amp; branding solutions.
            </h2>
            <p className="mt-3 max-w-2xl text-base font-semibold leading-relaxed">
              Filter by category or search by material/size, then click{' '}
              <strong className="font-extrabold">Request for Price</strong> on any service to
              pre-fill your quote enquiry.
            </p>
          </div>

          <label className="relative w-full max-w-sm">
            <span className="sr-only">Search services or materials</span>
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Flex, A3, UV, Barcode, Register..."
              className="w-full border-2 border-foreground bg-[#fff7e6] py-2.5 pl-10 pr-4 text-sm font-semibold text-foreground placeholder:font-normal placeholder:text-[rgb(231_14_2_/_55%)] focus:bg-background focus:outline-none"
            />
          </label>
        </div>

        <div role="group" aria-label="Filter printing services" className="flex flex-wrap gap-2.5">
          {serviceCategories.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={
                  isActive
                    ? 'pill-button-solid min-h-10 px-4 text-xs'
                    : 'pill-button min-h-10 px-4 text-xs'
                }
              >
                {category.label}
              </button>
            )
          })}
        </div>

        {filteredServices.length === 0 ? (
          <div className="border-2 border-foreground bg-[#fff7e6] p-8 text-center">
            <h3 className="text-xl">No matching printing service found.</h3>
            <p className="mt-2 text-sm font-semibold">
              Try clearing your search or select All Services (11) to view every division.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('all')
              }}
              className="pill-button mt-4 min-h-10 px-5 text-xs"
            >
              Show All 11 Services
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between gap-6 border-2 border-[var(--line)] bg-[#fff7e6] p-6 transition-colors hover:border-foreground md:p-7"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold tracking-[0.08em]">
                    <span>
                      {service.number} / {service.categoryLabel.toUpperCase()}
                    </span>
                    {service.featuredBadge && (
                      <span className="bg-deep px-2.5 py-1 text-[10px] font-bold text-background">
                        {service.featuredBadge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl leading-snug tracking-[0.01em] md:text-[27px]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold leading-relaxed md:text-base">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2 border-t-2 border-[var(--line)] pt-4">
                    {service.offerings.map((offering) => (
                      <li
                        key={offering}
                        className="border border-[var(--line)] bg-background px-3 py-1 text-xs font-bold"
                      >
                        {offering}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 border-t-2 border-[var(--line)] pt-4">
                  <div className="flex flex-col gap-1 text-xs font-semibold leading-relaxed md:text-sm">
                    <p>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                        Materials:{' '}
                      </span>
                      {service.materials}
                    </p>
                    <p className="font-mono text-[11px] font-bold">
                      <Layers size={12} className="mr-1.5 inline-block -translate-y-px" />
                      {service.specsHint}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                      Enquiry: {service.enquiryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRequestPrice(service.id)}
                      className="pill-button min-h-10 px-4 text-xs font-bold"
                    >
                      {service.enquiryLabel} <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="materials" className="bg-deep px-6 py-14 md:px-10 md:py-16 lg:px-16">
        <div className="mx-auto flex max-w-[1432px] flex-col gap-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-xs font-bold tracking-[0.08em]">
                04 / MATERIALS, PROCESS &amp; NORTH GUJARAT COVERAGE
              </p>
              <h2 className="text-3xl leading-[1.08] tracking-[-0.01em] md:text-[44px]">
                Right stock. Crisp ink. Timely dispatch.
              </h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-relaxed md:text-base">
              Choose the exact paper, flex, thermal roll, adhesive, or ledger board for your job.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {materialSpecs.map((spec) => (
              <article
                key={spec.code}
                className="flex flex-col gap-2.5 border-2 border-[var(--line)] p-5"
              >
                <p className="font-mono text-[11px] font-bold tracking-[0.08em]">{spec.code}</p>
                <h3 className="text-xl leading-snug tracking-[0.01em]">{spec.name}</h3>
                <p className="text-sm font-medium leading-relaxed opacity-95">{spec.usedFor}</p>
                <p className="mt-auto border-t border-[var(--line)] pt-2.5 font-mono text-[11px] font-bold">
                  {spec.finishOptions}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-8 border-t-2 border-[var(--line)] pt-10 md:grid-cols-3 md:gap-10">
            {processSteps.map((step) => (
              <article key={step.number} className="flex flex-col gap-3">
                <p className="font-mono text-xs font-bold">{step.number}</p>
                <h3 className="text-xl tracking-[0.01em] md:text-2xl">{step.title}</h3>
                <p className="text-sm font-medium leading-relaxed opacity-95">{step.detail}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-8 border-t-2 border-[var(--line)] pt-8 md:grid-cols-2">
            <div>
              <p className="mb-3 font-mono text-xs font-bold tracking-[0.06em]">
                NORTH GUJARAT COVERAGE FROM MEHSANA
              </p>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((city) => (
                  <span
                    key={city}
                    className="border border-[var(--line)] px-3 py-1 font-mono text-xs font-bold"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs font-bold tracking-[0.06em]">
                INDUSTRIES WE SUPPORT
              </p>
              <div className="flex flex-wrap gap-2">
                {industriesServed.map((industry) => (
                  <span
                    key={industry}
                    className="border border-[var(--line)] px-3 py-1 text-xs font-bold"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="mx-auto flex max-w-[1560px] flex-col gap-9 px-6 py-14 md:px-10 md:py-16 lg:px-16"
      >
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.5fr] md:gap-16">
          <div>
            <p className="mb-4 font-mono text-xs font-bold tracking-[0.08em]">05 / GOOD TO KNOW</p>
            <h2 className="max-w-sm text-3xl leading-[1.08] tracking-[-0.01em] md:text-[42px]">
              Answers before you print.
            </h2>
            <p className="mt-4 max-w-sm text-sm font-semibold leading-relaxed md:text-base">
              Quick details on custom sizes, materials, North Gujarat reach, and how to get the
              best print quote.
            </p>
          </div>

          <div className="flex flex-col">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-t-2 border-[var(--line)] py-5">
                <button
                  type="button"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 text-left"
                >
                  <span className="alfa-slab-one-regular text-lg leading-snug md:text-[21px]">
                    {faq.question}
                  </span>
                  <span aria-hidden="true" className="text-2xl font-bold">
                    {openFaq === index ? '−' : '+'}
                  </span>
                </button>
                {openFaq === index && (
                  <p className="pt-3 pr-8 text-sm font-semibold leading-relaxed md:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
            <Divider />
          </div>
        </div>
      </section>

      <QuoteSection
        selectedServiceId={selectedServiceId}
        onServiceChange={setSelectedServiceId}
        selectionTrigger={selectionTrigger}
      />

      <footer className="mx-auto flex max-w-[1560px] flex-col gap-5 px-6 py-8 md:px-10 lg:flex-row lg:items-center lg:gap-8 lg:px-16">
        <a href="#top" className="shrink-0" aria-label="Back to top — Shubham Ads & Prints">
          <ShubhamLogo size="md" />
        </a>

        <p className="mr-auto font-mono text-[10px] font-bold leading-relaxed md:text-[11px]">
          © 2026 {businessInfo.name} · Office No. 20/A, Royal Complex, Near Old Dharam Cinema,
          Gayatri Shaktipith Road, Mehsana – 384002, Gujarat
        </p>

        <div className="flex shrink-0 flex-wrap items-center gap-5 whitespace-nowrap font-mono text-xs font-bold">
          <a className="nav-link" href="#showcase">
            Showcase
          </a>
          <a className="nav-link" href="#services">
            Services
          </a>
          <a className="nav-link" href="#enquiry">
            Request Quote
          </a>
          <a
            className="nav-link inline-flex items-center gap-1"
            href={businessInfo.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={12} /> Maps ↗
          </a>
          <button
            type="button"
            onClick={() => setShowIntro(true)}
            className="nav-link inline-flex cursor-pointer items-center gap-1"
          >
            <Box size={12} /> Replay 3D Intro
          </button>
          <a className="nav-link" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
    </>
  )
}
