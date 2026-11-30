import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const trafficRoutes = [-30, 0, 30].flatMap((road) =>
  ['x', 'z'].flatMap((axis) => [1, -1].flatMap((direction) =>
    [-1, 1].map((carIndex) => {
      const laneOffset = direction > 0 ? -1.6 : 1.6
      const bounds = axis === 'x' ? [-105, 78] : [-78, 78]
      const starts = direction > 0 ? [bounds[0] + 28, bounds[0] + 104] : [bounds[1] - 28, bounds[1] - 104]
      return {
        axis,
        direction,
        lane: road + laneOffset,
        min: bounds[0],
        max: bounds[1],
        start: starts[carIndex > 0 ? 0 : 1],
        speed: 3.2 + ((road + 30) / 30 + (axis === 'z' ? 1 : 0) + (carIndex > 0 ? 1 : 0)) % 3 * 0.35,
        color: ['#d55e4f', '#e5b94f', '#668da0', '#547f91', '#c27558', '#7b6aa5'][
          (Math.abs(road / 30) + (axis === 'z' ? 3 : 0) + (direction < 0 ? 1 : 0) + (carIndex > 0 ? 2 : 0)) % 6
        ],
      }
    }),
  )),
)

function Car({ carRef, route }) {
  const { axis, direction } = route
  const rotation = axis === 'x'
    ? (direction > 0 ? 0 : Math.PI)
    : (direction > 0 ? -Math.PI / 2 : Math.PI / 2)
  const position = axis === 'x' ? [route.start, 0.18, route.lane] : [route.lane, 0.18, route.start]

  return (
    <group ref={carRef} position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[3.5, 0.72, 1.72]} />
        <meshStandardMaterial color={route.color} roughness={0.45} metalness={0.12} />
      </mesh>
      <mesh castShadow position={[-0.2, 0.91, 0]}>
        <boxGeometry args={[1.9, 0.7, 1.42]} />
        <meshStandardMaterial color="#b9d1d1" roughness={0.28} metalness={0.08} />
      </mesh>
      {[-1.1, 1.1].flatMap((x) => [-0.92, 0.92].map((z) => (
        <mesh key={`wheel-${x}-${z}`} castShadow position={[x, 0.28, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.18, 12]} />
          <meshStandardMaterial color="#30353a" roughness={0.92} />
        </mesh>
      )))}
      {[-0.55, 0.55].map((z) => (
        <mesh key={z} position={[1.76, 0.48, z]}>
          <boxGeometry args={[0.06, 0.18, 0.28]} />
          <meshStandardMaterial color="#fff0bd" emissive="#e8c86d" emissiveIntensity={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function Bicycle({ position, color }) {
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      {[0, 1.35].map((x) => (
        <mesh key={x} castShadow rotation={[0, 0, Math.PI / 2]} position={[x, 0.42, 0]}>
          <torusGeometry args={[0.4, 0.055, 8, 16]} />
          <meshStandardMaterial color="#394b4b" roughness={0.65} />
        </mesh>
      ))}
      <mesh castShadow position={[0.68, 0.75, 0]}>
        <boxGeometry args={[1.2, 0.08, 0.08]} />
        <meshStandardMaterial color={color} metalness={0.35} roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.55, 0.65, 0]}>
        <boxGeometry args={[0.62, 0.08, 0.08]} />
        <meshStandardMaterial color={color} metalness={0.35} roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.72, 1.12, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.5, 7]} />
        <meshStandardMaterial color="#303d3b" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0.2, 0.9, 0]}>
        <boxGeometry args={[0.42, 0.08, 0.12]} />
        <meshStandardMaterial color="#32383a" roughness={0.85} />
      </mesh>
    </group>
  )
}

function TrafficLight({ position, rotation = 0 }) {
  const red = useRef()
  const yellow = useRef()
  const green = useRef()

  useFrame((state) => {
    const phase = state.clock.elapsedTime % 18
    const active = phase < 8 ? red : phase < 10 ? yellow : green
    const lights = [red, yellow, green]
    const colors = ['#ef514b', '#f1c650', '#5bc978']
    lights.forEach((light, index) => {
      if (light.current) {
        const isActive = light === active
        light.current.emissive.set(isActive ? colors[index] : '#342e2b')
        light.current.emissiveIntensity = isActive ? 1.4 : 0.08
      }
    })
  })

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 5, 8]} />
        <meshStandardMaterial color="#454f4c" roughness={0.72} />
      </mesh>
      <mesh castShadow position={[0, 4.65, 0]}>
        <boxGeometry args={[0.58, 1.6, 0.48]} />
        <meshStandardMaterial color="#343d3a" roughness={0.68} />
      </mesh>
      {[5.1, 4.65, 4.2].map((y, index) => {
        const ref = [red, yellow, green][index]
        const color = ['#ef514b', '#f1c650', '#5bc978'][index]
        return (
          <mesh
            key={color}
            position={[0, y, 0.255]}
          >
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshStandardMaterial
              ref={ref}
              color={color}
              emissive="#342e2b"
              emissiveIntensity={0.08}
              roughness={0.3}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function CityTraffic({ lowPowerDevice }) {
  const routes = lowPowerDevice ? trafficRoutes.filter((_, index) => index % 2 === 0) : trafficRoutes
  const carRefs = useRef([])
  const velocities = useRef(routes.map(() => 0))

  useFrame((_, delta) => {
    const cars = carRefs.current
    routes.forEach((route, index) => {
      const car = cars[index]
      if (!car) return

      const current = car.position[route.axis]
      const routeLength = route.max - route.min
      let desiredSpeed = route.speed
      const sameLaneCars = routes
        .map((otherRoute, otherIndex) => ({ route: otherRoute, car: cars[otherIndex] }))
        .filter((other, otherIndex) =>
          other.car && otherIndex !== index &&
          other.route.axis === route.axis &&
          other.route.lane === route.lane &&
          other.route.direction === route.direction,
        )

      for (const { car: otherCar } of sameLaneCars) {
        let gap = (otherCar.position[route.axis] - current) * route.direction
        if (gap <= 0) gap += routeLength
        if (gap < 9) desiredSpeed = Math.min(desiredSpeed, route.speed * Math.max(0, (gap - 4.8) / 4.2))
      }

      if (route.axis === 'z') {
        const upcomingJunction = [-30, 0, 30]
          .map((crossing) => (crossing - current) * route.direction)
          .filter((distance) => distance > -3 && distance < 10)
          .sort((a, b) => a - b)[0]
        if (upcomingJunction !== undefined) {
          const crossingX = route.lane
          const crossingZ = current + upcomingJunction * route.direction
          const hasCrossTraffic = routes.some((otherRoute, otherIndex) => {
            const otherCar = cars[otherIndex]
            return otherCar &&
              otherRoute.axis === 'x' &&
              Math.abs(otherCar.position.x - crossingX) < 8 &&
              Math.abs(otherRoute.lane - crossingZ) < 2.5
          })
          if (hasCrossTraffic) desiredSpeed = 0
        }
      }

      velocities.current[index] = THREE.MathUtils.damp(velocities.current[index], desiredSpeed, 3, delta)
      const next = current + velocities.current[index] * route.direction * delta
      car.position[route.axis] = route.direction > 0
        ? (next > route.max ? route.min : next)
        : (next < route.min ? route.max : next)
    })
  })

  return (
    <>
      {routes.map((route, index) => (
        <Car key={`${route.axis}-${route.lane}-${route.direction}-${route.start}`} carRef={(element) => { carRefs.current[index] = element }} route={route} />
      ))}
      <Bicycle position={[75.8, 0, -42]} color="#538c7a" />
      <Bicycle position={[75.8, 0, 42]} color="#c77c59" />
      <TrafficLight position={[6.9, 0.24, 6.9]} rotation={Math.PI} />
      <TrafficLight position={[-6.9, 0.24, -6.9]} />
    </>
  )
}

export default CityTraffic
