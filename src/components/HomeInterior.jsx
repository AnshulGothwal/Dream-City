function HomeInterior({ home }) {
  return (
    <group>
      <mesh receiveShadow position={[0, -0.12, 0]}>
        <boxGeometry args={[12, 0.25, 12]} />
        <meshStandardMaterial color="#b88f69" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, 0.02, 0]}>
        <boxGeometry args={[10.8, 0.08, 10.8]} />
        <meshStandardMaterial color="#e2c99e" roughness={0.9} />
      </mesh>

      <mesh receiveShadow position={[-5.7, 1.8, 0]}>
        <boxGeometry args={[0.3, 3.6, 11.6]} />
        <meshStandardMaterial color={home.wall} roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[5.7, 1.8, 0]}>
        <boxGeometry args={[0.3, 3.6, 11.6]} />
        <meshStandardMaterial color={home.wall} roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[0, 1.8, -5.7]}>
        <boxGeometry args={[11.6, 3.6, 0.3]} />
        <meshStandardMaterial color={home.wall} roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[-3.9, 1.8, 5.7]}>
        <boxGeometry args={[3.8, 3.6, 0.3]} />
        <meshStandardMaterial color={home.wall} roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[3.9, 1.8, 5.7]}>
        <boxGeometry args={[3.8, 3.6, 0.3]} />
        <meshStandardMaterial color={home.wall} roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[0, 3.15, 5.7]}>
        <boxGeometry args={[4, 0.9, 0.3]} />
        <meshStandardMaterial color={home.wall} roughness={0.95} />
      </mesh>

      <mesh position={[0, 2.45, -5.5]}>
        <boxGeometry args={[2.4, 1.35, 0.12]} />
        <meshStandardMaterial color="#8f654b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.45, -5.41]}>
        <boxGeometry args={[2.08, 1.05, 0.12]} />
        <meshStandardMaterial color="#c5d8bb" roughness={0.85} />
      </mesh>
      <mesh position={[-0.65, 2.45, -5.32]}>
        <boxGeometry args={[0.08, 1.03, 0.08]} />
        <meshStandardMaterial color="#95694d" roughness={0.9} />
      </mesh>

      <mesh receiveShadow position={[0, 0.24, 1.2]}>
        <boxGeometry args={[7.4, 0.16, 5.2]} />
        <meshStandardMaterial color="#c98f79" roughness={1} />
      </mesh>
      <mesh castShadow position={[-3.55, 0.55, 0.2]}>
        <boxGeometry args={[1.3, 0.55, 3.4]} />
        <meshStandardMaterial color="#778d71" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-3.55, 1.12, -0.95]}>
        <boxGeometry args={[1.3, 0.65, 1.1]} />
        <meshStandardMaterial color="#82987b" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-3.55, 1.12, 1.35]}>
        <boxGeometry args={[1.3, 0.65, 1.1]} />
        <meshStandardMaterial color="#82987b" roughness={0.9} />
      </mesh>

      <mesh castShadow position={[2.5, 0.52, -2.3]}>
        <boxGeometry args={[2.5, 0.3, 1.7]} />
        <meshStandardMaterial color="#9b694e" roughness={0.85} />
      </mesh>
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} castShadow position={[2.5 + x, 0.23, -2.3]}>
          <boxGeometry args={[0.12, 0.5, 0.12]} />
          <meshStandardMaterial color="#79543d" roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[2.5, 0.73, -2.3]}>
        <cylinderGeometry args={[0.19, 0.19, 0.08, 12]} />
        <meshStandardMaterial color="#f0d47a" roughness={0.5} />
      </mesh>

      <mesh castShadow position={[3.9, 1.1, 2.6]}>
        <boxGeometry args={[1.2, 2.2, 0.65]} />
        <meshStandardMaterial color="#805a42" roughness={0.9} />
      </mesh>
      {[0.55, 1.15, 1.75].map((y) => (
        <mesh key={y} position={[3.9, y, 2.94]}>
          <boxGeometry args={[1.08, 0.08, 0.08]} />
          <meshStandardMaterial color="#d7bb8b" roughness={0.9} />
        </mesh>
      ))}

      <mesh castShadow position={[0.4, 0.62, 3.55]}>
        <boxGeometry args={[0.12, 1.2, 0.12]} />
        <meshStandardMaterial color="#79543d" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.4, 1.25, 3.55]}>
        <coneGeometry args={[0.45, 0.8, 7]} />
        <meshStandardMaterial color="#668b5c" roughness={1} flatShading />
      </mesh>

      <mesh receiveShadow position={[-4.7, 0.12, -4.7]}>
        <boxGeometry args={[1.3, 0.15, 1.3]} />
        <meshStandardMaterial color="#f2dfa9" roughness={0.9} />
      </mesh>

      <mesh receiveShadow position={[0, 0.08, -0.55]}>
        <boxGeometry args={[7.6, 0.06, 5.4]} />
        <meshStandardMaterial color="#784b47" roughness={0.98} />
      </mesh>
      <mesh castShadow position={[-5.05, 0.92, -2.2]}>
        <boxGeometry args={[0.72, 1.75, 2.25]} />
        <meshStandardMaterial color="#76594b" roughness={0.85} />
      </mesh>
      <mesh position={[-4.65, 0.8, -2.2]}>
        <boxGeometry args={[0.08, 0.9, 1.25]} />
        <meshStandardMaterial color="#332d2a" emissive="#d45a2e" emissiveIntensity={0.65} />
      </mesh>
      <mesh castShadow position={[-4.65, 1.86, -2.2]}>
        <boxGeometry args={[0.88, 0.16, 2.55]} />
        <meshStandardMaterial color="#9b7455" roughness={0.8} />
      </mesh>
      {[-2.8, -2.2, -1.6].map((z, index) => (
        <mesh key={`stocking-${z}`} castShadow position={[-4.55, 1.57, z]}>
          <boxGeometry args={[0.08, 0.45, 0.25]} />
          <meshStandardMaterial color={index === 1 ? '#d9b85f' : '#a43e43'} roughness={0.82} />
        </mesh>
      ))}
      <mesh castShadow position={[5.45, 1.9, -3.7]}>
        <boxGeometry args={[0.12, 1.4, 1.55]} />
        <meshStandardMaterial color="#76543e" roughness={0.84} />
      </mesh>
      <mesh position={[5.37, 1.9, -3.7]}>
        <boxGeometry args={[0.08, 1.16, 1.31]} />
        <meshStandardMaterial color="#d4b68b" roughness={0.86} />
      </mesh>
      <mesh position={[5.3, 1.9, -3.7]}>
        <boxGeometry args={[0.05, 0.9, 1.04]} />
        <meshStandardMaterial color="#35604b" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[5.32, 2.85, 1.5]}>
        <boxGeometry args={[0.16, 2.8, 0.16]} />
        <meshStandardMaterial color="#443b34" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[5.32, 2.35, 1.5]}>
        <coneGeometry args={[0.62, 1.1, 10]} />
        <meshStandardMaterial color="#d8ae5b" emissive="#b37c2f" emissiveIntensity={0.35} />
      </mesh>
      <pointLight position={[5.05, 2.35, 1.5]} color="#ffd89a" intensity={5} distance={6} decay={2} />
    </group>
  )
}

export default HomeInterior
