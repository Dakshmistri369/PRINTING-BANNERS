import Image from 'next/image'

interface ShubhamLogoProps {
  size?: 'md' | 'lg'
  priority?: boolean
}

export default function ShubhamLogo({ size = 'lg', priority = false }: ShubhamLogoProps) {
  const iconSizeClass = size === 'lg' ? 'h-10 w-auto md:h-12' : 'h-9 w-auto'
  const wordmarkClass =
    size === 'lg'
      ? 'alfa-slab-one-regular text-[21px] leading-[0.95] tracking-[0.01em] md:text-[26px]'
      : 'alfa-slab-one-regular text-[19px] leading-[0.95] tracking-[0.01em] md:text-[23px]'

  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap leading-none">
      <Image
        src="/shubham-mark.png"
        alt="Shubham Ads & Prints logo"
        width={29}
        height={45}
        priority={priority}
        className={`${iconSizeClass} shrink-0 object-contain mix-blend-multiply`}
      />
      <span className="flex flex-col gap-1">
        <span className={wordmarkClass}>SHUBHAM</span>
        <span className="font-mono text-[10px] font-bold leading-none tracking-[0.18em] md:text-[11px]">
          ADS &amp; PRINTS
        </span>
      </span>
    </span>
  )
}
