import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import WorldScene from './WorldScene'

function WorldCanvas({
  activeHome,
  actionRequest,
  interactRequest,
  touchInput,
  onActionMessage,
  onEnterHome,
  onExitHome,
  onPromptChange,
}) {
  const [lowPowerDevice] = useState(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
    const limitedMemory = navigator.deviceMemory !== undefined && navigator.deviceMemory <= 4
    const limitedCores = navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4
    const smallOrTouchScreen = navigator.maxTouchPoints > 0 ||
      window.matchMedia('(max-width: 900px), (pointer: coarse)').matches
    return limitedMemory || limitedCores || smallOrTouchScreen
  })

  return (
    <div className="world-canvas absolute inset-0 cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ fov: 48, near: 0.1, far: 280, position: [0, 7, 10] }}
        dpr={lowPowerDevice ? 0.7 : [0.9, 1.25]}
        shadows={!lowPowerDevice}
        gl={{
          antialias: !lowPowerDevice,
          powerPreference: lowPowerDevice ? 'low-power' : 'default',
        }}
      >
        <Suspense fallback={null}>
          <WorldScene
            activeHome={activeHome}
            lowPowerDevice={lowPowerDevice}
            actionRequest={actionRequest}
            interactRequest={interactRequest}
            touchInput={touchInput}
            onActionMessage={onActionMessage}
            onEnterHome={onEnterHome}
            onExitHome={onExitHome}
            onPromptChange={onPromptChange}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default WorldCanvas
