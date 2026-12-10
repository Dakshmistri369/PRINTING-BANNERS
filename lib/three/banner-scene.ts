import * as THREE from 'three'
import { createSketchCharacter } from '@/lib/three/build-character'
import { createHoardingAndBanner } from '@/lib/three/build-hoarding'

export interface BannerIntroSceneController {
  dispose: () => void
}

interface ConfettiPiece {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  rx: number
  ry: number
  scale: number
  life: number
}

export function createBannerIntroScene(
  container: HTMLElement,
  onBannerTouch: () => void
): BannerIntroSceneController {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60)
  camera.position.set(0, 2.25, 8.6)
  camera.lookAt(0.2, 1.75, 0)

  // Warm cream studio lighting matching #fdf0d5 & #e70e02
  const hemiLight = new THREE.HemisphereLight('#fff8eb', '#e0bfa0', 1.35)
  scene.add(hemiLight)

  const keyLight = new THREE.DirectionalLight('#fffaf0', 1.95)
  keyLight.position.set(4.5, 7.2, 6.4)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.camera.near = 1
  keyLight.shadow.camera.far = 22
  keyLight.shadow.camera.left = -5.5
  keyLight.shadow.camera.right = 5.5
  keyLight.shadow.camera.top = 5.5
  keyLight.shadow.camera.bottom = -2.5
  keyLight.shadow.bias = -0.0008
  scene.add(keyLight)

  const rimLight = new THREE.DirectionalLight('#ff8f7a', 0.65)
  rimLight.position.set(-5.2, 3.8, -3.5)
  scene.add(rimLight)

  // Root stage group for interactive pointer parallax / drag orbit
  const stageGroup = new THREE.Group()
  scene.add(stageGroup)

  // Ground shadow catcher
  const floorGeo = new THREE.PlaneGeometry(18, 12)
  const floorMat = new THREE.ShadowMaterial({ opacity: 0.16 })
  const floorMesh = new THREE.Mesh(floorGeo, floorMat)
  floorMesh.rotation.x = -Math.PI / 2
  floorMesh.receiveShadow = true
  stageGroup.add(floorMesh)

  // Subtle decorative red studio ring on the floor
  const studioRingGeo = new THREE.RingGeometry(3.4, 3.46, 64)
  const studioRingMat = new THREE.MeshBasicMaterial({
    color: '#e70e02',
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
  })
  const studioRing = new THREE.Mesh(studioRingGeo, studioRingMat)
  studioRing.rotation.x = -Math.PI / 2
  studioRing.position.y = 0.004
  stageGroup.add(studioRing)

  // Build Hoarding + Flex Banner on the right-center of stage
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy()
  const hoarding = createHoardingAndBanner(maxAnisotropy)
  hoarding.root.position.set(0.85, 0, 0)
  stageGroup.add(hoarding.root)

  // Build User's Sketch Character on the left side attaching the banner
  const character = createSketchCharacter()
  character.root.position.set(-3.1, 0, 0.28)
  stageGroup.add(character.root)

  // Celebratory print confetti burst (InstancedMesh) upon attachment
  const confettiCount = 36
  const confettiGeo = new THREE.PlaneGeometry(0.11, 0.065)
  const confettiMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    side: THREE.DoubleSide,
  })
  const confettiMesh = new THREE.InstancedMesh(confettiGeo, confettiMat, confettiCount)
  confettiMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  confettiMesh.visible = false
  stageGroup.add(confettiMesh)

  const redColor = new THREE.Color('#e70e02')
  const creamColor = new THREE.Color('#fff5dc')
  const goldColor = new THREE.Color('#e8b84b')
  const confettiData: ConfettiPiece[] = []

  for (let i = 0; i < confettiCount; i++) {
    confettiMesh.setColorAt(i, i % 3 === 0 ? redColor : i % 3 === 1 ? goldColor : creamColor)
    confettiData.push({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      rx: 0,
      ry: 0,
      scale: 0,
      life: 0,
    })
  }
  if (confettiMesh.instanceColor) confettiMesh.instanceColor.needsUpdate = true

  const spawnConfetti = () => {
    confettiMesh.visible = true
    for (let i = 0; i < confettiCount; i++) {
      const piece = confettiData[i]
      const angle = (Math.random() - 0.5) * Math.PI * 1.1
      const speed = 1.6 + Math.random() * 2.4
      piece.x = -1.2 + Math.random() * 0.45
      piece.y = 2.65 + (Math.random() - 0.5) * 1.4
      piece.z = 0.25 + (Math.random() - 0.5) * 0.3
      piece.vx = Math.cos(angle) * speed * (Math.random() > 0.35 ? 1 : -1)
      piece.vy = 1.5 + Math.random() * 2.3
      piece.vz = (Math.random() - 0.5) * 1.4
      piece.rx = Math.random() * Math.PI
      piece.ry = Math.random() * Math.PI
      piece.scale = 0.8 + Math.random() * 0.7
      piece.life = 1
    }
  }

  // Sizing helper
  const updateSize = () => {
    const width = Math.max(container.clientWidth, 1)
    const height = Math.max(container.clientHeight, 1)
    camera.aspect = width / height
    camera.position.z = camera.aspect < 1.05 ? 11.4 : camera.aspect < 1.4 ? 9.5 : 8.6
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
  }

  updateSize()
  const resizeObserver = new ResizeObserver(updateSize)
  resizeObserver.observe(container)

  // Raycaster for direct banner touch/click and hover cursor
  const raycaster = new THREE.Raycaster()
  const pointerNdc = new THREE.Vector2()

  const hitTestsBanner = (clientX: number, clientY: number): boolean => {
    const rect = renderer.domElement.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return false
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1
    raycaster.setFromCamera(pointerNdc, camera)
    const hits = raycaster.intersectObject(hoarding.root, true)
    return hits.length > 0
  }

  let isDragging = false
  let pointerStartX = 0
  let pointerStartY = 0
  let pointerDownX = 0
  let pointerDownY = 0
  let isHoveringBanner = false
  let targetRotY = -0.06
  let targetRotX = 0.02
  let currentRotY = -0.06
  let currentRotX = 0.02
  let activated = false

  const handlePointerDown = (e: PointerEvent) => {
    isDragging = true
    pointerStartX = e.clientX
    pointerStartY = e.clientY
    pointerDownX = e.clientX
    pointerDownY = e.clientY
    renderer.domElement.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect()
    if (isDragging) {
      const dx = e.clientX - pointerStartX
      const dy = e.clientY - pointerStartY
      pointerStartX = e.clientX
      pointerStartY = e.clientY
      targetRotY = THREE.MathUtils.clamp(targetRotY + dx * 0.0055, -0.58, 0.58)
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.0035, -0.18, 0.25)
    } else if (rect.width > 0 && rect.height > 0) {
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      targetRotY = nx * 0.24 - 0.05
      targetRotX = ny * 0.09
    }

    isHoveringBanner = hitTestsBanner(e.clientX, e.clientY)
    renderer.domElement.style.cursor = isHoveringBanner
      ? 'pointer'
      : isDragging
        ? 'grabbing'
        : 'grab'
  }

  const handlePointerUp = (e: PointerEvent) => {
    if (!isDragging) return
    isDragging = false
    if (renderer.domElement.hasPointerCapture?.(e.pointerId)) {
      renderer.domElement.releasePointerCapture(e.pointerId)
    }

    const dragDist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY)
    if (!activated && dragDist < 12 && hitTestsBanner(e.clientX, e.clientY)) {
      activated = true
      onBannerTouch()
    }
  }

  const handlePointerCancel = () => {
    isDragging = false
  }

  renderer.domElement.addEventListener('pointerdown', handlePointerDown)
  window.addEventListener('pointermove', handlePointerMove)
  renderer.domElement.addEventListener('pointerup', handlePointerUp)
  renderer.domElement.addEventListener('pointercancel', handlePointerCancel)

  // Animation timeline state
  const startTime = performance.now()
  let lastFrameTime = startTime
  let burstTriggered = false
  let wavePulse = 0
  let hoverScale = 1
  let rafId = 0
  let disposed = false

  const handWorldPos = new THREE.Vector3()
  const dummy = new THREE.Object3D()

  const animate = (now: number) => {
    if (disposed) return
    rafId = window.requestAnimationFrame(animate)

    const dt = Math.min((now - lastFrameTime) / 1000, 0.05)
    lastFrameTime = now
    const elapsed = reducedMotion ? 4.0 : (now - startTime) / 1000

    let attachProgress = 1
    if (elapsed < 0.9) {
      const t = elapsed / 0.9
      const easeWalk = 1 - Math.pow(1 - t, 2)
      character.root.position.x = THREE.MathUtils.lerp(-3.45, -2.28, easeWalk)
      character.root.rotation.y = THREE.MathUtils.lerp(0.32, 0.2, easeWalk)
      attachProgress = easeWalk * 0.35

      character.setPose({
        walkPhase: elapsed * 10,
        leftArmAngleZ: 0.06,
        rightArmAngleZ: 0.12 + Math.sin(elapsed * 8) * 0.08,
        rightArmAngleY: 0.15,
        headTiltZ: -0.05,
        headTurnY: 0.35,
        bodyLeanZ: -0.06,
        bounceY: Math.abs(Math.sin(elapsed * 10)) * 0.06,
      })
    } else if (elapsed < 2.35) {
      const t = (elapsed - 0.9) / 1.45
      const easeAttach = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      character.root.position.x = THREE.MathUtils.lerp(-2.28, -2.14, easeAttach)
      character.root.rotation.y = THREE.MathUtils.lerp(0.2, 0.1, easeAttach)
      attachProgress = 0.35 + easeAttach * 0.65

      const reachArc = Math.sin(easeAttach * Math.PI)
      character.setPose({
        walkPhase: 0,
        leftArmAngleZ: 0.04,
        rightArmAngleZ: 0.18 + reachArc * 0.68,
        rightArmAngleY: 0.12 + reachArc * 0.2,
        headTiltZ: reachArc * 0.08,
        headTurnY: 0.32,
        bodyLeanZ: -reachArc * 0.1,
        bounceY: reachArc * 0.08,
      })
    } else {
      attachProgress = 1
      if (!burstTriggered && !reducedMotion) {
        burstTriggered = true
        wavePulse = 0.85
        spawnConfetti()
      }

      const idleTime = elapsed - 2.35
      character.root.position.x = -2.14
      character.root.rotation.y = 0.08 + Math.sin(idleTime * 1.1) * 0.04
      character.setPose({
        walkPhase: 0,
        leftArmAngleZ: Math.sin(idleTime * 1.5) * 0.03,
        rightArmAngleZ: 0.12 + Math.sin(idleTime * 1.8) * 0.05,
        rightArmAngleY: 0.06,
        headTiltZ: Math.sin(idleTime * 1.3) * 0.03,
        headTurnY: 0.18 + Math.sin(idleTime * 0.8) * 0.06,
        bodyLeanZ: 0,
        bounceY: Math.sin(idleTime * 2.2) * 0.025,
      })
    }

    // Subtle hover emphasis on banner when hovered
    const targetScale = isHoveringBanner ? 1.025 : 1.0
    hoverScale += (targetScale - hoverScale) * Math.min(1, dt * 10)
    hoarding.root.scale.setScalar(hoverScale)

    wavePulse = Math.max(0, wavePulse - dt * 0.9)
    const activePulse = isHoveringBanner ? Math.max(wavePulse, 0.25) : wavePulse

    character.root.updateMatrixWorld(true)
    character.rightHandAnchor.getWorldPosition(handWorldPos)
    hoarding.updateBannerDeformation(attachProgress, elapsed, activePulse, handWorldPos)

    if (confettiMesh.visible) {
      let aliveCount = 0
      for (let i = 0; i < confettiCount; i++) {
        const piece = confettiData[i]
        if (piece.life <= 0) {
          dummy.scale.setScalar(0)
          dummy.updateMatrix()
          confettiMesh.setMatrixAt(i, dummy.matrix)
          continue
        }
        aliveCount++
        piece.vy -= 5.2 * dt
        piece.x += piece.vx * dt
        piece.y += piece.vy * dt
        piece.z += piece.vz * dt
        piece.rx += 5 * dt
        piece.ry += 4 * dt
        piece.life -= dt * 0.55

        dummy.position.set(piece.x, Math.max(0.03, piece.y), piece.z)
        dummy.rotation.set(piece.rx, piece.ry, 0)
        dummy.scale.setScalar(Math.max(0, piece.life) * piece.scale)
        dummy.updateMatrix()
        confettiMesh.setMatrixAt(i, dummy.matrix)
      }
      confettiMesh.instanceMatrix.needsUpdate = true
      if (aliveCount === 0) {
        confettiMesh.visible = false
      }
    }

    currentRotY += (targetRotY - currentRotY) * Math.min(1, dt * 6.5)
    currentRotX += (targetRotX - currentRotX) * Math.min(1, dt * 6.5)
    stageGroup.rotation.y = currentRotY
    stageGroup.rotation.x = currentRotX

    renderer.render(scene, camera)
  }

  rafId = window.requestAnimationFrame(animate)

  return {
    dispose: () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      renderer.domElement.removeEventListener('pointerup', handlePointerUp)
      renderer.domElement.removeEventListener('pointercancel', handlePointerCancel)

      character.dispose()
      hoarding.dispose()
      floorGeo.dispose()
      floorMat.dispose()
      studioRingGeo.dispose()
      studioRingMat.dispose()
      confettiGeo.dispose()
      confettiMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    },
  }
}
