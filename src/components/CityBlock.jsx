import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import CityPoster from './CityPoster'
import neighborhoodBuildings from '../data/neighborhoodBuildings'

function Storefront({ position, wallColor, trimColor, windowColor, signColor, label }) {
  const signTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 96
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Unable to create the storefront sign canvas.')
    context.fillStyle = signColor
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#fff2d6'
    context.font = 'bold 62px Georgia'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(label, canvas.width / 2, canvas.height / 2)
    return new THREE.CanvasTexture(canvas)
  }, [label, signColor])

  useEffect(() => () => signTexture.dispose(), [signTexture])

  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.12, 0]}>
        <boxGeometry args={[13, 0.22, 10.8]} />
        <meshStandardMaterial color="#8b8d89" roughness={0.92} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 5.2, 0]}>
        <boxGeometry args={[11.8, 10.2, 9.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.86} />
      </mesh>
      <mesh castShadow position={[0, 10.45, 0]}>
        <boxGeometry args={[12.2, 0.3, 9.6]} />
        <meshStandardMaterial color="#343d46" roughness={0.78} metalness={0.15} />
      </mesh>
      <mesh receiveShadow position={[0, 10.62, 0]}>
        <boxGeometry args={[11.7, 0.12, 9.1]} />
        <meshStandardMaterial color="#e2e0d7" roughness={0.95} />
      </mesh>

      {[2.25, 5.15, 8.05].map((height) => (
        <group key={height}>
          {[-3.4, 3.4].map((x) => (
            <group key={x} position={[x, height, 4.65]}>
              <mesh castShadow>
                <boxGeometry args={[2.1, 2.15, 0.18]} />
                <meshStandardMaterial
                  color={windowColor}
                  emissive="#d79c51"
                  emissiveIntensity={0.34}
                  roughness={0.28}
                />
              </mesh>
              <mesh position={[0, 0, 0.12]}>
                <boxGeometry args={[0.12, 2.1, 0.1]} />
                <meshStandardMaterial color={trimColor} roughness={0.8} />
              </mesh>
              <mesh position={[0, 0, 0.12]}>
                <boxGeometry args={[2.05, 0.12, 0.1]} />
                <meshStandardMaterial color={trimColor} roughness={0.8} />
              </mesh>
              <mesh castShadow position={[0, -1.28, 0.15]}>
                <boxGeometry args={[2.45, 0.16, 0.5]} />
                <meshStandardMaterial color={trimColor} roughness={0.82} />
              </mesh>
            </group>
          ))}
          {height > 2.25 && (
            <>
              <mesh castShadow position={[0, height, 4.7]}>
                <boxGeometry args={[2.15, 2.15, 0.2]} />
                <meshStandardMaterial color="#352c29" roughness={0.72} />
              </mesh>
              <mesh position={[0.68, height, 4.84]}>
                <boxGeometry args={[0.08, 2.1, 0.08]} />
                <meshStandardMaterial color={trimColor} roughness={0.78} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {[-1, 1].flatMap((side) => [-2.25, 2.25].flatMap((windowZ) => [2.25, 5.15, 8.05].map((height) => (
        <group
          key={`side-window-${side}-${windowZ}-${height}`}
          position={[side * 5.96, height, windowZ]}
          rotation={[0, side * Math.PI / 2, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[2.1, 2.15, 0.18]} />
            <meshStandardMaterial
              color={windowColor}
              emissive="#d79c51"
              emissiveIntensity={0.34}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <boxGeometry args={[0.12, 2.1, 0.1]} />
            <meshStandardMaterial color={trimColor} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <boxGeometry args={[2.05, 0.12, 0.1]} />
            <meshStandardMaterial color={trimColor} roughness={0.8} />
          </mesh>
        </group>
      ))))}
      {[-3.4, 3.4].flatMap((windowX) => [2.25, 5.15, 8.05].map((height) => (
        <group
          key={`back-window-${windowX}-${height}`}
          position={[windowX, height, -4.66]}
          rotation={[0, Math.PI, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[2.1, 2.15, 0.18]} />
            <meshStandardMaterial
              color={windowColor}
              emissive="#d79c51"
              emissiveIntensity={0.34}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <boxGeometry args={[0.12, 2.1, 0.1]} />
            <meshStandardMaterial color={trimColor} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <boxGeometry args={[2.05, 0.12, 0.1]} />
            <meshStandardMaterial color={trimColor} roughness={0.8} />
          </mesh>
        </group>
      )))}
      <CityPoster
        title={label}
        subtitle="Open late"
        color={signColor}
        size={[1.35, 1.75]}
        position={[0, 5.2, -4.67]}
        rotation={Math.PI}
      />
      {[-1, 1].map((side) => (
        <CityPoster
          key={`store-poster-${side}`}
          title={side < 0 ? 'Holiday deals' : 'Warm inside'}
          subtitle={label}
          color={signColor}
          size={[1.35, 1.75]}
          position={[side * 5.97, 5.2, 0]}
          rotation={side * Math.PI / 2}
        />
      ))}

      <mesh castShadow position={[0, 1.65, 4.7]}>
        <boxGeometry args={[1.75, 3.25, 0.22]} />
        <meshStandardMaterial color="#342d2a" roughness={0.72} />
      </mesh>
      <mesh position={[0.53, 1.65, 4.83]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#d8ae5b" metalness={0.42} roughness={0.38} />
      </mesh>
      <mesh castShadow position={[0, 3.45, 4.95]}>
        <boxGeometry args={[2.6, 0.2, 0.6]} />
        <meshStandardMaterial color={trimColor} roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 4.05, 5]}>
        <boxGeometry args={[9.2, 0.22, 0.7]} />
        <meshStandardMaterial color={signColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, 4.05, 5.37]}>
        <planeGeometry args={[4.2, 0.65]} />
        <meshBasicMaterial map={signTexture} toneMapped={false} />
      </mesh>
      <mesh castShadow position={[0, 9.4, 4.72]}>
        <boxGeometry args={[10.8, 0.2, 0.2]} />
        <meshStandardMaterial color={trimColor} roughness={0.86} />
      </mesh>
      {[-2.1, 2.1].map((x) => (
        <mesh key={`billboard-support-${x}`} castShadow position={[x, 11.08, 4.78]}>
          <boxGeometry args={[0.16, 0.85, 0.16]} />
          <meshStandardMaterial color="#343d46" roughness={0.72} metalness={0.2} />
        </mesh>
      ))}
      <CityPoster
        title={label}
        subtitle="Holiday nights"
        color={signColor}
        size={[4.8, 1.9]}
        position={[0, 12.05, 4.78]}
      />
      <mesh castShadow position={[0, 0.5, 5.4]}>
        <boxGeometry args={[3, 0.2, 1.7]} />
        <meshStandardMaterial color="#858782" roughness={0.94} />
      </mesh>
      <mesh castShadow position={[0, 0.78, 6.28]}>
        <boxGeometry args={[2.25, 0.12, 0.35]} />
        <meshStandardMaterial color="#9b3438" roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 0.98, 6.28]}>
        <boxGeometry args={[2.25, 0.28, 0.25]} />
        <meshStandardMaterial color="#294b42" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, 0.14, 7.2]}>
        <boxGeometry args={[9.2, 0.12, 3.1]} />
        <meshStandardMaterial color="#77766e" roughness={0.94} />
      </mesh>
      <mesh castShadow position={[0, 0.86, 8.1]}>
        <cylinderGeometry args={[0.72, 0.78, 0.16, 16]} />
        <meshStandardMaterial color="#57483a" roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 0.5, 8.1]}>
        <cylinderGeometry args={[0.12, 0.16, 0.62, 10]} />
        <meshStandardMaterial color="#4c4036" roughness={0.85} />
      </mesh>
      {[-1.35, 1.35].map((x) => (
        <group key={x} position={[x, 0, 8.1]}>
          <mesh castShadow position={[0, 0.5, 0]}>
            <boxGeometry args={[0.8, 0.14, 0.8]} />
            <meshStandardMaterial color="#5c493b" roughness={0.82} />
          </mesh>
          <mesh castShadow position={[0, 0.85, -0.3]}>
            <boxGeometry args={[0.8, 0.62, 0.12]} />
            <meshStandardMaterial color="#674e3d" roughness={0.84} />
          </mesh>
        </group>
      ))}
      <group position={[-1.35, 0.57, 8.1]}>
        <mesh castShadow position={[0, 0.45, 0]}>
          <capsuleGeometry args={[0.24, 0.42, 4, 8]} />
          <meshStandardMaterial color="#456f71" roughness={0.82} />
        </mesh>
        <mesh castShadow position={[0, 0.95, 0.02]}>
          <sphereGeometry args={[0.19, 12, 10]} />
          <meshStandardMaterial color="#dcb798" roughness={0.86} />
        </mesh>
        <mesh castShadow position={[0, 1.06, -0.04]}>
          <sphereGeometry args={[0.2, 10, 8]} />
          <meshStandardMaterial color="#47362d" roughness={0.9} />
        </mesh>
      </group>
    </group>
  )
}

function NeighborhoodBuilding({ position, color, front = 1 }) {
  const frontZ = front * 4.65
  const windowPositions = [-2.7, 2.7]

  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.12, 0]}>
        <boxGeometry args={[11.5, 0.22, 10.5]} />
        <meshStandardMaterial color="#8b8d89" roughness={0.92} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 4.35, 0]}>
        <boxGeometry args={[9.8, 8.3, 8.8]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      <mesh castShadow position={[0, 8.62, 0]}>
        <boxGeometry args={[10.2, 0.28, 9.2]} />
        <meshStandardMaterial color="#343d46" roughness={0.82} />
      </mesh>
      {[2.6, 5.7].map((height) => windowPositions.map((x) => (
        <group key={`${height}-${x}`} position={[x, height, frontZ]} rotation={[0, front < 0 ? Math.PI : 0, 0]}>
          <mesh>
            <boxGeometry args={[1.8, 1.65, 0.12]} />
            <meshStandardMaterial color="#eccb91" emissive="#d79c51" emissiveIntensity={0.22} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[0.1, 1.6, 0.08]} />
            <meshStandardMaterial color="#d2c2a9" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[1.75, 0.1, 0.08]} />
            <meshStandardMaterial color="#d2c2a9" roughness={0.82} />
          </mesh>
        </group>
      )))}
      <mesh castShadow position={[0, 1.35, front * 4.55]}>
        <boxGeometry args={[1.5, 2.7, 0.18]} />
        <meshStandardMaterial color="#352c29" roughness={0.76} />
      </mesh>
      <mesh receiveShadow position={[0, 0.2, front * 6.1]}>
        <boxGeometry args={[3.2, 0.24, 2.1]} />
        <meshStandardMaterial color="#77766e" roughness={0.94} />
      </mesh>
      <mesh castShadow position={[0, 3.2, front * 4.72]}>
        <boxGeometry args={[6.8, 0.22, 0.36]} />
        <meshStandardMaterial color="#a43d3c" roughness={0.78} />
      </mesh>
    </group>
  )
}

function CityBlock() {
  const storefronts = [
    { x: -96, z: -16, wallColor: '#77685d', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#315b79', label: 'BOOKS' },
    { x: -81, z: -16, wallColor: '#8a6558', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#756043', label: 'RECORDS' },
    { x: -63, z: -16, wallColor: '#906955', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#9b3438', label: 'CAFE' },
    { x: -48, z: -16, wallColor: '#9b7863', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#9b3438', label: 'BAKERY' },
    { x: -63, z: -48, wallColor: '#746c5d', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#315b79', label: 'PHARMACY' },
    { x: -48, z: -48, wallColor: '#8b5d49', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#9b3438', label: 'PIZZA SHOP' },
    { x: -96, z: 16, wallColor: '#77645a', trimColor: '#c9bba5', windowColor: '#e9c27d', signColor: '#294b42', label: 'FLOWERS' },
    { x: -81, z: 16, wallColor: '#806b5e', trimColor: '#c9bba5', windowColor: '#e9c27d', signColor: '#7b3d42', label: 'CINEMA' },
    { x: -63, z: 16, wallColor: '#76645a', trimColor: '#c9bba5', windowColor: '#e9c27d', signColor: '#294b42', label: 'DINER' },
    { x: -48, z: 16, wallColor: '#806b5e', trimColor: '#c9bba5', windowColor: '#e9c27d', signColor: '#294b42', label: 'MARKET' },
    { x: 64, z: -16, wallColor: '#7a6451', trimColor: '#d2c2a9', windowColor: '#eccb91', signColor: '#315b79', label: 'WATERFRONT MARKET' },
    { x: 64, z: 16, wallColor: '#836750', trimColor: '#c9bba5', windowColor: '#e9c27d', signColor: '#9b3438', label: 'SOUVENIRS' },
  ]

  return (
    <>
      {storefronts.map((storefront) => (
        <Storefront
          key={`${storefront.label}-${storefront.x}-${storefront.z}`}
          position={[storefront.x, 0, storefront.z]}
          wallColor={storefront.wallColor}
          trimColor={storefront.trimColor}
          windowColor={storefront.windowColor}
          signColor={storefront.signColor}
          label={storefront.label}
        />
      ))}
      {neighborhoodBuildings.map((building) => (
        <NeighborhoodBuilding
          key={`neighborhood-${building.x}-${building.z}`}
          position={[building.x, 0, building.z]}
          color={building.color}
          front={building.front}
        />
      ))}
    </>
  )
}

export default CityBlock
