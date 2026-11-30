import CityPoster from './CityPoster'

function CityHouse({ home }) {
  const { x, z, wall, roof, rotation = 0 } = home

  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]} scale={[1.5, 1, 1.5]}>
      <mesh receiveShadow position={[0, 0.1, 0]}>
        <boxGeometry args={[12, 0.2, 12]} />
        <meshStandardMaterial color="#b4b1a9" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, 0.21, 0]}>
        <boxGeometry args={[10.8, 0.12, 10.8]} />
        <meshStandardMaterial color="#353b3a" roughness={0.92} />
      </mesh>

      <mesh castShadow receiveShadow position={[0, 5.2, 0]}>
        <boxGeometry args={[9.6, 10.2, 8.4]} />
        <meshStandardMaterial color={wall} roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 10.4, 0]}>
        <boxGeometry args={[10, 0.45, 8.8]} />
        <meshStandardMaterial color={roof} roughness={0.86} />
      </mesh>
      <mesh receiveShadow position={[0, 10.66, 0]}>
        <boxGeometry args={[9.45, 0.08, 8.2]} />
        <meshStandardMaterial color="#e5e9e7" roughness={0.92} />
      </mesh>
      {[-4.7, 4.7].map((xEdge) => (
        <mesh key={xEdge} castShadow position={[xEdge, 10.9, 0]}>
          <boxGeometry args={[0.22, 0.7, 8.7]} />
          <meshStandardMaterial color={roof} roughness={0.86} />
        </mesh>
      ))}
      {[-4.25, 4.25].map((zEdge) => (
        <mesh key={zEdge} castShadow position={[0, 10.9, zEdge]}>
          <boxGeometry args={[9.2, 0.7, 0.22]} />
          <meshStandardMaterial color={roof} roughness={0.86} />
        </mesh>
      ))}

      {[-3.1, 3.1].map((windowX) => [2.4, 5.2, 8].map((windowY) => (
        <group key={`${windowX}-${windowY}`} position={[windowX, windowY, 4.25]}>
          <mesh castShadow>
            <boxGeometry args={[1.65, 1.95, 0.16]} />
            <meshStandardMaterial
              color="#f4c985"
              emissive="#d79c51"
              emissiveIntensity={0.22}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0, 0.1]}>
            <boxGeometry args={[0.12, 1.9, 0.12]} />
            <meshStandardMaterial color="#e2d0b1" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <boxGeometry args={[1.6, 0.12, 0.12]} />
            <meshStandardMaterial color="#e2d0b1" roughness={0.82} />
          </mesh>
        </group>
      )))}

      {[-1, 1].flatMap((side) => [-2.25, 2.25].flatMap((windowZ) => [2.4, 5.2, 8].map((windowY) => (
        <group
          key={`side-window-${side}-${windowZ}-${windowY}`}
          position={[side * 4.85, windowY, windowZ]}
          rotation={[0, side * Math.PI / 2, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[1.65, 1.95, 0.16]} />
            <meshStandardMaterial
              color="#f4c985"
              emissive="#d79c51"
              emissiveIntensity={0.22}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0, 0.1]}>
            <boxGeometry args={[0.12, 1.9, 0.12]} />
            <meshStandardMaterial color="#e2d0b1" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <boxGeometry args={[1.6, 0.12, 0.12]} />
            <meshStandardMaterial color="#e2d0b1" roughness={0.82} />
          </mesh>
        </group>
      ))))}
      {[-3.1, 3.1].map((windowX) => [2.4, 5.2, 8].map((windowY) => (
        <group
          key={`back-window-${windowX}-${windowY}`}
          position={[windowX, windowY, -4.25]}
          rotation={[0, Math.PI, 0]}
        >
          <mesh castShadow>
            <boxGeometry args={[1.65, 1.95, 0.16]} />
            <meshStandardMaterial
              color="#f4c985"
              emissive="#d79c51"
              emissiveIntensity={0.22}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0, 0.1]}>
            <boxGeometry args={[0.12, 1.9, 0.12]} />
            <meshStandardMaterial color="#e2d0b1" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <boxGeometry args={[1.6, 0.12, 0.12]} />
            <meshStandardMaterial color="#e2d0b1" roughness={0.82} />
          </mesh>
        </group>
      )))}
      <CityPoster
        title="Holiday"
        subtitle="Tree lighting"
        color="#235544"
        position={[0, 5.6, -4.31]}
        rotation={Math.PI}
      />
      {[-1, 1].map((side) => (
        <CityPoster
          key={`house-poster-${side}`}
          title={side < 0 ? 'Winter market' : 'Live music'}
          subtitle={side < 0 ? 'This weekend' : 'Tonight 8 pm'}
          color={side < 0 ? '#8a3d39' : '#294b68'}
          size={[1.35, 1.75]}
          position={[side * 4.86, 5.6, 0]}
          rotation={side * Math.PI / 2}
        />
      ))}

      <mesh castShadow position={[0, 1.65, 4.28]}>
        <boxGeometry args={[1.8, 3.3, 0.18]} />
        <meshStandardMaterial color="#342d2a" roughness={0.72} />
      </mesh>
      <mesh castShadow position={[0, 2.45, 4.4]}>
        <torusGeometry args={[0.42, 0.09, 8, 16]} />
        <meshStandardMaterial color="#28634b" roughness={0.84} />
      </mesh>
      <mesh castShadow position={[0, 2.02, 4.52]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#b7373c" roughness={0.65} />
      </mesh>
      <mesh position={[0.5, 1.65, 4.39]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#d8ae5b" metalness={0.42} roughness={0.38} />
      </mesh>
      <mesh castShadow position={[0, 3.48, 4.55]}>
        <boxGeometry args={[2.3, 0.22, 0.5]} />
        <meshStandardMaterial color="#34353b" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 0.28, 5.9]}>
        <boxGeometry args={[3.5, 0.28, 2.8]} />
        <meshStandardMaterial color="#77766e" roughness={0.94} />
      </mesh>
      <mesh castShadow position={[0, 0.88, 6.8]}>
        <boxGeometry args={[2.4, 0.12, 0.6]} />
        <meshStandardMaterial color="#675044" roughness={0.85} />
      </mesh>
      {[-4.1, 4.1].map((xCorner) => (
        <mesh key={xCorner} castShadow position={[xCorner, 0.8, 6.1]}>
          <boxGeometry args={[0.14, 1.6, 0.14]} />
          <meshStandardMaterial color="#eee0c7" roughness={0.8} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 1.6, 6.1]}>
        <boxGeometry args={[8.3, 0.14, 0.14]} />
        <meshStandardMaterial color="#eee0c7" roughness={0.8} />
      </mesh>

      <mesh castShadow position={[-3.65, 4.7, 4.55]}>
        <boxGeometry args={[1.15, 2.45, 0.65]} />
        <meshStandardMaterial color="#403832" roughness={0.74} metalness={0.18} />
      </mesh>
      {[-1.2, 0, 1.2].map((level, index) => (
        <mesh
          key={level}
          castShadow
          position={[-3.65, 3.75 + index * 2.15, 4.95]}
        >
          <boxGeometry args={[1.5, 0.14, 1.3]} />
          <meshStandardMaterial color="#4d4741" roughness={0.75} metalness={0.15} />
        </mesh>
      ))}
      {[-3.9, -3.4].map((xPole) => (
        <mesh key={xPole} castShadow position={[xPole, 4.6, 4.45]}>
          <cylinderGeometry args={[0.055, 0.055, 6.8, 6]} />
          <meshStandardMaterial color="#45433f" roughness={0.72} metalness={0.2} />
        </mesh>
      ))}

      <mesh castShadow position={[2.25, 0.9, 6.8]}>
        <cylinderGeometry args={[0.42, 0.5, 0.8, 10]} />
        <meshStandardMaterial color="#57443b" roughness={0.86} />
      </mesh>
      <mesh castShadow position={[2.25, 1.65, 6.8]}>
        <icosahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial color="#3f7053" roughness={0.95} flatShading />
      </mesh>
      <mesh castShadow position={[-2.25, 0.9, 6.8]}>
        <cylinderGeometry args={[0.42, 0.5, 0.8, 10]} />
        <meshStandardMaterial color="#57443b" roughness={0.86} />
      </mesh>
      <mesh castShadow position={[-2.25, 1.65, 6.8]}>
        <icosahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial color="#3f7053" roughness={0.95} flatShading />
      </mesh>
    </group>
  )
}

export default CityHouse
