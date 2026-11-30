import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

function CityPoster({ title, subtitle, color = '#9b3438', size = [1.5, 1.9], position, rotation = 0 }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 384
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Unable to create the city poster canvas.')

    context.fillStyle = color
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.strokeStyle = '#f2dfb6'
    context.lineWidth = 12
    context.strokeRect(12, 12, canvas.width - 24, canvas.height - 24)
    context.fillStyle = '#f2dfb6'
    context.font = 'bold 27px Georgia'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(title.toUpperCase(), canvas.width / 2, 134, 210)
    context.fillRect(42, 190, canvas.width - 84, 5)
    context.font = 'bold 18px Arial'
    context.fillText(subtitle.toUpperCase(), canvas.width / 2, 239, 205)
    context.font = '15px Arial'
    context.fillText('DOWNTOWN · OPEN TONIGHT', canvas.width / 2, 300, 210)
    return new THREE.CanvasTexture(canvas)
  }, [color, subtitle, title])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.14, size[1] + 0.14, 0.12]} />
        <meshStandardMaterial color="#272c32" roughness={0.72} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.071]}>
        <planeGeometry args={size} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  )
}

export default CityPoster
