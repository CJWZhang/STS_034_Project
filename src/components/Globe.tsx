import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  AmbientLight,
  BackSide,
  CatmullRomCurve3,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'

const IDLE_SPIN = 0.0018
const DRAG_SENSITIVITY = 0.005
const MOMENTUM_DAMPING = 0.94
const MOMENTUM_THRESHOLD = 0.0005
const CLICK_MOVEMENT_THRESHOLD = 6

const CITIES: Array<{ name: string; lat: number; lon: number }> = [
  { name: 'New York', lat: 40.7, lon: -74.0 },
  { name: 'London', lat: 51.5, lon: -0.1 },
  { name: 'Tokyo', lat: 35.7, lon: 139.7 },
  { name: 'Sydney', lat: -33.9, lon: 151.2 },
  { name: 'São Paulo', lat: -23.5, lon: -46.6 },
  { name: 'Cairo', lat: 30.0, lon: 31.2 },
  { name: 'Mumbai', lat: 19.1, lon: 72.9 },
  { name: 'Singapore', lat: 1.4, lon: 103.8 },
  { name: 'Los Angeles', lat: 34.0, lon: -118.2 },
  { name: 'Cape Town', lat: -33.9, lon: 18.4 },
]

const CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [1, 5],
  [5, 6],
  [6, 7],
  [7, 2],
  [2, 3],
  [3, 8],
  [8, 0],
  [4, 9],
  [0, 4],
  [1, 9],
  [7, 3],
]

function latLonToVec3(latDeg: number, lonDeg: number, r: number): Vector3 {
  const lat = (latDeg * Math.PI) / 180
  const lon = (lonDeg * Math.PI) / 180
  return new Vector3(
    r * Math.cos(lat) * Math.cos(lon),
    r * Math.sin(lat),
    -r * Math.cos(lat) * Math.sin(lon),
  )
}

const ARC_LIFT = 0.012

function buildArcPoints(
  a: Vector3,
  b: Vector3,
  segments = 64,
): Array<Vector3> {
  const start = a.clone().normalize()
  const end = b.clone().normalize()
  const angle = start.angleTo(end)
  const sinAngle = Math.sin(angle)
  const bulge = 0.05 + 0.12 * (angle / Math.PI)
  const points: Array<Vector3> = []
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    let v: Vector3
    if (sinAngle < 1e-6) {
      v = start.clone().lerp(end, t)
    } else {
      const ka = Math.sin((1 - t) * angle) / sinAngle
      const kb = Math.sin(t * angle) / sinAngle
      v = start.clone().multiplyScalar(ka).add(end.clone().multiplyScalar(kb))
    }
    v.multiplyScalar(1 + ARC_LIFT + bulge * Math.sin(t * Math.PI))
    points.push(v)
  }
  return points
}

export function Globe({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const scene = new Scene()
    const camera = new PerspectiveCamera(55, 1, 0.1, 100)
    camera.position.z = 3

    const renderer = new WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    const canvas = renderer.domElement
    canvas.style.display = 'block'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    container.appendChild(canvas)

    const loader = new TextureLoader()
    const earthTexture = loader.load('/textures/earth.jpg')
    earthTexture.colorSpace = SRGBColorSpace
    earthTexture.anisotropy = renderer.capabilities.getMaxAnisotropy()

    const earthGeom = new SphereGeometry(1, 96, 96)
    const earthMat = new MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.85,
      metalness: 0.0,
    })
    const earth = new Mesh(earthGeom, earthMat)
    scene.add(earth)

    const atmosphereGeom = new SphereGeometry(1.06, 64, 64)
    const atmosphereMat = new ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.55 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          gl_FragColor = vec4(0.42, 0.65, 1.0, 1.0) * intensity;
        }
      `,
      blending: AdditiveBlending,
      side: BackSide,
      transparent: true,
    })
    const atmosphere = new Mesh(atmosphereGeom, atmosphereMat)
    scene.add(atmosphere)

    const ambient = new AmbientLight(0xffffff, 0.55)
    scene.add(ambient)
    const sun = new DirectionalLight(0xffffff, 1.1)
    sun.position.set(5, 2, 4)
    scene.add(sun)

    const pinPositions: Array<Vector3> = CITIES.map((c) =>
      latLonToVec3(c.lat, c.lon, 1.005),
    )
    const pinGeom = new SphereGeometry(0.016, 16, 16)
    const pinMat = new MeshBasicMaterial({ color: 0xffd76e })
    for (const pos of pinPositions) {
      const pin = new Mesh(pinGeom, pinMat)
      pin.position.copy(pos)
      earth.add(pin)
    }
    const pinHaloGeom = new SphereGeometry(0.028, 16, 16)
    const pinHaloMat = new MeshBasicMaterial({
      color: 0xffd76e,
      transparent: true,
      opacity: 0.35,
      blending: AdditiveBlending,
      depthWrite: false,
    })
    for (const pos of pinPositions) {
      const halo = new Mesh(pinHaloGeom, pinHaloMat)
      halo.position.copy(pos)
      earth.add(halo)
    }

    const userPinGeom = new SphereGeometry(0.018, 16, 16)
    const userPinMat = new MeshBasicMaterial({ color: 0xff5b9b })
    const userPinHaloGeom = new SphereGeometry(0.034, 16, 16)
    const userPinHaloMat = new MeshBasicMaterial({
      color: 0xff5b9b,
      transparent: true,
      opacity: 0.4,
      blending: AdditiveBlending,
      depthWrite: false,
    })

    const arcMat = new MeshBasicMaterial({
      color: 0x6fd9ff,
      transparent: true,
      opacity: 0.65,
      blending: AdditiveBlending,
      depthWrite: false,
    })
    const packetGeom = new SphereGeometry(0.014, 12, 12)
    const packetMat = new MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: AdditiveBlending,
      depthWrite: false,
    })

    type ArcEntry = {
      points: Array<Vector3>
      tubeGeom: TubeGeometry
      packet: Mesh
      phase: number
    }
    const arcs: Array<ArcEntry> = []
    for (let k = 0; k < CONNECTIONS.length; k++) {
      const [i, j] = CONNECTIONS[k]
      const points = buildArcPoints(pinPositions[i], pinPositions[j])
      const curve = new CatmullRomCurve3(points)
      const tubeGeom = new TubeGeometry(curve, 64, 0.0035, 8, false)
      const tube = new Mesh(tubeGeom, arcMat)
      earth.add(tube)

      const packet = new Mesh(packetGeom, packetMat)
      packet.position.copy(points[0])
      earth.add(packet)

      arcs.push({ points, tubeGeom, packet, phase: k / CONNECTIONS.length })
    }

    const resize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (w === 0 || h === 0) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    let isDragging = false
    let lastX = 0
    let lastY = 0
    let velX = 0
    let velY = 0
    let dragMovement = 0
    const tmpQuat = new Quaternion()
    const xAxis = new Vector3(1, 0, 0)
    const yAxis = new Vector3(0, 1, 0)
    const raycaster = new Raycaster()
    const ndc = new Vector2()

    const placePinAt = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect()
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(ndc, camera)
      const hits = raycaster.intersectObject(earth, false)
      if (hits.length === 0) return
      const local = earth.worldToLocal(hits[0].point.clone())
      local.normalize().multiplyScalar(1.005)
      const pin = new Mesh(userPinGeom, userPinMat)
      pin.position.copy(local)
      earth.add(pin)
      const halo = new Mesh(userPinHaloGeom, userPinHaloMat)
      halo.position.copy(local)
      earth.add(halo)
    }

    const applyRotation = (yawDelta: number, pitchDelta: number) => {
      tmpQuat.setFromAxisAngle(yAxis, yawDelta)
      earth.quaternion.premultiply(tmpQuat)
      tmpQuat.setFromAxisAngle(xAxis, pitchDelta)
      earth.quaternion.premultiply(tmpQuat)
    }

    const onDown = (e: PointerEvent) => {
      isDragging = true
      lastX = e.clientX
      lastY = e.clientY
      velX = 0
      velY = 0
      dragMovement = 0
      try {
        container.setPointerCapture(e.pointerId)
      } catch {}
      container.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      dragMovement += Math.abs(dx) + Math.abs(dy)
      velX = dx * DRAG_SENSITIVITY
      velY = dy * DRAG_SENSITIVITY
      applyRotation(velX, velY)
    }
    const onUp = (e: PointerEvent) => {
      if (!isDragging) return
      isDragging = false
      try {
        container.releasePointerCapture(e.pointerId)
      } catch {}
      container.style.cursor = 'grab'
      if (dragMovement < CLICK_MOVEMENT_THRESHOLD) {
        placePinAt(e.clientX, e.clientY)
      }
    }

    container.addEventListener('pointerdown', onDown)
    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerup', onUp)
    container.addEventListener('pointercancel', onUp)
    container.style.cursor = 'grab'
    container.style.touchAction = 'none'

    let raf = 0
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!isDragging) {
        if (
          Math.abs(velX) > MOMENTUM_THRESHOLD ||
          Math.abs(velY) > MOMENTUM_THRESHOLD
        ) {
          velX *= MOMENTUM_DAMPING
          velY *= MOMENTUM_DAMPING
          applyRotation(velX, velY)
        } else if (!reduce) {
          velX = 0
          velY = 0
          applyRotation(IDLE_SPIN, 0)
        }
      }

      const cycle = (now * 0.00025) % 1
      for (const arc of arcs) {
        const t = (cycle + arc.phase) % 1
        const idx = Math.min(
          arc.points.length - 1,
          Math.floor(t * (arc.points.length - 1)),
        )
        arc.packet.position.copy(arc.points[idx])
      }

      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      container.removeEventListener('pointerdown', onDown)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerup', onUp)
      container.removeEventListener('pointercancel', onUp)
      earthGeom.dispose()
      earthMat.dispose()
      atmosphereGeom.dispose()
      atmosphereMat.dispose()
      earthTexture.dispose()
      pinGeom.dispose()
      pinMat.dispose()
      pinHaloGeom.dispose()
      pinHaloMat.dispose()
      userPinGeom.dispose()
      userPinMat.dispose()
      userPinHaloGeom.dispose()
      userPinHaloMat.dispose()
      arcMat.dispose()
      packetGeom.dispose()
      packetMat.dispose()
      for (const arc of arcs) arc.tubeGeom.dispose()
      renderer.dispose()
      if (canvas.parentNode === container) {
        container.removeChild(canvas)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={className}
      role="img"
      aria-label="Interactive globe — drag to spin"
    />
  )
}
