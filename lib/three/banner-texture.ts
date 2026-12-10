import * as THREE from 'three'

export interface BannerTextureHandle {
  texture: THREE.CanvasTexture
  dispose: () => void
}

const BRAND_CREAM = '#fdf0d5'
const BRAND_RED = '#e70e02'
const BRAND_DARK_RED = '#b80901'

function drawBannerCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  logoImg: HTMLImageElement | null
) {
  // Base warm cream flex surface
  ctx.fillStyle = BRAND_CREAM
  ctx.fillRect(0, 0, width, height)

  // Outer red border hem
  const border = 28
  ctx.strokeStyle = BRAND_RED
  ctx.lineWidth = border
  ctx.strokeRect(border / 2, border / 2, width - border, height - border)

  // Top header ribbon
  const topRibbonH = 92
  ctx.fillStyle = BRAND_RED
  ctx.fillRect(border, border, width - border * 2, topRibbonH)

  ctx.fillStyle = BRAND_CREAM
  ctx.font = '700 30px "Geist Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(
    'NORTH GUJARAT’S #1 BANNER & COMMERCIAL PRINTING',
    width / 2,
    border + topRibbonH / 2
  )

  // Bottom footer bar
  const bottomRibbonH = 88
  const bottomY = height - border - bottomRibbonH
  ctx.fillStyle = BRAND_RED
  ctx.fillRect(border, bottomY, width - border * 2, bottomRibbonH)

  ctx.fillStyle = BRAND_CREAM
  ctx.font = '700 28px "Geist Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(
    'FLEX BANNERS  ·  UV OFFSET  ·  DIGITAL A3  ·  BARCODES  ·  MEHSANA – 384002',
    width / 2,
    bottomY + bottomRibbonH / 2
  )

  // Inner subtle grid framing
  const innerTop = border + topRibbonH + 24
  const innerBottom = bottomY - 24
  const innerH = innerBottom - innerTop

  // Left logo emblem box
  const logoBoxX = border + 74
  const logoBoxW = 240
  const logoCenterY = innerTop + innerH / 2

  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    const targetH = 310
    const targetW = (logoImg.naturalWidth / logoImg.naturalHeight) * targetH
    const drawX = logoBoxX + (logoBoxW - targetW) / 2
    const drawY = logoCenterY - targetH / 2

    ctx.save()
    ctx.globalCompositeOperation = 'multiply'
    ctx.drawImage(logoImg, drawX, drawY, targetW, targetH)
    ctx.restore()
  } else {
    // Fallback stylized S emblem before image loads
    ctx.fillStyle = BRAND_RED
    ctx.font = '400 230px "Alfa Slab One", serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('S', logoBoxX + logoBoxW / 2, logoCenterY + 10)
  }

  // Vertical separator rule
  const sepX = logoBoxX + logoBoxW + 46
  ctx.strokeStyle = 'rgba(231, 14, 2, 0.28)'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(sepX, innerTop + 36)
  ctx.lineTo(sepX, innerBottom - 36)
  ctx.stroke()

  // Main brand wordmark in Alfa Slab One
  const textX = sepX + 58
  ctx.fillStyle = BRAND_RED
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '400 154px "Alfa Slab One", Georgia, serif'
  ctx.fillText('SHUBHAM', textX, logoCenterY + 8)

  // Subtitle
  ctx.fillStyle = BRAND_DARK_RED
  ctx.font = '700 54px "Geist Mono", monospace'
  ctx.fillText('ADS & PRINTS', textX + 4, logoCenterY + 82)

  // Tagline pill
  const pillY = logoCenterY + 114
  ctx.fillStyle = BRAND_RED
  ctx.fillRect(textX + 4, pillY, 635, 52)
  ctx.fillStyle = BRAND_CREAM
  ctx.font = '700 25px "Geist Mono", monospace'
  ctx.textBaseline = 'middle'
  ctx.fillText('OFFICE NO. 20/A, ROYAL COMPLEX · MEHSANA', textX + 26, pillY + 26)

  // 4 metallic brass grommet rings in flex corners
  const grommetPositions = [
    [border + 34, border + 34],
    [width - border - 34, border + 34],
    [border + 34, height - border - 34],
    [width - border - 34, height - border - 34],
  ]
  for (const [gx, gy] of grommetPositions) {
    ctx.beginPath()
    ctx.arc(gx, gy, 18, 0, Math.PI * 2)
    ctx.fillStyle = '#e8c474'
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = '#73541c'
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(gx, gy, 8, 0, Math.PI * 2)
    ctx.fillStyle = '#3b100b'
    ctx.fill()
  }
}

export function createShubhamBannerTexture(maxAnisotropy = 4): BannerTextureHandle {
  const width = 1536
  const height = 768
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = Math.min(maxAnisotropy, 8)
  texture.wrapS = THREE.ClampToEdgeWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping

  let disposed = false
  let loadedLogo: HTMLImageElement | null = null

  const redraw = () => {
    if (disposed || !ctx) return
    drawBannerCanvas(ctx, width, height, loadedLogo)
    texture.needsUpdate = true
  }

  // Initial synchronous draw
  redraw()

  // Load real logo mark
  const img = new window.Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    loadedLogo = img
    redraw()
  }
  img.src = '/shubham-mark.png'

  // Ensure Alfa Slab One webfont triggers a crisp redraw once ready
  if (typeof document !== 'undefined' && document.fonts) {
    Promise.all([
      document.fonts.load('400 154px "Alfa Slab One"'),
      document.fonts.ready,
    ])
      .then(() => redraw())
      .catch(() => {})
  }

  return {
    texture,
    dispose: () => {
      disposed = true
      texture.dispose()
    },
  }
}
