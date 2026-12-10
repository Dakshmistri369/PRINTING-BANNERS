'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Box, RotateCcw, Sparkles, Wind } from 'lucide-react'
import ShubhamLogo from '@/components/shubham-logo'
import {
  createBannerIntroScene,
  type BannerIntroSceneController,
  type IntroPhase,
} from '@/lib/three/banner-scene'

interface IntroBanner3DProps {
  onEnter: () => void
}

const phaseCopy: Record<IntroPhase, string> = {
  walking: 'Bringing SHUBHAM ADS & PRINTS flex banner to the stand...',
  attaching: 'Attaching banner grommets onto the 3D hoarding frame...',
  attached: 'Banner attached! Drag scene to rotate 3D · Click banner to wave',
}

export default function IntroBanner3D({ onEnter }: IntroBanner3DProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const controllerRef = useRef<BannerIntroSceneController | null>(null)
  const [phase, setPhase] = useState<IntroPhase>('walking')
  const [webglUnavailable, setWebglUnavailable] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEnter()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onEnter])

  useEffect(() => {
    const container = stageRef.current
    if (!container) return

    let controller: BannerIntroSceneController | null = null
    try {
      controller = createBannerIntroScene(container, setPhase)
      controllerRef.current = controller
    } catch {
      setWebglUnavailable(true)
    }

    return () => {
      controllerRef.current = null
      controller?.dispose()
    }
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Banner Introduction — Shubham Ads & Prints"
      className="fixed inset-0 z-50 flex flex-col bg-background text-foreground"
    >
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--line)] px-6 py-4 md:px-10 lg:px-16">
        <ShubhamLogo size="md" priority />

        <div className="hidden items-center gap-2 border-2 border-[var(--line)] bg-[#fff7e6] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.06em] md:inline-flex">
          <span
            aria-hidden="true"
            className={`inline-block size-2 rounded-full bg-deep ${
              phase !== 'attached' ? 'animate-pulse' : ''
            }`}
          />
          <span>{phaseCopy[phase]}</span>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="pill-button min-h-10 px-4 text-xs"
        >
          Skip Intro <ArrowRight size={14} />
        </button>
      </header>

      <div className="relative flex-1 overflow-hidden">
        {webglUnavailable ? (
          <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-full border-2 border-foreground bg-[#fff7e6]">
              <Box size={26} />
            </span>
            <h2 className="alfa-slab-one-regular text-3xl md:text-4xl">
              SHUBHAM ADS &amp; PRINTS
            </h2>
            <p className="text-base font-semibold">
              North Gujarat’s #1 Banner &amp; Commercial Printing Studio — Mehsana – 384002.
            </p>
            <button type="button" onClick={onEnter} className="pill-button-solid">
              Enter Website <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div
            ref={stageRef}
            aria-label="3D stage: character attaching Shubham Ads & Prints banner"
            className="h-full w-full cursor-grab select-none touch-none active:cursor-grabbing"
          />
        )}

        {!webglUnavailable && (
          <div className="pointer-events-none absolute left-6 top-4 md:hidden">
            <span className="inline-flex items-center gap-2 border-2 border-[var(--line)] bg-[#fff7e6]/95 px-3 py-1 font-mono text-[10px] font-bold">
              <Sparkles size={12} />
              {phase === 'attached' ? 'Drag 3D · Tap Banner' : 'Attaching Banner...'}
            </span>
          </div>
        )}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--line)] bg-[#fff7e6] px-6 py-4 md:px-10 lg:px-16">
        <div className="flex flex-wrap items-center gap-3">
          {!webglUnavailable && (
            <>
              <button
                type="button"
                onClick={() => controllerRef.current?.replay()}
                className="pill-button min-h-11 px-4 text-xs"
              >
                <RotateCcw size={14} /> Replay Attach
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.triggerWave()}
                className="pill-button min-h-11 px-4 text-xs"
              >
                <Wind size={14} /> Wave Banner
              </button>
            </>
          )}
          <span className="hidden font-mono text-[11px] font-bold opacity-85 lg:inline">
            THREE.JS INTERACTIVE 3D · DRAG TO ORBIT · MEHSANA – 384002
          </span>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="pill-button-solid min-h-12 px-6 text-sm"
        >
          Enter Website <ArrowRight size={16} />
        </button>
      </footer>
    </div>
  )
}
