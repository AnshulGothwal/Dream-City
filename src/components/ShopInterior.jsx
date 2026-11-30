function ShopInterior({ shop }) {
  const isCafe = ['cafe', 'bakery', 'diner', 'cinema'].includes(shop.kind)
  const isMarket = ['market', 'flowers'].includes(shop.kind)
  const productColor = shop.accent

  return (
    <group>
      <mesh receiveShadow position={[0, -0.12, 0]}>
        <boxGeometry args={[12, 0.25, 12]} />
        <meshStandardMaterial color="#b88f69" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, 0.02, 0]}>
        <boxGeometry args={[10.8, 0.08, 10.8]} />
        <meshStandardMaterial color={isCafe ? '#d6bd98' : '#cbb89c'} roughness={0.9} />
      </mesh>
      {[-5.7, 5.7].map((x) => (
        <mesh key={`side-wall-${x}`} receiveShadow position={[x, 1.8, 0]}>
          <boxGeometry args={[0.3, 3.6, 11.6]} />
          <meshStandardMaterial color={shop.wall} roughness={0.94} />
        </mesh>
      ))}
      <mesh receiveShadow position={[0, 1.8, -5.7]}>
        <boxGeometry args={[11.6, 3.6, 0.3]} />
        <meshStandardMaterial color={shop.wall} roughness={0.94} />
      </mesh>
      {[-4, 4].map((x) => (
        <mesh key={`front-wall-${x}`} receiveShadow position={[x, 1.8, 5.7]}>
          <boxGeometry args={[3.2, 3.6, 0.3]} />
          <meshStandardMaterial color={shop.wall} roughness={0.94} />
        </mesh>
      ))}
      <mesh receiveShadow position={[0, 3.15, 5.7]}>
        <boxGeometry args={[4.8, 0.9, 0.3]} />
        <meshStandardMaterial color={shop.wall} roughness={0.94} />
      </mesh>

      <mesh castShadow position={[0, 2.45, -5.5]}>
        <boxGeometry args={[3.2, 1.5, 0.12]} />
        <meshStandardMaterial color={shop.accent} emissive={shop.accent} emissiveIntensity={0.16} />
      </mesh>
      <mesh castShadow position={[0, 1.15, -3.2]}>
        <boxGeometry args={[7.4, 1.7, 1.1]} />
        <meshStandardMaterial color="#76533f" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.04, -3.2]}>
        <boxGeometry args={[7.5, 0.12, 1.2]} />
        <meshStandardMaterial color="#d3b88c" roughness={0.78} />
      </mesh>
      {[-2.5, 0, 2.5].map((x) => (
        <group key={`display-${x}`} position={[x, 0, -3.2]}>
          {[-1, 1].map((side) => (
            <mesh key={side} castShadow position={[0, 1.25, side * 0.28]}>
              <boxGeometry args={[0.42, 0.42, 0.42]} />
              <meshStandardMaterial
                color={isMarket && shop.kind === 'flowers' ? ['#d77b91', '#e4bf56'][x > 0 ? 1 : 0] : productColor}
                roughness={0.72}
              />
            </mesh>
          ))}
        </group>
      ))}

      <mesh castShadow position={[-4.25, 2.65, -5.48]}>
        <boxGeometry args={[2.1, 1.25, 0.12]} />
        <meshStandardMaterial color="#75533f" roughness={0.86} />
      </mesh>
      <mesh position={[-4.25, 2.65, -5.38]}>
        <boxGeometry args={[1.82, 0.98, 0.08]} />
        <meshStandardMaterial color={shop.accent} emissive={shop.accent} emissiveIntensity={0.22} />
      </mesh>
      <mesh castShadow position={[4.25, 2.55, -5.48]}>
        <boxGeometry args={[2.1, 1.45, 0.12]} />
        <meshStandardMaterial color="#423a34" roughness={0.8} />
      </mesh>
      {[-0.42, 0, 0.42].map((x, index) => (
        <mesh key={`menu-line-${index}`} position={[4.25 + x, 2.55, -5.38]}>
          <boxGeometry args={[0.08, 0.88 - index * 0.12, 0.08]} />
          <meshBasicMaterial color={index === 0 ? '#f2d89b' : '#e8e2d5'} />
        </mesh>
      ))}

      {isCafe ? (
        <>
          {[-2.6, 2.6].map((x) => (
            <group key={`cafe-table-${x}`} position={[x, 0, 0]}>
              <mesh castShadow position={[0, 0.82, -1.2]}>
                <cylinderGeometry args={[0.68, 0.68, 0.12, 16]} />
                <meshStandardMaterial color="#75533e" roughness={0.8} />
              </mesh>
              <mesh castShadow position={[0, 0.42, -1.2]}>
                <cylinderGeometry args={[0.12, 0.16, 0.72, 10]} />
                <meshStandardMaterial color="#4c4036" roughness={0.85} />
              </mesh>
              {[-0.8, 0.8].map((seatX) => (
                <mesh key={seatX} castShadow position={[seatX, 0.48, -1.2]}>
                  <boxGeometry args={[0.55, 0.12, 0.55]} />
                  <meshStandardMaterial color="#47605a" roughness={0.82} />
                </mesh>
              ))}
            </group>
          ))}
          <mesh castShadow position={[0, 0.78, 3.7]}>
            <boxGeometry args={[7.5, 1.25, 0.8]} />
            <meshStandardMaterial color={shop.accent} roughness={0.78} />
          </mesh>
          <mesh castShadow position={[0, 1.42, 3.35]}>
            <boxGeometry args={[1.05, 0.55, 0.52]} />
            <meshStandardMaterial color="#34383a" roughness={0.62} />
          </mesh>
          <mesh position={[0, 1.72, 3.32]}>
            <boxGeometry args={[0.55, 0.04, 0.3]} />
            <meshBasicMaterial color="#9ce0d1" />
          </mesh>
        </>
      ) : (
        <>
          <mesh castShadow position={[0, 0.78, 3.7]}>
            <boxGeometry args={[4.2, 1.25, 0.8]} />
            <meshStandardMaterial color="#76533f" roughness={0.82} />
          </mesh>
          <mesh castShadow position={[0, 1.42, 3.35]}>
            <boxGeometry args={[0.95, 0.55, 0.5]} />
            <meshStandardMaterial color="#34383a" roughness={0.62} />
          </mesh>
          <mesh position={[0, 1.72, 3.32]}>
            <boxGeometry args={[0.5, 0.04, 0.28]} />
            <meshBasicMaterial color="#9ce0d1" />
          </mesh>
          {[-3.4, 0, 3.4].map((x) => (
            <group key={`shelf-${x}`} position={[x, 0, 1.1]}>
              <mesh castShadow position={[0, 1.25, -2.8]}>
                <boxGeometry args={[1.45, 2.5, 0.3]} />
                <meshStandardMaterial color="#755b47" roughness={0.86} />
              </mesh>
              {[0.55, 1.2, 1.85].map((y) => (
                <mesh key={y} position={[0, y, -2.58]}>
                  <boxGeometry args={[1.3, 0.08, 0.12]} />
                  <meshStandardMaterial color="#d3b88c" roughness={0.82} />
                </mesh>
              ))}
              {[-0.38, 0.38].map((itemX, index) => (
                <mesh key={`${itemX}-${index}`} castShadow position={[itemX, 0.78 + index * 0.68, -2.45]}>
                  <boxGeometry args={[0.38, 0.48, 0.22]} />
                  <meshStandardMaterial color={index ? shop.accent : '#e1c77f'} roughness={0.8} />
                </mesh>
              ))}
            </group>
          ))}
        </>
      )}
      <pointLight position={[0, 3.1, 0]} color="#ffd89a" intensity={20} distance={14} decay={2} />
    </group>
  )
}

export default ShopInterior
