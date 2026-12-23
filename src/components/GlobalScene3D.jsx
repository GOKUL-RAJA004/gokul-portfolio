import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

function StaticTechFallback() {
  return (
    <div
      className="w-full h-full flex items-center justify-center opacity-60 select-none pointer-events-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 800 500" className="w-full h-full max-w-5xl" fill="none">
        <defs>
          <linearGradient id="midnightCircuit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4169E1" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#35D5E8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B7CFF" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <circle cx="480" cy="250" r="190" stroke="url(#midnightCircuit)" strokeWidth="1.2" strokeDasharray="6 8" />
        <circle cx="480" cy="250" r="135" stroke="#4169E1" strokeOpacity="0.45" strokeWidth="1" />
        <polygon
          points="480,105 605,177 605,323 480,395 355,323 355,177"
          stroke="#35D5E8"
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />
        <line x1="120" y1="160" x2="355" y2="177" stroke="#4169E1" strokeOpacity="0.32" />
        <line x1="160" y1="340" x2="355" y2="323" stroke="#35D5E8" strokeOpacity="0.28" />
        <circle cx="120" cy="160" r="3.5" fill="#35D5E8" fillOpacity="0.75" />
        <circle cx="160" cy="340" r="3.5" fill="#8B7CFF" fillOpacity="0.75" />
      </svg>
    </div>
  )
}

export default function GlobalScene3D() {
  const containerRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !isWebGLAvailable()) {
      setFallback(true)
      return
    }

    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    const isMobile = window.innerWidth < 768

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x020711, 0.032)

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100)
    camera.position.set(0, 0, isMobile ? 8.2 : 6.6)

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallback(true)
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25

    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    container.replaceChildren()
    container.appendChild(renderer.domElement)

    // Midnight Blue, Cyan & Violet Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xa6b0c3, 0.65)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xf4f6fc, 1.65)
    keyLight.position.set(5, 6, 5)
    scene.add(keyLight)

    const blueLight = new THREE.PointLight(0x4169e1, 9.0, 22)
    blueLight.position.set(-4, 2.5, 3.5)
    scene.add(blueLight)

    const cyanLight = new THREE.PointLight(0x35d5e8, 7.5, 22)
    cyanLight.position.set(4.5, -2.5, 3)
    scene.add(cyanLight)

    const violetLight = new THREE.PointLight(0x8b7cff, 6.0, 20)
    violetLight.position.set(0, 3.5, -2.5)
    scene.add(violetLight)

    // Root Environment Group
    const techGroup = new THREE.Group()
    techGroup.position.set(isMobile ? 0 : 0.75, 0, 0)
    scene.add(techGroup)

    // 1. Midnight Purple Metallic Geometric Core
    const coreGeo = new THREE.IcosahedronGeometry(1.52, 1)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x100a23,
      emissive: 0x1a1240,
      emissiveIntensity: 0.45,
      metalness: 0.86,
      roughness: 0.24,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    techGroup.add(coreMesh)

    // 2. Electric Blue Wireframe Lattice
    const cageGeo = new THREE.IcosahedronGeometry(2.08, 1)
    const cageEdges = new THREE.EdgesGeometry(cageGeo)
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x4169e1,
      transparent: true,
      opacity: 0.62,
    })
    const cageWire = new THREE.LineSegments(cageEdges, cageMat)
    techGroup.add(cageWire)

    // 3. Inner Neon Cyan Octahedron Frame
    const innerGeo = new THREE.OctahedronGeometry(1.15, 0)
    const innerEdges = new THREE.EdgesGeometry(innerGeo)
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x35d5e8,
      transparent: true,
      opacity: 0.55,
    })
    const innerWire = new THREE.LineSegments(innerEdges, innerMat)
    techGroup.add(innerWire)

    // 4. Circuit-Inspired Concentric Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.8, 0.015, 16, 140)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x35d5e8,
      transparent: true,
      opacity: 0.48,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI * 0.38
    ring1.rotation.y = Math.PI * 0.14
    techGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(3.32, 0.012, 16, 140)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x8b7cff,
      transparent: true,
      opacity: 0.42,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI * 0.3
    ring2.rotation.y = -Math.PI * 0.24
    techGroup.add(ring2)

    // 5. Interconnected Digital Nodes
    const nodeCount = isMobile ? 18 : 36
    const nodePositions = []
    const nodePointsArray = new Float32Array(nodeCount * 3)

    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.4 + Math.random() * 2.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.72
      const z = radius * Math.cos(phi)
      nodePositions.push(new THREE.Vector3(x, y, z))
      nodePointsArray[i * 3] = x
      nodePointsArray[i * 3 + 1] = y
      nodePointsArray[i * 3 + 2] = z
    }

    const nodesGeo = new THREE.BufferGeometry()
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePointsArray, 3))
    const nodesMat = new THREE.PointsMaterial({
      color: 0x35d5e8,
      size: 0.085,
      transparent: true,
      opacity: 0.9,
    })
    const nodesPoints = new THREE.Points(nodesGeo, nodesMat)
    techGroup.add(nodesPoints)

    // Connect nearby nodes
    const lineVertices = []
    const maxDist = isMobile ? 2.2 : 2.5
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < maxDist) {
          lineVertices.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          )
        }
      }
    }
    const networkGeo = new THREE.BufferGeometry()
    networkGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3))
    const networkMat = new THREE.LineBasicMaterial({
      color: 0x4169e1,
      transparent: true,
      opacity: 0.34,
    })
    const networkLines = new THREE.LineSegments(networkGeo, networkMat)
    techGroup.add(networkLines)

    // 6. Floating Technical Particles
    const particleCount = isMobile ? 60 : 140
    const particleArray = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      particleArray[i * 3] = (Math.random() - 0.5) * 15
      particleArray[i * 3 + 1] = (Math.random() - 0.5) * 9.5
      particleArray[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1
    }
    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particleArray, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0x8b7cff,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    // Mouse & Scroll Parallax
    const targetMouse = { x: 0, y: 0 }
    const currentMouse = { x: 0, y: 0 }
    let scrollOffset = 0

    const onPointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onScroll = () => {
      scrollOffset = window.scrollY / 900
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width || window.innerWidth
        const h = entry.contentRect.height || window.innerHeight
        if (w > 0 && h > 0) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    const clock = new THREE.Clock()
    let frameId = null

    const animate = () => {
      frameId = requestAnimationFrame(animate)

      const t = clock.getElapsedTime()

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.035
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.035

      techGroup.rotation.y = t * 0.1 + currentMouse.x * 0.25 + scrollOffset * 0.35
      techGroup.rotation.x = Math.sin(t * 0.16) * 0.08 - currentMouse.y * 0.18 + scrollOffset * 0.1
      techGroup.position.y = Math.sin(t * 0.6) * 0.12

      coreMesh.rotation.y = -t * 0.06
      innerWire.rotation.z = t * 0.16
      ring1.rotation.z = t * 0.12
      ring2.rotation.z = -t * 0.09

      blueLight.intensity = 8.5 + Math.sin(t * 0.85) * 1.1
      cyanLight.intensity = 7.0 + Math.cos(t * 0.75) * 1.0

      particles.rotation.y = t * 0.025 + currentMouse.x * 0.08
      particles.position.y = -currentMouse.y * 0.16

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      resizeObserver.disconnect()

      coreGeo.dispose()
      coreMat.dispose()
      cageGeo.dispose()
      cageEdges.dispose()
      cageMat.dispose()
      innerGeo.dispose()
      innerEdges.dispose()
      innerMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      nodesGeo.dispose()
      nodesMat.dispose()
      networkGeo.dispose()
      networkMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (fallback) {
    return <StaticTechFallback />
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
