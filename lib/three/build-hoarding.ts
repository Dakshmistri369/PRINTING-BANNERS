import * as THREE from 'three'
import { createShubhamBannerTexture } from '@/lib/three/banner-texture'

export interface HoardingRig {
  root: THREE.Group
  bannerMesh: THREE.Mesh
  topLeftCornerWorld: THREE.Vector3
  bottomLeftCornerWorld: THREE.Vector3
  updateBannerDeformation: (
    attachProgress: number,
    time: number,
    pulseStrength: number,
    handWorldPos: THREE.Vector3
  ) => void
  dispose: () => void
}

export function createHoardingAndBanner(maxAnisotropy = 4): HoardingRig {
  const root = new THREE.Group()
  const geometries: THREE.BufferGeometry[] = []
  const materials: THREE.Material[] = []

  const bannerTextureHandle = createShubhamBannerTexture(maxAnisotropy)

  const steelMaterial = new THREE.MeshStandardMaterial({
    color: '#292423',
    roughness: 0.42,
    metalness: 0.62,
  })
  const redAccentMaterial = new THREE.MeshStandardMaterial({
    color: '#e70e02',
    roughness: 0.36,
    metalness: 0.25,
  })
  const brassMaterial = new THREE.MeshStandardMaterial({
    color: '#e0b85c',
    roughness: 0.3,
    metalness: 0.85,
  })
  const bannerMaterial = new THREE.MeshStandardMaterial({
    map: bannerTextureHandle.texture,
    roughness: 0.46,
    metalness: 0.04,
    side: THREE.DoubleSide,
  })

  materials.push(steelMaterial, redAccentMaterial, brassMaterial, bannerMaterial)

  // Hoarding frame dimensions
  const bannerW = 4.2
  const bannerH = 2.1
  const frameCenterY = 1.95
  const leftPostX = -bannerW / 2 - 0.14
  const rightPostX = bannerW / 2 + 0.14
  const topBarY = frameCenterY + bannerH / 2 + 0.1
  const bottomBarY = frameCenterY - bannerH / 2 - 0.1

  // Vertical Truss Poles + Red Base Plates
  const postGeo = new THREE.CylinderGeometry(0.065, 0.075, topBarY + 0.25, 16)
  const basePlateGeo = new THREE.BoxGeometry(0.55, 0.08, 0.55)
  const barGeo = new THREE.CylinderGeometry(0.045, 0.045, rightPostX - leftPostX + 0.2, 14)
  const finialGeo = new THREE.SphereGeometry(0.095, 16, 16)
  geometries.push(postGeo, basePlateGeo, barGeo, finialGeo)

  for (const x of [leftPostX, rightPostX]) {
    const post = new THREE.Mesh(postGeo, steelMaterial)
    post.castShadow = true
    post.receiveShadow = true
    post.position.set(x, (topBarY + 0.25) / 2, -0.08)
    root.add(post)

    const base = new THREE.Mesh(basePlateGeo, redAccentMaterial)
    base.castShadow = true
    base.receiveShadow = true
    base.position.set(x, 0.04, -0.08)
    root.add(base)

    const finial = new THREE.Mesh(finialGeo, redAccentMaterial)
    finial.castShadow = true
    finial.position.set(x, topBarY + 0.28, -0.08)
    root.add(finial)
  }

  for (const y of [topBarY, bottomBarY]) {
    const bar = new THREE.Mesh(barGeo, steelMaterial)
    bar.castShadow = true
    bar.rotation.z = Math.PI / 2
    bar.position.set(0, y, -0.08)
    root.add(bar)
  }

  // 4 Corner mounting clasps / hooks
  const claspGeo = new THREE.TorusGeometry(0.075, 0.022, 10, 20)
  geometries.push(claspGeo)
  const claspOffsets: [number, number][] = [
    [-bannerW / 2 + 0.06, frameCenterY + bannerH / 2 - 0.06],
    [bannerW / 2 - 0.06, frameCenterY + bannerH / 2 - 0.06],
    [-bannerW / 2 + 0.06, frameCenterY - bannerH / 2 + 0.06],
    [bannerW / 2 - 0.06, frameCenterY - bannerH / 2 + 0.06],
  ]
  const clasps: THREE.Mesh[] = []
  for (const [cx, cy] of claspOffsets) {
    const clasp = new THREE.Mesh(claspGeo, brassMaterial)
    clasp.castShadow = true
    clasp.position.set(cx, cy, -0.02)
    root.add(clasp)
    clasps.push(clasp)
  }

  // Subdivided flex vinyl banner mesh for realistic hanging & wind ripple
  const bannerGeo = new THREE.PlaneGeometry(bannerW, bannerH, 36, 18)
  geometries.push(bannerGeo)

  const posAttr = bannerGeo.attributes.position
  const basePositions = new Float32Array(posAttr.array.length)
  basePositions.set(posAttr.array as Float32Array)

  const bannerMesh = new THREE.Mesh(bannerGeo, bannerMaterial)
  bannerMesh.castShadow = true
  bannerMesh.receiveShadow = true
  bannerMesh.position.set(0, frameCenterY, 0.03)
  root.add(bannerMesh)

  const topLeftCornerWorld = new THREE.Vector3(-bannerW / 2, frameCenterY + bannerH / 2, 0.03)
  const bottomLeftCornerWorld = new THREE.Vector3(-bannerW / 2, frameCenterY - bannerH / 2, 0.03)

  const localHandPos = new THREE.Vector3()

  const updateBannerDeformation: HoardingRig['updateBannerDeformation'] = (
    attachProgress,
    time,
    pulseStrength,
    handWorldPos
  ) => {
    const clamped = THREE.MathUtils.clamp(attachProgress, 0, 1)
    // Smooth eased attach curve
    const ease = 1 - Math.pow(1 - clamped, 3)

    // Convert character's hand world position into bannerMesh local coordinates
    localHandPos.copy(handWorldPos)
    bannerMesh.worldToLocal(localHandPos)

    const count = posAttr.count
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const bx = basePositions[ix]
      const by = basePositions[ix + 1]
      const bz = basePositions[ix + 2]

      // Normalized coordinates: u = 0 (left edge) .. 1 (right edge)
      const u = (bx + bannerW / 2) / bannerW
      const v = (by + bannerH / 2) / bannerH

      // Right edge is anchored early; left edge is carried/pulled by character into position
      const leftFlexFactor = Math.pow(1 - u, 1.45)

      // Before fully attached, left half drapes gently toward character's outstretched hand
      const unattachedDrop = (1 - ease) * leftFlexFactor
      const pullX = THREE.MathUtils.lerp(bx, localHandPos.x + u * 0.45, unattachedDrop * 0.72)
      const pullY = THREE.MathUtils.lerp(
        by,
        localHandPos.y - (1 - v) * 0.55 - Math.sin(u * Math.PI) * 0.22,
        unattachedDrop * 0.78
      )
      const pullZ = bz + unattachedDrop * (0.48 * Math.sin(u * Math.PI + 0.5))

      // Realistic gentle outdoor flex breeze (stronger in center, pinned at the 4 grommet corners)
      const edgePin = Math.sin(u * Math.PI) * 0.7 + 0.3
      const cornerPin = 1 - Math.pow(Math.abs(u - 0.5) * 2, 3) * Math.pow(Math.abs(v - 0.5) * 2, 3)
      const windAmp = (0.035 + pulseStrength * 0.09) * cornerPin * edgePin
      const waveZ =
        Math.sin(bx * 1.9 - time * 2.6 + by * 0.8) * windAmp +
        Math.cos(bx * 3.4 - time * 4.1) * windAmp * 0.35

      posAttr.setXYZ(i, pullX, pullY, pullZ + waveZ)
    }

    posAttr.needsUpdate = true
    bannerGeo.computeVertexNormals()

    // Scale clasps slightly as they snap into place
    const snapBoost = clamped >= 0.94 ? 1 + Math.sin(Math.min((clamped - 0.94) / 0.06, 1) * Math.PI) * 0.35 : 0.75 + clamped * 0.25
    for (const clasp of clasps) {
      clasp.scale.setScalar(snapBoost)
    }

    // Keep left corner target synced for world coordinates
    topLeftCornerWorld.set(-bannerW / 2, frameCenterY + bannerH / 2, 0.05)
    bottomLeftCornerWorld.set(-bannerW / 2, frameCenterY - bannerH / 2, 0.05)
  }

  const dispose = () => {
    bannerTextureHandle.dispose()
    for (const g of geometries) g.dispose()
    for (const m of materials) m.dispose()
  }

  return {
    root,
    bannerMesh,
    topLeftCornerWorld,
    bottomLeftCornerWorld,
    updateBannerDeformation,
    dispose,
  }
}
