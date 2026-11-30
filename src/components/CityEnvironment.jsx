import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import CityTraffic from './CityTraffic'
import CityPoster from './CityPoster'

function StreetLamp({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.1, 0.16, 6.4, 8]} />
        <meshStandardMaterial color="#27333b" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh castShadow position={[0.48, 6.28, 0]}>
        <boxGeometry args={[1.05, 0.12, 0.14]} />
        <meshStandardMaterial color="#27333b" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh castShadow position={[0.9, 6.03, 0]}>
        <boxGeometry args={[0.62, 0.45, 0.48]} />
        <meshStandardMaterial
          color="#ffe7ad"
          emissive="#ffc76c"
          emissiveIntensity={2.2}
          roughness={0.25}
        />
      </mesh>
    </group>
  )
}

function ParkBench({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 0.58, 0]}>
        <boxGeometry args={[2.4, 0.22, 0.72]} />
        <meshStandardMaterial color="#64483a" roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 1, -0.26]}>
        <boxGeometry args={[2.4, 0.72, 0.16]} />
        <meshStandardMaterial color="#765542" roughness={0.82} />
      </mesh>
      {[-0.86, 0.86].map((x) => (
        <mesh key={x} castShadow position={[x, 0.3, 0]}>
          <boxGeometry args={[0.14, 0.6, 0.16]} />
          <meshStandardMaterial color="#303a3b" roughness={0.7} metalness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function RoadEndPosts({ position, width, rotation = 0 }) {
  const postPositions = Array.from({ length: Math.floor(width / 2.5) + 1 }, (_, index) =>
    -width / 2 + index * width / (Math.floor(width / 2.5)),
  )

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[width, 0.2, 0.55]} />
        <meshStandardMaterial color="#b4b1a6" roughness={0.9} />
      </mesh>
      {postPositions.map((x) => (
        <group key={x} position={[x, 0.15, 0]}>
          <mesh castShadow position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.13, 0.18, 0.96, 8]} />
            <meshStandardMaterial color="#39434a" roughness={0.72} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.135, 0.135, 0.16, 8]} />
            <meshStandardMaterial color="#e2bb66" emissive="#a66c24" emissiveIntensity={0.35} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Evergreen({ position, scale = 1, decorated = false }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.24, 0.35, 2.1, 8]} />
        <meshStandardMaterial color="#594336" roughness={0.95} />
      </mesh>
      {[2.1, 3.15, 4.1].map((y, index) => (
        <mesh key={y} castShadow position={[0, y, 0]}>
          <coneGeometry args={[1.65 - index * 0.32, 2.35 - index * 0.25, 9]} />
          <meshStandardMaterial color={index === 0 ? '#145844' : '#1a6a4d'} roughness={0.92} flatShading />
        </mesh>
      ))}
      {decorated && (
        <>
          {Array.from({ length: 14 }, (_, index) => {
            const angle = index * 2.4
            const y = 1.8 + (index % 7) * 0.58
            const radius = 1.35 - (index % 7) * 0.13
            return (
              <mesh key={index} position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}>
                <sphereGeometry args={[0.16, 9, 8]} />
                <meshStandardMaterial
                  color={['#e94150', '#f3c75e', '#e9eff2', '#4eb4a3'][index % 4]}
                  emissive={['#a82d38', '#8a6524', '#91aeb8', '#277a6e'][index % 4]}
                  emissiveIntensity={0.55}
                  roughness={0.25}
                  metalness={0.2}
                />
              </mesh>
            )
          })}
          <mesh position={[0, 5.35, 0]}>
            <octahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial color="#ffe7a0" emissive="#ffc84b" emissiveIntensity={1.4} />
          </mesh>
          <pointLight position={[0, 3.2, 0]} color="#e5b866" intensity={5} distance={10} decay={2} />
        </>
      )}
    </group>
  )
}

function Dog({ position, color = '#b58a62' }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.52, 0]}>
        <capsuleGeometry args={[0.3, 0.72, 4, 8]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.48, 0.7, 0.02]}>
        <sphereGeometry args={[0.27, 10, 8]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {[-0.22, 0.25].flatMap((x) => [-0.18, 0.18].map((z) => (
        <mesh key={`${x}-${z}`} castShadow position={[x, 0.19, z]}>
          <cylinderGeometry args={[0.08, 0.1, 0.38, 6]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      )))}
      <mesh castShadow position={[-0.5, 0.87, -0.07]} rotation={[0, 0, -0.55]}>
        <coneGeometry args={[0.1, 0.42, 6]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[0.7, 0.73, 0.18]}>
        <sphereGeometry args={[0.045, 6, 6]} />
        <meshBasicMaterial color="#1e2224" />
      </mesh>
      <mesh castShadow position={[0.42, 0.86, 0.02]}>
        <torusGeometry args={[0.18, 0.045, 6, 12]} />
        <meshStandardMaterial color="#a6383e" roughness={0.8} />
      </mesh>
    </group>
  )
}

function HolidayPark() {
  return (
    <group position={[-50, 0, 50]}>
      <mesh receiveShadow position={[0, 0.015, 0]}>
        <boxGeometry args={[30, 0.12, 30]} />
        <meshStandardMaterial color="#29483e" roughness={1} />
      </mesh>
      <mesh receiveShadow position={[0, 0.09, 0]}>
        <boxGeometry args={[1.7, 0.035, 27]} />
        <meshStandardMaterial color="#867f70" roughness={0.98} />
      </mesh>
      <mesh receiveShadow position={[0, 0.1, 0]}>
        <boxGeometry args={[27, 0.035, 1.7]} />
        <meshStandardMaterial color="#867f70" roughness={0.98} />
      </mesh>
      {[-14.5, 14.5].map((x) => (
        <mesh key={`park-border-x-${x}`} position={[x, 0.58, 0]}>
          <boxGeometry args={[0.3, 0.9, 30]} />
          <meshStandardMaterial color="#837c69" roughness={0.9} />
        </mesh>
      ))}
      {[-14.5, 14.5].flatMap((z) => [-12, 12].map((x) => (
        <mesh key={`park-border-z-${z}-${x}`} position={[x, 0.58, z]}>
          <boxGeometry args={[6, 0.9, 0.3]} />
          <meshStandardMaterial color="#837c69" roughness={0.9} />
        </mesh>
      )))}
      {[-14, 14].flatMap((x) => [-14, 14].map((z) => (
        <mesh key={`park-post-${x}-${z}`} castShadow position={[x, 0.7, z]}>
          <boxGeometry args={[0.55, 1.2, 0.55]} />
          <meshStandardMaterial color="#554a3d" roughness={0.88} />
        </mesh>
      )))}
      <Evergreen position={[-9, 0.12, -9]} scale={1.18} decorated />
      <Evergreen position={[-13, 0.1, -12]} scale={0.74} />
      <Evergreen position={[13, 0.1, -12]} scale={0.74} />
      <Evergreen position={[-13, 0.1, 12]} scale={0.74} />
      <Evergreen position={[13, 0.1, 12]} scale={0.74} />
      <Evergreen position={[-7, 0.1, -14]} scale={0.58} />
      <Evergreen position={[7, 0.1, 14]} scale={0.58} />
      <ParkBench position={[-11, 0.1, 0]} rotation={Math.PI / 2} />
      <ParkBench position={[11, 0.1, 0]} rotation={-Math.PI / 2} />
      <ParkBench position={[0, 0.1, -11]} rotation={Math.PI} />
      <ParkBench position={[0, 0.1, 11]} />
      <Dog position={[-12, 0.12, 8]} />
      <Dog position={[8, 0.12, -9]} color="#e5d6bd" />
      <Pedestrian x={-10} z={0} scale={0.68} route={[[-10, 0], [-5, 0], [0, 0], [5, 0], [10, 0], [0, 0]]} color="#c85a51" phase={2} />
      <Pedestrian x={0} z={-10} scale={0.68} route={[[0, -10], [0, -5], [0, 0], [0, 5], [0, 10], [0, 0]]} color="#477ca0" phase={4} />
      <Pedestrian x={-9} z={0} scale={0.68} route={[[-9, 0], [-4, 0], [0, 0], [0, -4], [0, -9], [0, 0]]} color="#d29a43" phase={6} />
      <Pedestrian x={9} z={0} route={[[9, 0], [4, 0], [0, 0], [0, 4], [0, 9], [0, 0]]} color="#70567c" phase={8} />
      <StreetLamp position={[-12.8, 0, -12.8]} />
      <StreetLamp position={[12.8, 0, -12.8]} />
      <StreetLamp position={[-12.8, 0, 12.8]} />
      <StreetLamp position={[12.8, 0, 12.8]} />
    </group>
  )
}

function CityFountain() {
  const water = useRef()

  useFrame((state) => {
    if (water.current) {
      water.current.position.y = 2.7 + Math.sin(state.clock.elapsedTime * 2.2) * 0.12
    }
  })

  return (
    <group position={[-52, 0, 58]}>
      <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
        <cylinderGeometry args={[4.6, 4.8, 0.75, 28]} />
        <meshStandardMaterial color="#7d817e" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <cylinderGeometry args={[4.15, 4.15, 0.1, 32]} />
        <meshStandardMaterial color="#4c91a0" roughness={0.2} metalness={0.15} />
      </mesh>
      <mesh castShadow position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.58, 0.84, 1.1, 14]} />
        <meshStandardMaterial color="#96958a" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 2.03, 0]}>
        <cylinderGeometry args={[1.35, 0.65, 0.2, 18]} />
        <meshStandardMaterial color="#b4b1a3" roughness={0.68} />
      </mesh>
      <mesh ref={water} position={[0, 2.7, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 1.15, 10]} />
        <meshBasicMaterial color="#c6f5f4" />
      </mesh>
      <pointLight position={[0, 2.6, 0]} color="#8bdde6" intensity={10} distance={12} decay={2} />
    </group>
  )
}

function Beach() {
  const waveLines = useRef([])

  useFrame((state) => {
    waveLines.current.forEach((wave, index) => {
      if (wave) {
        wave.position.x = 136 + Math.sin(state.clock.elapsedTime * 0.34 + index * 1.4) * 0.75
      }
    })
  })

  return (
    <group>
      <mesh receiveShadow position={[112, 0.015, 0]}>
        <boxGeometry args={[48, 0.14, 240]} />
        <meshBasicMaterial color="#cdbb91" toneMapped={false} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[196, -0.12, 0]}>
        <planeGeometry args={[240, 300]} />
        <meshBasicMaterial color="#2a718b" toneMapped={false} />
      </mesh>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh
          key={`shore-wave-${index}`}
          ref={(element) => { waveLines.current[index] = element }}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[136, 0.035 + index * 0.003, -100 + index * 22]}
        >
          <planeGeometry args={[0.42, 16]} />
          <meshBasicMaterial color={index % 2 ? '#b7e9ed' : '#f1f0dc'} transparent opacity={0.86} />
        </mesh>
      ))}
      <mesh receiveShadow position={[91, 0.16, 0]}>
        <boxGeometry args={[5, 0.22, 230]} />
        <meshStandardMaterial color="#72583e" roughness={0.86} />
      </mesh>
      {Array.from({ length: 24 }, (_, index) => (
        <mesh key={`boardwalk-plank-${index}`} position={[91, 0.28, -110 + index * 9.5]}>
          <boxGeometry args={[5, 0.04, 0.12]} />
          <meshStandardMaterial color="#c5a77c" roughness={0.88} />
        </mesh>
      ))}
      {[-2.5, 2.5].map((x) => (
        <mesh key={`boardwalk-edge-${x}`} position={[91 + x, 0.28, 0]}>
          <boxGeometry args={[0.16, 0.12, 230]} />
          <meshStandardMaterial color="#493a30" roughness={0.86} />
        </mesh>
      ))}
      {[-95, -60, -25, 18, 58, 96].map((z, index) => (
        <group key={`beach-umbrella-${z}`} position={[108 + (index % 2) * 14, 0, z]}>
          <mesh castShadow position={[0, 1.35, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 2.7, 8]} />
            <meshStandardMaterial color="#5e5143" roughness={0.8} />
          </mesh>
          <mesh castShadow position={[0, 2.65, 0]}>
            <coneGeometry args={[1.45, 0.55, 12]} />
            <meshStandardMaterial color={index % 2 ? '#d9e3dc' : '#b94f4d'} roughness={0.8} />
          </mesh>
          <mesh castShadow position={[-0.2, 0.28, 0]}>
            <boxGeometry args={[1.4, 0.16, 0.58]} />
            <meshStandardMaterial color="#73543f" roughness={0.85} />
          </mesh>
        </group>
      ))}
      <group position={[122, 0, 70]}>
        <mesh castShadow position={[0, 1.5, 0]}>
          <boxGeometry args={[3.8, 2.8, 3.2]} />
          <meshStandardMaterial color="#f0ddba" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0, 3.05, 0]}>
          <coneGeometry args={[2.9, 0.8, 4]} />
          <meshStandardMaterial color="#9b3438" roughness={0.86} />
        </mesh>
        <mesh position={[0, 1.55, 1.62]}>
          <boxGeometry args={[1.5, 0.52, 0.05]} />
          <meshBasicMaterial color="#234b54" />
        </mesh>
      </group>
      {[-78, -38, 4, 44, 84].map((z) => (
        <group key={`beach-bench-${z}`} position={[103, 0, z]}>
          <mesh castShadow position={[0, 0.5, 0]}>
            <boxGeometry args={[2.2, 0.18, 0.72]} />
            <meshStandardMaterial color="#72543f" roughness={0.85} />
          </mesh>
          <mesh castShadow position={[0, 0.82, -0.25]}>
            <boxGeometry args={[2.2, 0.55, 0.14]} />
            <meshStandardMaterial color="#87694d" roughness={0.85} />
          </mesh>
        </group>
      ))}
      <group position={[91, 0, 13]}>
        <mesh castShadow position={[0, 3.5, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 7, 8]} />
          <meshStandardMaterial color="#34383c" roughness={0.75} metalness={0.2} />
        </mesh>
        <CityPoster
          title="Christmas by the sea"
          subtitle="Winter boardwalk"
          color="#9b3438"
          size={[3.5, 2.2]}
          position={[0, 5.25, 0]}
          rotation={-Math.PI / 2}
        />
        <pointLight position={[-0.3, 5.2, 0]} color="#ffd78d" intensity={12} distance={13} decay={2} />
      </group>
      <mesh receiveShadow position={[81.5, 0.04, 0]}>
        <boxGeometry args={[7, 0.22, 220]} />
        <meshStandardMaterial color="#454b51" roughness={0.96} />
      </mesh>
      <mesh receiveShadow position={[81.5, 0.04, 0]}>
        <boxGeometry args={[7, 0.22, 220]} />
        <meshStandardMaterial color="#454b51" roughness={0.96} />
      </mesh>
      <mesh receiveShadow position={[75.8, 0.15, 0]}>
        <boxGeometry args={[1.8, 0.26, 220]} />
        <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[87.2, 0.15, 0]}>
        <boxGeometry args={[1.8, 0.26, 220]} />
        <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
      </mesh>
      {[-70, 70].map((z) => (
        <mesh key={z} receiveShadow position={[-15, 0.04, z]}>
          <boxGeometry args={[190, 0.22, 7]} />
          <meshStandardMaterial color="#454b51" roughness={0.96} />
        </mesh>
      ))}
    </group>
  )
}

function Snowfall({ lowPowerDevice }) {
  const points = useRef()
  const flakeCount = lowPowerDevice ? 100 : 700
  const positions = useMemo(() => {
    const values = new Float32Array(flakeCount * 3)
    for (let i = 0; i < flakeCount; i += 1) {
      values[i * 3] = ((i * 37) % 131) / 131 * 230 - 115
      values[i * 3 + 1] = ((i * 53) % 420) / 10
      values[i * 3 + 2] = ((i * 71) % 137) / 137 * 230 - 115
    }
    return values
  }, [flakeCount])

  useFrame((_, delta) => {
    if (!points.current) return
    const positionAttribute = points.current.geometry.attributes.position
    for (let i = 0; i < positionAttribute.count; i += 1) {
      let y = positionAttribute.getY(i) - delta * (2.4 + (i % 7) * 0.18)
      if (y < 0) {
        y = 38 + (i % 13) * 0.3
        positionAttribute.setX(i, ((i * 37) % 131) / 131 * 230 - 115)
        positionAttribute.setZ(i, ((i * 71) % 137) / 137 * 230 - 115)
      }
      positionAttribute.setY(i, y)
    }
    positionAttribute.needsUpdate = true
  })

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#f4fbff"
        size={0.28}
        sizeAttenuation
        transparent
        opacity={0.82}
        depthWrite={false}
      />
    </points>
  )
}

function Skyline() {
  const buildings = [
    [228, 14, -48, 12, 42, '#3a4b60'],
    [226, 12, -22, 10, 34, '#465467'],
    [230, 16, 4, 12, 49, '#35475a'],
    [226, 13, 30, 11, 38, '#45576a'],
    [230, 15, 56, 12, 45, '#3d4c60'],
  ]

  return (
    <group>
      {buildings.map(([x, width, z, depth, height, color]) => (
        (() => {
          const floors = Array.from({ length: Math.floor((height - 4) / 5) }, (_, row) => 4 + row * 5)
          const frontColumns = Array.from({ length: Math.max(2, Math.floor(width / 3)) }, (_, column) =>
            -width / 2 + (column + 0.5) * width / Math.max(2, Math.floor(width / 3)),
          )
          const sideColumns = Array.from({ length: Math.max(2, Math.floor(depth / 3)) }, (_, column) =>
            -depth / 2 + (column + 0.5) * depth / Math.max(2, Math.floor(depth / 3)),
          )

          return (
            <group key={`${x}-${z}`}>
              <mesh castShadow receiveShadow position={[x, height / 2, z]}>
                <boxGeometry args={[width, height, depth]} />
                <meshStandardMaterial color={color} roughness={0.78} metalness={0.18} />
              </mesh>
              {floors.flatMap((windowY) => [
                ...frontColumns.map((windowX) => (
                  <mesh key={`front-${windowX}-${windowY}`} position={[x + windowX, windowY, z + depth / 2 + 0.04]}>
                    <boxGeometry args={[1.15, 1.35, 0.08]} />
                    <meshBasicMaterial color="#efc775" />
                  </mesh>
                )),
                ...frontColumns.map((windowX) => (
                  <mesh key={`back-${windowX}-${windowY}`} position={[x + windowX, windowY, z - depth / 2 - 0.04]}>
                    <boxGeometry args={[1.15, 1.35, 0.08]} />
                    <meshBasicMaterial color="#efc775" />
                  </mesh>
                )),
                ...sideColumns.flatMap((windowZ) => [-1, 1].map((side) => (
                  <mesh key={`side-${windowZ}-${side}-${windowY}`} position={[x + side * (width / 2 + 0.04), windowY, z + windowZ]}>
                    <boxGeometry args={[0.08, 1.35, 1.15]} />
                    <meshBasicMaterial color="#efc775" />
                  </mesh>
                ))),
              ])}
              <mesh castShadow position={[x, height + 1, z]}>
                <boxGeometry args={[width * 0.72, 2, depth * 0.72]} />
                <meshStandardMaterial color="#536173" roughness={0.8} metalness={0.2} />
              </mesh>
            </group>
          )
        })()
      ))}
    </group>
  )
}

function Crosswalks() {
  const intersectionsX = [-30, 0, 30, 81.5]
  const intersectionsZ = [-70, -30, 0, 30, 70]

  return (
    <>
      {intersectionsZ.flatMap((z) => intersectionsX.flatMap((x) => [
        ...[-1, 1].map((side) => (
          <mesh key={`${x}-${z}-horizontal-${side}`} position={[x + side * 5.2, 0.18, z]}>
            <boxGeometry args={[0.42, 0.035, 7]} />
            <meshStandardMaterial color="#e2e0d9" roughness={0.9} />
          </mesh>
        )),
        ...[-1, 1].map((side) => (
          <mesh key={`${x}-${z}-vertical-${side}`} position={[x, 0.18, z + side * 5.2]}>
            <boxGeometry args={[7, 0.035, 0.42]} />
            <meshStandardMaterial color="#e2e0d9" roughness={0.9} />
          </mesh>
        )),
      ]))}
    </>
  )
}

function Pedestrian({ x, z, axis = 'z', color, phase = 0, scale = 1, travel = 1, route }) {
  const person = useRef()
  const leftLeg = useRef()
  const rightLeg = useRef()

  useFrame((state) => {
    if (!person.current) return
    const time = state.clock.elapsedTime
    if (route?.length > 1) {
      const lengths = route.map((point, index) => {
        const next = route[(index + 1) % route.length]
        return Math.hypot(next[0] - point[0], next[1] - point[1])
      })
      const totalLength = lengths.reduce((sum, length) => sum + length, 0)
      let distance = (time * 0.72 + phase) % totalLength
      let segment = 0
      while (distance > lengths[segment]) {
        distance -= lengths[segment]
        segment += 1
      }
      const start = route[segment]
      const end = route[(segment + 1) % route.length]
      const progress = distance / lengths[segment]
      person.current.position.x = start[0] + (end[0] - start[0]) * progress
      person.current.position.z = start[1] + (end[1] - start[1]) * progress
      person.current.rotation.y = Math.atan2(end[0] - start[0], end[1] - start[1])
    } else {
      const movement = Math.sin(time * 0.38 + phase)
      const offset = movement * Math.min(travel, 1.1)
      person.current.position[axis] = (axis === 'z' ? z : x) + offset
      const direction = Math.cos(time * 0.38 + phase) >= 0 ? 1 : -1
      person.current.rotation.y = axis === 'z'
        ? (direction > 0 ? 0 : Math.PI)
        : direction * Math.PI / 2
    }
    person.current.position.y = 0.06 + Math.abs(Math.sin(time * 6 + phase)) * 0.035
    const stride = Math.sin(time * 8 + phase) * 0.42
    if (leftLeg.current) leftLeg.current.rotation.x = stride
    if (rightLeg.current) rightLeg.current.rotation.x = -stride
  })

  return (
    <group ref={person} position={[x, 0.06, z]} scale={scale}>
      <mesh castShadow position={[0, 0.68, 0]}>
        <capsuleGeometry args={[0.28, 0.55, 4, 8]} />
        <meshStandardMaterial color={color} roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 1.24, 0.02]}>
        <sphereGeometry args={[0.24, 12, 10]} />
        <meshStandardMaterial color="#e5bea0" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0, 1.38, 0.02]}>
        <sphereGeometry args={[0.25, 10, 8]} />
        <meshStandardMaterial color="#41362f" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 1.51, 0.02]}>
        <cylinderGeometry args={[0.2, 0.22, 0.16, 10]} />
        <meshStandardMaterial color="#b3423f" roughness={0.84} />
      </mesh>
      <group ref={leftLeg} position={[-0.14, 0.24, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.09, 0.3, 3, 6]} />
          <meshStandardMaterial color="#343b45" roughness={0.88} />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.14, 0.24, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.09, 0.3, 3, 6]} />
          <meshStandardMaterial color="#343b45" roughness={0.88} />
        </mesh>
      </group>
    </group>
  )
}

function CityEnvironment({ lowPowerDevice }) {
  const junctionLamps = [-30, 0, 30].flatMap((x) =>
    [-30, 0, 30].flatMap((z) =>
      [-1, 1].map((side) => [x + side * 4.8, z + side * 4.8]),
    ),
  )

  return (
    <>
      <mesh position={[-22, 39, -82]}>
        <sphereGeometry args={[3.2, 20, 16]} />
        <meshBasicMaterial color="#f4e9c2" />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]}>
        <planeGeometry args={[260, 240]} />
        <meshStandardMaterial color="#35463f" roughness={1} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[76, -0.1, 47]}>
        <planeGeometry args={[16, 35]} />
        <meshStandardMaterial color="#b7ad98" roughness={0.98} />
      </mesh>

      <mesh receiveShadow position={[0, 0.04, 0]}>
        <boxGeometry args={[10, 0.22, 160]} />
        <meshStandardMaterial color="#41474d" roughness={0.96} />
      </mesh>
      <mesh receiveShadow position={[-12, 0.04, 0]}>
        <boxGeometry args={[190, 0.22, 10]} />
        <meshStandardMaterial color="#30373c" roughness={0.96} />
      </mesh>

      {[-30, 30].map((x) => (
        <mesh key={`street-x-${x}`} receiveShadow position={[x, 0.04, 0]}>
          <boxGeometry args={[7, 0.22, 160]} />
          <meshStandardMaterial color="#454b51" roughness={0.96} />
        </mesh>
      ))}
      {[-30, 30].map((z) => (
        <mesh key={`street-z-${z}`} receiveShadow position={[-12, 0.04, z]}>
          <boxGeometry args={[190, 0.22, 7]} />
          <meshStandardMaterial color="#454b51" roughness={0.96} />
        </mesh>
      ))}

      {[-6.3, 6.3].map((x) => (
        <mesh key={`avenue-walk-${x}`} receiveShadow position={[x, 0.16, 0]}>
          <boxGeometry args={[2, 0.28, 160]} />
          <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
        </mesh>
      ))}
      {[-6.3, 6.3].map((z) => (
        <mesh key={`cross-walk-${z}`} receiveShadow position={[-12, 0.16, z]}>
          <boxGeometry args={[190, 0.28, 2]} />
          <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
        </mesh>
      ))}
      {[-35.2, -24.8, 24.8, 35.2].map((x) => (
        <mesh key={`sidewalk-vertical-${x}`} receiveShadow position={[x, 0.15, 0]}>
          <boxGeometry args={[1.8, 0.26, 160]} />
          <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
        </mesh>
      ))}
      {[-35.2, -24.8, 24.8, 35.2].map((z) => (
        <mesh key={`sidewalk-horizontal-${z}`} receiveShadow position={[-12, 0.15, z]}>
          <boxGeometry args={[190, 0.26, 1.8]} />
          <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
        </mesh>
      ))}
      {[-75, 75].map((z) => (
        <mesh key={`outer-sidewalk-${z}`} receiveShadow position={[-12, 0.15, z]}>
          <boxGeometry args={[190, 0.26, 1.8]} />
          <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
        </mesh>
      ))}

      {[-5.1, 5.1].map((x) => (
        <mesh key={`avenue-edge-${x}`} position={[x, 0.16, 0]}>
          <boxGeometry args={[0.16, 0.08, 160]} />
          <meshStandardMaterial color="#dedbd1" roughness={0.9} />
        </mesh>
      ))}
      {[-5.1, 5.1].map((z) => (
        <mesh key={`cross-edge-${z}`} position={[-12, 0.16, z]}>
          <boxGeometry args={[190, 0.08, 0.16]} />
          <meshStandardMaterial color="#dedbd1" roughness={0.9} />
        </mesh>
      ))}
      {[-33.5, -26.5, 26.5, 33.5].map((x) => (
        <mesh key={`side-street-edge-${x}`} position={[x, 0.17, 0]}>
          <boxGeometry args={[0.14, 0.04, 160]} />
          <meshStandardMaterial color="#dedbd1" roughness={0.9} />
        </mesh>
      ))}
      {[-33.5, -26.5, 26.5, 33.5, -73.5, -66.5, 66.5, 73.5].map((z) => (
        <mesh key={`east-street-edge-${z}`} position={[-12, 0.17, z]}>
          <boxGeometry args={[190, 0.04, 0.14]} />
          <meshStandardMaterial color="#dedbd1" roughness={0.9} />
        </mesh>
      ))}

      {[-2.4, 2.4].map((x) => (
        <mesh key={`avenue-line-${x}`} position={[x, 0.17, 0]}>
          <boxGeometry args={[0.12, 0.035, 160]} />
          <meshStandardMaterial color="#dfc77e" roughness={0.88} />
        </mesh>
      ))}
      {[-2.4, 2.4].map((z) => (
        <mesh key={`cross-line-${z}`} position={[-12, 0.17, z]}>
          <boxGeometry args={[190, 0.035, 0.12]} />
          <meshStandardMaterial color="#dfc77e" roughness={0.88} />
        </mesh>
      ))}

      {[-70, -30, 30, 70].flatMap((z) =>
        Array.from({ length: 14 }, (_, index) => (
          <mesh key={`east-road-mark-${z}-${index}`} position={[-101 + index * 14, 0.17, z]}>
            <boxGeometry args={[7, 0.035, 0.12]} />
            <meshStandardMaterial color="#dfc77e" roughness={0.88} />
          </mesh>
        )),
      )}
      {[-30, 30].flatMap((x) =>
        Array.from({ length: 12 }, (_, index) => (
          <mesh key={`north-road-mark-${x}-${index}`} position={[x, 0.17, -74 + index * 13]}>
            <boxGeometry args={[0.12, 0.035, 6]} />
            <meshStandardMaterial color="#dfc77e" roughness={0.88} />
          </mesh>
        )),
      )}
      {[-1, 1].flatMap((side) =>
        [-70, -30, 0, 30, 70].flatMap((z) => (
          <mesh key={`bridge-edge-${side}-${z}`} position={[48 + side * 5.05, 0.17, z]}>
            <boxGeometry args={[0.14, 0.04, 9.8]} />
            <meshStandardMaterial color="#dedbd1" roughness={0.9} />
          </mesh>
        )),
      )}
      {[-30, 0, 30].flatMap((z) => [-1, 1].map((side) => (
        <mesh key={`riverwalk-edge-${z}-${side}`} position={[48 + side * 6.3, 0.17, z]}>
          <boxGeometry args={[0.12, 0.04, 10]} />
          <meshStandardMaterial color="#dedbd1" roughness={0.9} />
        </mesh>
      )))}
      <Crosswalks />

      {[-1, 1].flatMap((direction) => [-30, 0, 30].map((x) => (
        <RoadEndPosts
          key={`north-south-road-end-${direction}-${x}`}
          position={[x, 0.02, direction * 79.2]}
          width={x === 0 ? 10 : 7}
        />
      )))}
      {[0, -30, 30, -70, 70].map((z) => (
        <RoadEndPosts
          key={`west-road-end-${z}`}
          position={[-106.2, 0.02, z]}
          width={z === 0 ? 10 : 7}
          rotation={Math.PI / 2}
        />
      ))}
      {[-1, 1].map((direction) => (
        <RoadEndPosts
          key={`coast-road-end-${direction}`}
          position={[81.5, 0.02, direction * 109.2]}
          width={7}
        />
      ))}
      {[-1, 1].map((direction) => (
        <RoadEndPosts
          key={`boardwalk-end-${direction}`}
          position={[91, 0.02, direction * 114]}
          width={5}
        />
      ))}

      {[-70, -30, 0, 30, 70].map((z) => (
        <group key={`bridge-${z}`}>
          <mesh receiveShadow position={[48, 0.04, z]}>
            <boxGeometry args={[15, 0.22, 10]} />
            <meshStandardMaterial color="#343b40" roughness={0.92} />
          </mesh>
          <mesh position={[48, 0.17, z]}>
            <boxGeometry args={[0.14, 0.04, 9.5]} />
            <meshStandardMaterial color="#dfc77e" roughness={0.9} />
          </mesh>
          {[-4.7, 4.7].map((side) => (
            <mesh key={side} castShadow position={[48, 0.62, z + side]}>
              <boxGeometry args={[14.5, 0.12, 0.18]} />
              <meshStandardMaterial color="#b9b9b1" roughness={0.8} metalness={0.1} />
            </mesh>
          ))}
        </group>
      ))}

      <mesh receiveShadow position={[48, 0.04, 0]}>
        <boxGeometry args={[10, 0.16, 184]} />
        <meshStandardMaterial color="#28516a" roughness={0.2} metalness={0.16} />
      </mesh>
      <mesh receiveShadow position={[41.7, 0.15, 0]}>
        <boxGeometry args={[2.2, 0.26, 184]} />
        <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[54.3, 0.15, 0]}>
        <boxGeometry args={[2.2, 0.26, 184]} />
        <meshStandardMaterial color="#a5a7a5" roughness={0.95} />
      </mesh>

      <HolidayPark />
      <CityFountain />
      <Beach />
      <Skyline />

      {junctionLamps.map(([x, z]) => (
        <StreetLamp key={`junction-${x}-${z}`} position={[x, 0.25, z]} />
      ))}
      {[
        [-35.2, -44], [-35.2, 44], [35.2, -44], [35.2, 44],
        [74.5, -90], [87, -90], [74.5, -50], [87, -50],
        [74.5, -10], [87, -10], [74.5, 30], [87, 30],
        [74.5, 70], [87, 70], [-15, -75], [-15, 75],
        [45, -75], [45, 75], [-72, -6.3], [-108, -6.3],
        [-72, 6.3], [-108, 6.3],
        ...[-1, 1].flatMap((direction) =>
          [-30, 0, 30].flatMap((x) => [
            [x - (x === 0 ? 6.3 : 5.2), direction * 76],
            [x + (x === 0 ? 6.3 : 5.2), direction * 76],
          ]),
        ),
        ...[0, -30, 30, -70, 70].flatMap((z) => [
          [-104.5, z - (z === 0 ? 6.3 : 5.2)],
          [-104.5, z + (z === 0 ? 6.3 : 5.2)],
        ]),
        [75.8, -108], [87.2, -108], [75.8, 108], [87.2, 108],
        [89.5, -111], [89.5, 111],
        ...[-105, -80, -55, -30, -5, 20, 45, 70, 95].map((z) => [89.5, z]),
        [94, -70], [94, 0], [94, 70],
      ].map((position) => (
        <StreetLamp key={position.join(',')} position={[position[0], 0.25, position[1]]} />
      ))}

      {[
        { x: -35.2, z: -18, color: '#315d79', phase: 0 },
        { x: 35.2, z: 18, color: '#8b4c42', phase: 2 },
        { x: 6.3, z: -16, color: '#556b4c', phase: 4 },
        { x: 75.8, z: -35, color: '#594a73', phase: 1 },
        { x: -100, z: 6.3, axis: 'x', color: '#8b6048', phase: 3 },
        { x: 103, z: 35, color: '#315d79', phase: 5 },
        { x: 109, z: 54, color: '#9b4e45', phase: 6 },
        { x: 116, z: 74, color: '#486d68', phase: 7 },
        { x: 103, z: -28, color: '#82634c', phase: 8 },
        { x: 35.2, z: -48, color: '#8c5947', phase: 0.5 },
        { x: -35.2, z: 52, color: '#475e79', phase: 1.5 },
        { x: 6.3, z: 45, axis: 'x', color: '#a04d43', phase: 2.5 },
        { x: -6.3, z: -48, axis: 'x', color: '#6e6a46', phase: 3.5 },
        { x: 41.7, z: -42, color: '#6d5477', phase: 4.5 },
        { x: 54.3, z: 48, color: '#52705a', phase: 5.5 },
        { x: 87.2, z: -35, color: '#a46d45', phase: 6.5 },
        { x: 87.2, z: 52, color: '#69567c', phase: 7.5 },
        { x: 35.2, z: -2, axis: 'x', color: '#586c55', phase: 8.5 },
        { x: -35.2, z: -2, axis: 'x', color: '#80624b', phase: 9.5 },
        { x: -35.2, z: -48, color: '#436a7b', phase: 10.5 },
        { x: 35.2, z: 50, color: '#a04d43', phase: 11.5 },
        { x: -35.2, z: 72, color: '#4d6c61', phase: 12.5 },
        { x: 6.3, z: -72, axis: 'x', color: '#8b5a48', phase: 13.5 },
      ].filter((_, index) => !lowPowerDevice || index % 3 === 0)
        .map((pedestrian) => <Pedestrian key={`${pedestrian.x}-${pedestrian.z}`} {...pedestrian} />)}
      <group position={[12, 0, -9]}>
        <mesh castShadow position={[0, 3.6, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 7.2, 8]} />
          <meshStandardMaterial color="#30383e" roughness={0.72} metalness={0.18} />
        </mesh>
        <CityPoster
          title="Merry Christmas"
          subtitle="Downtown winter festival"
          color="#a32932"
          size={[5.2, 2.8]}
          position={[0, 5.7, 0]}
          rotation={-Math.PI / 2}
        />
      </group>
      <CityTraffic lowPowerDevice={lowPowerDevice} />
      <Snowfall lowPowerDevice={lowPowerDevice} />
    </>
  )
}

export default CityEnvironment
