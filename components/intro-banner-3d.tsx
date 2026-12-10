'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ShubhamLogo from '@/components/shubham-logo'
import {
  createBannerIntroScene,
  type BannerIntroSceneController,
} from '@/lib/three/banner-scene'

interface IntroBanner3DProps {
  onEnter: () => void
}

export default function IntroBanner3D({ onEnter }: IntroBanner3DProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const onEnterRef = useRef(onEnter)
  const [webglUnavailable, setWebglUnavailable] = useState(false)

  useEffect(() => {
    onEnterRef.current = onEnter
  }, [onEnter])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEnterRef.current()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const container = stageRef.current
    if (!container) return

    let controller: BannerIntroSceneController | null = null
    try {
      controller = createBannerIntroScene(container, () => onEnterRef.current())
    } catch {
      setWebglUnavailable(true)
    }

    return () => {
      controller?.dispose()
    }
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shubham Ads & Prints — Touch the 3D banner to enter website"
      className="fixed inset-0 z-50 flex flex-col bg-background text-foreground"
    >
      <header className="flex items-center justify-between px-6 py-4 md:px-10 lg:px-16">
        <ShubhamLogo size="md" priority />
        <p className="font-mono text-[11px] font-bold tracking-[0.08em]">
          TOUCH BANNER TO ENTER
        </p>
      </header>

      <div className="relative flex-1 overflow-hidden">
        {webglUnavailable ? (
          <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
            <button
              type="button"
              onClick={onEnter}
              className="group flex cursor-pointer flex-col items-center gap-4 border-4 border-foreground bg-[#fff7e6] p-8 transition-transform hover:scale-[1.02]"
            >
              <span className="font-mono text-xs font-bold tracking-[0.08em]">
                NORTH GUJARAT’S #1 BANNER &amp; COMMERCIAL PRINTING
              </span>
              <h2 className="alfa-slab-one-regular text-3xl md:text-5xl">
                SHUBHAM ADS &amp; PRINTS
              </h2>
              <span className="pill-button-solid mt-2">
                Open Website <ArrowRight size={16} />
              </span>
            </button>
          </div>
        ) : (
          <div
            ref={stageRef}
            aria-label="3D scene: character attaching Shubham Ads & Prints banner — touch banner to open website"
            className="h-full w-full select-none touch-none"
          />
        )}
      </div>
    </div>
  )
}
