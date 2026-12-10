'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Check, Copy, MapPin, RotateCcw } from 'lucide-react'
import { businessInfo, services } from '@/lib/shubham-data'

interface QuoteSectionProps {
  selectedServiceId: string
  onServiceChange: (serviceId: string) => void
  selectionTrigger: number
}

interface QuoteSubmission {
  customerName: string
  contactInfo: string
  city: string
  serviceTitle: string
  material: string
  dimensions: string
  quantity: string
  notes: string
}

export default function QuoteSection({
  selectedServiceId,
  onServiceChange,
  selectionTrigger,
}: QuoteSectionProps) {
  const activeService =
    services.find((service) => service.id === selectedServiceId) ?? services[1]

  const [customerName, setCustomerName] = useState('')
  const [contactInfo, setContactInfo] = useState('')
  const [city, setCity] = useState('Mehsana, North Gujarat')
  const [material, setMaterial] = useState('')
  const [dimensions, setDimensions] = useState('')
  const [quantity, setQuantity] = useState('')
  const [notes, setNotes] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [submission, setSubmission] = useState<QuoteSubmission | null>(null)
  const [copied, setCopied] = useState(false)
  const [addressCopied, setAddressCopied] = useState(false)

  useEffect(() => {
    if (selectionTrigger > 0) {
      setSubmission(null)
      setCopied(false)
    }
  }, [selectionTrigger])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!customerName.trim() || !contactInfo.trim()) {
      setErrorMessage('Please enter your name or business name and a phone/email for callback.')
      return
    }

    setErrorMessage('')
    setSubmission({
      customerName: customerName.trim(),
      contactInfo: contactInfo.trim(),
      city: city.trim() || 'Mehsana, North Gujarat',
      serviceTitle: `${activeService.number}. ${activeService.title}`,
      material: material.trim() || activeService.materials,
      dimensions: dimensions.trim() || 'As per requirement',
      quantity: quantity.trim() || 'To be discussed',
      notes: notes.trim(),
    })
    setCopied(false)
  }

  const formatSummaryText = (data: QuoteSubmission) =>
    [
      `QUOTE ENQUIRY — ${businessInfo.name.toUpperCase()}`,
      `Service: ${data.serviceTitle}`,
      `Customer / Business: ${data.customerName}`,
      `Contact: ${data.contactInfo}`,
      `Location: ${data.city}`,
      `Material: ${data.material}`,
      `Dimensions / Size: ${data.dimensions}`,
      `Quantity: ${data.quantity}`,
      data.notes ? `Notes: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')

  const handleCopy = async () => {
    if (!submission) return
    try {
      await navigator.clipboard.writeText(formatSummaryText(submission))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const handleReset = () => {
    setSubmission(null)
    setCopied(false)
  }

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${businessInfo.name}, ${businessInfo.addressLines.join(' ')}`
      )
      setAddressCopied(true)
      setTimeout(() => setAddressCopied(false), 2500)
    } catch {
      setAddressCopied(false)
    }
  }

  const inputClassName =
    'w-full border-2 border-[rgb(231_14_2_/_32%)] bg-[#fff7e6] px-3.5 py-2.5 text-sm font-semibold text-foreground placeholder:font-normal placeholder:text-[rgb(231_14_2_/_55%)] focus:border-foreground focus:bg-background focus:outline-none'

  return (
    <section id="enquiry" className="bg-deep px-6 py-16 md:px-10 md:py-20 lg:px-16">
      <div className="mx-auto flex max-w-[1432px] flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold tracking-[0.08em]">
          <span>GET BEST PRICE · REQUEST A QUOTE · CONTACT US</span>
          <span>06 / CUSTOMER ENQUIRY &amp; LOCATION</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-7">
            <h2 className="text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.01em]">
              Let’s print
              <br />
              something bold.
            </h2>

            <p className="max-w-xl text-base font-semibold leading-relaxed md:text-lg">
              Looking for professional printing or advertising solutions? Contact Shubham Ads &amp;
              Prints with your printing requirements, material specifications, dimensions and
              quantity. Our team can assist you with pricing and service details.
            </p>

            <div className="grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex size-12 shrink-0 items-center justify-center rounded-sm bg-background p-1.5">
                  <Image
                    src="/shubham-mark.png"
                    alt="Shubham Ads & Prints emblem"
                    width={24}
                    height={38}
                    className="h-9 w-auto object-contain mix-blend-multiply"
                  />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em]">BUSINESS NAME</p>
                  <p className="font-display text-lg tracking-[0.01em]">{businessInfo.name}</p>
                  <p className="text-sm font-semibold opacity-95">{businessInfo.category}</p>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="font-mono text-[11px] font-bold tracking-[0.08em]">
                  NORTH GUJARAT POSITION
                </p>
                <p className="text-base font-bold leading-snug">{businessInfo.ranking}</p>
                <p className="text-sm font-semibold opacity-95">
                  Request a Quote / Get Best Price
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[var(--line)] pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0" size={18} />
                <div>
                  <p className="mb-1.5 font-mono text-[11px] font-bold tracking-[0.08em]">
                    MEHSANA OFFICE &amp; PRODUCTION HUB
                  </p>
                  <address className="not-italic text-sm font-semibold leading-relaxed md:text-base">
                    {businessInfo.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="border-2 border-background bg-background p-4 text-foreground">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--line)] pb-3 font-mono text-[11px] font-bold tracking-[0.06em]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block size-2 rounded-full bg-deep" aria-hidden="true" />
                    ROYAL COMPLEX · MEHSANA – 384002
                  </span>
                  <span>NORTH GUJARAT HUB</span>
                </div>

                <div className="my-3 grid gap-3 sm:grid-cols-3">
                  <div className="border border-[var(--line)] bg-[#fff7e6] p-3">
                    <p className="font-mono text-[10px] font-bold tracking-[0.06em] opacity-80">
                      OFFICE UNIT
                    </p>
                    <p className="mt-1 text-sm font-extrabold">Office No. 20/A</p>
                    <p className="text-xs font-semibold">Royal Complex</p>
                  </div>
                  <div className="border border-[var(--line)] bg-[#fff7e6] p-3">
                    <p className="font-mono text-[10px] font-bold tracking-[0.06em] opacity-80">
                      LANDMARKS
                    </p>
                    <p className="mt-1 text-sm font-extrabold">Near Old Dharam Cinema</p>
                    <p className="text-xs font-semibold">Opp. Patel Saw Mill</p>
                  </div>
                  <div className="border border-[var(--line)] bg-[#fff7e6] p-3">
                    <p className="font-mono text-[10px] font-bold tracking-[0.06em] opacity-80">
                      ROAD &amp; PIN
                    </p>
                    <p className="mt-1 text-sm font-extrabold">Gayatri Shaktipith Rd</p>
                    <p className="text-xs font-semibold">Mehsana – 384002</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={businessInfo.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-button-solid min-h-10 px-4 text-xs"
                  >
                    Open in Google Maps <ArrowUpRight size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="pill-button min-h-10 px-4 text-xs"
                  >
                    {addressCopied ? (
                      <>
                        Address Copied <Check size={14} />
                      </>
                    ) : (
                      <>
                        Copy Address <Copy size={14} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-2 border-background bg-background p-6 text-foreground md:p-8">
            {submission ? (
              <div className="flex flex-col gap-5" role="status" aria-live="polite">
                <div className="flex items-center justify-between border-b-2 border-[var(--line)] pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold tracking-[0.08em]">
                      ENQUIRY SPECIFICATION READY
                    </p>
                    <h3 className="mt-1 text-2xl tracking-[0.01em]">Quote brief prepared.</h3>
                  </div>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-deep text-background">
                    <Check size={18} />
                  </span>
                </div>

                <p className="text-sm font-semibold leading-relaxed">
                  Copy this specification sheet or bring it to our Royal Complex office in Mehsana
                  for immediate pricing and material guidance.
                </p>

                <dl className="grid gap-3 border-y-2 border-[var(--line)] py-4 text-sm font-bold sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">SERVICE</dt>
                    <dd className="mt-0.5 font-extrabold">{submission.serviceTitle}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">
                      CUSTOMER / BUSINESS
                    </dt>
                    <dd className="mt-0.5 font-extrabold">{submission.customerName}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">CONTACT</dt>
                    <dd className="mt-0.5">{submission.contactInfo}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">
                      CITY / REGION
                    </dt>
                    <dd className="mt-0.5">{submission.city}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">
                      DIMENSIONS / SIZE
                    </dt>
                    <dd className="mt-0.5">{submission.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">QUANTITY</dt>
                    <dd className="mt-0.5">{submission.quantity}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">MATERIAL</dt>
                    <dd className="mt-0.5">{submission.material}</dd>
                  </div>
                  {submission.notes && (
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[10px] font-bold tracking-[0.08em]">NOTES</dt>
                      <dd className="mt-0.5">{submission.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={handleCopy} className="pill-button-solid">
                    {copied ? (
                      <>
                        Copied Enquiry Slip <Check size={15} />
                      </>
                    ) : (
                      <>
                        Copy Enquiry Details <Copy size={15} />
                      </>
                    )}
                  </button>
                  <button type="button" onClick={handleReset} className="pill-button">
                    Edit / New Enquiry <RotateCcw size={15} />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                <div className="border-b-2 border-[var(--line)] pb-4">
                  <p className="font-mono text-[11px] font-bold tracking-[0.08em]">
                    REQUEST FOR PRICE · GET BEST QUOTE
                  </p>
                  <h3 className="mt-1 text-2xl tracking-[0.01em]">
                    Tell us what you need printed.
                  </h3>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="border-2 border-foreground bg-[#fff7e6] px-3.5 py-2.5 text-sm font-bold"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      YOUR NAME / BUSINESS *
                    </span>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Patel Enterprise"
                      className={inputClassName}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      PHONE / WHATSAPP / EMAIL *
                    </span>
                    <input
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Your callback number or email"
                      className={inputClassName}
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      SERVICE CATEGORY
                    </span>
                    <select
                      value={activeService.id}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className={inputClassName}
                    >
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.number}. {service.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      CITY / DELIVERY AREA
                    </span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mehsana, Unjha, Patan, Palanpur..."
                      className={inputClassName}
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      DIMENSIONS / SIZE
                    </span>
                    <input
                      type="text"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="e.g. 10×4 ft, A3, Custom Size"
                      className={inputClassName}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                      QUANTITY
                    </span>
                    <input
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g. 5 Banners, 1000 Labels"
                      className={inputClassName}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                    MATERIAL / FINISHING SPECIFICATION
                  </span>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder={activeService.materials}
                    className={inputClassName}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-[0.06em]">
                    PROJECT NOTES / ARTWORK STATUS
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention single/double side, UV gloss, binding format, thermal roll size, or if design support is needed."
                    className={inputClassName}
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-mono text-[11px] font-bold">
                    Selected: {activeService.specsHint}
                  </p>
                  <button type="submit" className="pill-button-solid">
                    Get Best Price <ArrowUpRight size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
