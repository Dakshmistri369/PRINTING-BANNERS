import * as THREE from 'three'

export interface CharacterRig {
  root: THREE.Group
  bodyGroup: THREE.Group
  headGroup: THREE.Group
  leftArmPivot: THREE.Group
  rightArmPivot: THREE.Group
  leftLegPivot: THREE.Group
  rightLegPivot: THREE.Group
  rightHandAnchor: THREE.Object3D
  setPose: (params: {
    walkPhase: number
    leftArmAngleZ: number
    leftArmAngleX?: number
    rightArmAngleZ: number
    rightArmAngleY?: number
    headTiltZ?: number
    headTurnY?: number
    bodyLeanZ?: number
    bounceY?: number
  }) => void
  dispose: () => void
}

function addWithOutline(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  outlineMaterial: THREE.Material,
  outlineScale = 1.07
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.castShadow = true
  mesh.receiveShadow = true

  const outline = new THREE.Mesh(geometry, outlineMaterial)
  outline.scale.setScalar(outlineScale)
  mesh.add(outline)

  parent.add(mesh)
  return mesh
}

/**
 * Builds the 3D stylized mascot character modeled directly on the user's sketch:
 * - Warm brown spherical head (#b66e46)
 * - Rounded matte-grey capsule torso (#b8b9bb)
 * - Bold dark outline & articulated arms/legs
 */
export function createSketchCharacter(): CharacterRig {
  const root = new THREE.Group()
  const bodyGroup = new THREE.Group()
  const headGroup = new THREE.Group()
  const leftArmPivot = new THREE.Group()
  const rightArmPivot = new THREE.Group()
  const leftLegPivot = new THREE.Group()
  const rightLegPivot = new THREE.Group()
  const rightHandAnchor = new THREE.Object3D()

  const geometries: THREE.BufferGeometry[] = []
  const materials: THREE.Material[] = []

  const headMaterial = new THREE.MeshStandardMaterial({
    color: '#b66e46',
    roughness: 0.65,
    metalness: 0.04,
  })
  const torsoMaterial = new THREE.MeshStandardMaterial({
    color: '#b8b9bb',
    roughness: 0.72,
    metalness: 0.05,
  })
  const limbMaterial = new THREE.MeshStandardMaterial({
    color: '#191615',
    roughness: 0.58,
    metalness: 0.08,
  })
  const accentShirtBandMaterial = new THREE.MeshStandardMaterial({
    color: '#e70e02',
    roughness: 0.5,
    metalness: 0.06,
  })
  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: '#12100f',
    side: THREE.BackSide,
  })

  materials.push(
    headMaterial,
    torsoMaterial,
    limbMaterial,
    accentShirtBandMaterial,
    outlineMaterial
  )

  // Torso (rounded grey capsule matching the sketch proportions)
  const torsoGeo = new THREE.CapsuleGeometry(0.4, 0.72, 16, 28)
  geometries.push(torsoGeo)
  const torsoMesh = addWithOutline(bodyGroup, torsoGeo, torsoMaterial, outlineMaterial, 1.06)
  torsoMesh.scale.set(1.06, 1.0, 0.78)
  torsoMesh.position.y = 1.28

  // Subtle Shubham red collar/badge pin on chest so he matches the studio brand
  const badgeGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.03, 20)
  geometries.push(badgeGeo)
  const badgeMesh = new THREE.Mesh(badgeGeo, accentShirtBandMaterial)
  badgeMesh.rotation.x = Math.PI / 2
  badgeMesh.position.set(-0.16, 1.48, 0.31)
  bodyGroup.add(badgeMesh)

  // Head (warm brown sphere matching sketch)
  const headGeo = new THREE.SphereGeometry(0.36, 28, 28)
  geometries.push(headGeo)
  addWithOutline(headGroup, headGeo, headMaterial, outlineMaterial, 1.08)
  headGroup.position.set(0, 2.26, 0)
  bodyGroup.add(headGroup)

  // Neck connector
  const neckGeo = new THREE.CylinderGeometry(0.075, 0.085, 0.14, 14)
  geometries.push(neckGeo)
  const neckMesh = new THREE.Mesh(neckGeo, limbMaterial)
  neckMesh.position.set(0, 1.9, 0)
  bodyGroup.add(neckMesh)

  // Left arm (angled across torso like the sketch)
  const armGeo = new THREE.CapsuleGeometry(0.058, 0.68, 10, 16)
  geometries.push(armGeo)
  leftArmPivot.position.set(-0.42, 1.56, 0.12)
  const leftArmMesh = new THREE.Mesh(armGeo, limbMaterial)
  leftArmMesh.castShadow = true
  leftArmMesh.position.set(0.32, -0.06, 0.24)
  leftArmMesh.rotation.z = Math.PI / 2 - 0.14
  leftArmMesh.rotation.y = 0.28
  leftArmPivot.add(leftArmMesh)
  bodyGroup.add(leftArmPivot)

  // Right arm (extending out to attach & point to the banner)
  rightArmPivot.position.set(0.42, 1.56, 0.06)
  const rightArmMesh = new THREE.Mesh(armGeo, limbMaterial)
  rightArmMesh.castShadow = true
  rightArmMesh.position.set(0.42, 0.05, 0)
  rightArmMesh.rotation.z = -Math.PI / 2 + 0.14
  rightArmPivot.add(rightArmMesh)

  // Hand grip sphere + anchor at tip of outstretched right arm
  const handGeo = new THREE.SphereGeometry(0.082, 16, 16)
  geometries.push(handGeo)
  const rightHandMesh = new THREE.Mesh(handGeo, headMaterial)
  rightHandMesh.castShadow = true
  rightHandMesh.position.set(0.82, 0.1, 0.02)
  rightArmPivot.add(rightHandMesh)

  rightHandAnchor.position.set(0.84, 0.1, 0.04)
  rightArmPivot.add(rightHandAnchor)
  bodyGroup.add(rightArmPivot)

  // Left & Right Legs (straight dark legs below grey tunic matching sketch)
  const legGeo = new THREE.CapsuleGeometry(0.058, 0.64, 10, 16)
  const shoeGeo = new THREE.CapsuleGeometry(0.068, 0.12, 8, 12)
  geometries.push(legGeo, shoeGeo)

  const buildLeg = (pivot: THREE.Group, xPos: number) => {
    pivot.position.set(xPos, 0.72, 0)
    const legMesh = new THREE.Mesh(legGeo, limbMaterial)
    legMesh.castShadow = true
    legMesh.position.set(0, -0.34, 0)
    pivot.add(legMesh)

    const shoeMesh = new THREE.Mesh(shoeGeo, limbMaterial)
    shoeMesh.castShadow = true
    shoeMesh.rotation.x = Math.PI / 2
    shoeMesh.position.set(0, -0.68, 0.05)
    pivot.add(shoeMesh)
    bodyGroup.add(pivot)
  }

  buildLeg(leftLegPivot, -0.18)
  buildLeg(rightLegPivot, 0.18)

  root.add(bodyGroup)

  const setPose: CharacterRig['setPose'] = ({
    walkPhase,
    leftArmAngleZ,
    leftArmAngleX = 0,
    rightArmAngleZ,
    rightArmAngleY = 0,
    headTiltZ = 0,
    headTurnY = 0,
    bodyLeanZ = 0,
    bounceY = 0,
  }) => {
    leftLegPivot.rotation.x = Math.sin(walkPhase) * 0.42
    rightLegPivot.rotation.x = -Math.sin(walkPhase) * 0.42
    leftArmPivot.rotation.z = leftArmAngleZ
    leftArmPivot.rotation.x = leftArmAngleX
    rightArmPivot.rotation.z = rightArmAngleZ
    rightArmPivot.rotation.y = rightArmAngleY
    headGroup.rotation.z = headTiltZ
    headGroup.rotation.y = headTurnY
    bodyGroup.rotation.z = bodyLeanZ
    bodyGroup.position.y = bounceY
  }

  const dispose = () => {
    for (const g of geometries) g.dispose()
    for (const m of materials) m.dispose()
  }

  return {
    root,
    bodyGroup,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    rightHandAnchor,
    setPose,
    dispose,
  }
}
