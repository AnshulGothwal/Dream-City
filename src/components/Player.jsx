import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import homes from '../data/homes'
import shops from '../data/shops'
import neighborhoodBuildings from '../data/neighborhoodBuildings'

const WALK_KEYS = new Set([
  'w', 'a', 's', 'd',
  'arrowup', 'arrowleft', 'arrowdown', 'arrowright',
  'shift',
])

function currentActionDuration(type) {
  if (type === 'circle') return 7
  if (type === 'kiss') return 8.5
  if (type === 'pose') return 6
  return 0
}

const cityBuildings = [
  ...shops.map(({ x, z }) => ({ x, z, halfWidth: 6.6, halfDepth: 5.5 })),
  ...neighborhoodBuildings.map(({ x, z }) => ({ x, z, halfWidth: 5.2, halfDepth: 4.8 })),
]

const seats = [
  { x: -61, z: 50, y: 0.27, yaw: Math.PI / 2, label: 'park bench' },
  { x: -39, z: 50, y: 0.27, yaw: -Math.PI / 2, label: 'park bench' },
  { x: -50, z: 39, y: 0.27, yaw: Math.PI, label: 'park bench' },
  { x: -50, z: 61, y: 0.27, yaw: 0, label: 'park bench' },
  { x: 103, z: -78, yaw: 0, label: 'beach bench' },
  { x: 103, z: -38, yaw: 0, label: 'beach bench' },
  { x: 103, z: 4, yaw: 0, label: 'beach bench' },
  { x: 103, z: 44, yaw: 0, label: 'beach bench' },
  { x: 103, z: 84, yaw: 0, label: 'beach bench' },
  { x: -61.65, z: -7.9, yaw: -Math.PI / 2, label: 'cafe chair' },
  { x: -46.65, z: -7.9, yaw: -Math.PI / 2, label: 'cafe chair' },
  { x: -61.65, z: -39.9, yaw: -Math.PI / 2, label: 'pharmacy chair' },
  { x: -46.65, z: -39.9, yaw: -Math.PI / 2, label: 'pizza shop chair' },
  { x: -94.65, z: -7.9, yaw: -Math.PI / 2, label: 'bookshop chair' },
  { x: -79.65, z: -7.9, yaw: -Math.PI / 2, label: 'record shop chair' },
  { x: -61.65, z: 24.1, yaw: -Math.PI / 2, label: 'restaurant chair' },
  { x: -46.65, z: 24.1, yaw: -Math.PI / 2, label: 'restaurant chair' },
  { x: -94.65, z: 24.1, yaw: -Math.PI / 2, label: 'flower shop chair' },
  { x: -79.65, z: 24.1, yaw: -Math.PI / 2, label: 'cinema cafe chair' },
]

function getIndoorSeats(activeHome) {
  if (!activeHome) return seats
  if (activeHome.type === 'shop') {
    if (!['cafe', 'bakery', 'diner', 'cinema'].includes(activeHome.kind)) return []
    return [
      { x: -3.4, z: -1.2, y: 0.48, yaw: 0, label: 'cafe chair', partnerPosition: [-1.8, 0.48, -1.2] },
      { x: -1.8, z: -1.2, y: 0.48, yaw: 0, label: 'cafe chair', partnerPosition: [-3.4, 0.48, -1.2] },
    ]
  }
  return [
    { x: -3.55, z: -0.65, y: 0.55, yaw: Math.PI / 2, label: 'sofa', partnerPosition: [-3.55, 0.55, 0.8] },
    { x: -3.55, z: 1.05, y: 0.55, yaw: Math.PI / 2, label: 'sofa', partnerPosition: [-3.55, 0.55, -0.65] },
  ]
}

function Player({ activeHome, actionRequest, interactRequest, touchInput, onEnterHome, onExitHome, onPromptChange, onActionMessage }) {
  const player = useRef()
  const companion = useRef()
  const companionStandingPose = useRef()
  const companionSittingPose = useRef()
  const playerArm = useRef()
  const playerLeftArm = useRef()
  const companionArm = useRef()
  const companionLeftArm = useRef()
  const playerTorso = useRef()
  const companionTorso = useRef()
  const actionState = useRef(null)
  const pendingAction = useRef(null)
  const standingPose = useRef()
  const sittingPose = useRef()
  const keys = useRef(new Set())
  const cameraTarget = useRef(new THREE.Vector3())
  const cameraYaw = useRef(0)
  const cameraPitch = useRef(0.52)
  const cameraZoom = useRef(1)
  const drag = useRef(null)
  const touchPoints = useRef(new Map())
  const pinchStart = useRef(null)
  const interactPressed = useRef(false)
  const seated = useRef(null)
  const lastPrompt = useRef('')
  const previousHome = useRef(null)
  const callbacks = useRef({})
  const { camera, gl } = useThree()
  const currentSeats = useMemo(() => getIndoorSeats(activeHome), [activeHome])

  useEffect(() => {
    callbacks.current = { onEnterHome, onExitHome, onPromptChange, onActionMessage }
  }, [onEnterHome, onExitHome, onPromptChange, onActionMessage])

  useEffect(() => {
    if (actionRequest) pendingAction.current = actionRequest.type
  }, [actionRequest])

  useEffect(() => {
    if (interactRequest) interactPressed.current = true
  }, [interactRequest])

  useEffect(() => {
    if (!player.current) return
    seated.current = null
    if (activeHome) {
      player.current.position.set(0, 0.06, activeHome.type === 'shop' ? 3 : -1)
      player.current.rotation.y = 0
    } else if (previousHome.current) {
      const doorSide = previousHome.current.rotation ? -1 : 1
      player.current.position.set(previousHome.current.x, 0.06, previousHome.current.z + doorSide * 8.5)
      player.current.rotation.y = doorSide > 0 ? Math.PI : 0
    } else {
      player.current.position.set(0, 0.06, 3)
    }
    if (companion.current) {
      companion.current.visible = true
      companion.current.position.set(player.current.position.x + 1.35, 0.06, player.current.position.z)
      companion.current.rotation.y = player.current.rotation.y
    }
    if (standingPose.current) standingPose.current.visible = true
    if (sittingPose.current) sittingPose.current.visible = false
    if (companionStandingPose.current) companionStandingPose.current.visible = true
    if (companionSittingPose.current) companionSittingPose.current.visible = false
    cameraYaw.current = activeHome ? Math.PI : previousHome.current?.rotation ? Math.PI : 0
    cameraPitch.current = activeHome ? 0.6 : 0.52
    cameraZoom.current = 1
    keys.current.clear()
    interactPressed.current = false
    actionState.current = null
    lastPrompt.current = ''
    callbacks.current.onPromptChange?.('')
    previousHome.current = activeHome
  }, [activeHome])

  useEffect(() => {
    const canvas = gl.domElement

    function onPointerDown(event) {
      if (event.button !== 0) return
      canvas.setPointerCapture(event.pointerId)
      if (event.pointerType === 'touch') {
        touchPoints.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        if (touchPoints.current.size === 2) {
          const [first, second] = [...touchPoints.current.values()]
          pinchStart.current = {
            distance: Math.hypot(first.x - second.x, first.y - second.y),
            zoom: cameraZoom.current,
          }
          drag.current = null
          return
        }
      }
      drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
      canvas.style.cursor = 'grabbing'
    }

    function onPointerMove(event) {
      if (touchPoints.current.has(event.pointerId)) {
        touchPoints.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        if (touchPoints.current.size === 2 && pinchStart.current) {
          const [first, second] = [...touchPoints.current.values()]
          const distance = Math.hypot(first.x - second.x, first.y - second.y)
          if (pinchStart.current.distance > 0) {
            cameraZoom.current = THREE.MathUtils.clamp(
              pinchStart.current.zoom * pinchStart.current.distance / distance,
              0.65,
              1.8,
            )
          }
          return
        }
      }
      if (drag.current?.pointerId !== event.pointerId) return
      const deltaX = event.clientX - drag.current.x
      const deltaY = event.clientY - drag.current.y
      drag.current.x = event.clientX
      drag.current.y = event.clientY
      cameraYaw.current -= deltaX * 0.006
      cameraPitch.current = THREE.MathUtils.clamp(cameraPitch.current + deltaY * 0.0045, -0.75, 1.3)
    }

    function onPointerUp(event) {
      if (touchPoints.current.has(event.pointerId)) {
        touchPoints.current.delete(event.pointerId)
        pinchStart.current = null
        if (touchPoints.current.size === 1) {
          const [pointerId, point] = [...touchPoints.current.entries()][0]
          drag.current = { pointerId, x: point.x, y: point.y }
        }
      }
      if (drag.current?.pointerId !== event.pointerId) return
      drag.current = null
      canvas.style.cursor = ''
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId)
      }
    }

    function onKeyDown(event) {
      const key = event.key.toLowerCase()
      if (WALK_KEYS.has(key)) {
        event.preventDefault()
        keys.current.add(key)
      } else if (key === 'e' && !event.repeat) {
        event.preventDefault()
        interactPressed.current = true
      }
    }

    function onKeyUp(event) {
      keys.current.delete(event.key.toLowerCase())
    }

    function clearKeys() {
      keys.current.clear()
      interactPressed.current = false
      drag.current = null
      touchPoints.current.clear()
      pinchStart.current = null
      canvas.style.cursor = ''
    }

    function onWheel(event) {
      event.preventDefault()
      cameraZoom.current = THREE.MathUtils.clamp(cameraZoom.current + event.deltaY * 0.001, 0.65, 1.8)
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
    canvas.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearKeys)
    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [gl])

  useFrame((_, delta) => {
    if (!player.current) return

    const pressed = keys.current
    if (pendingAction.current) {
      const requestedAction = pendingAction.current
      pendingAction.current = null
      const companionDistance = companion.current
        ? player.current.position.distanceTo(companion.current.position)
        : Infinity
      if (!activeHome && companionDistance < 5 && !seated.current) {
        const angle = companion.current
          ? Math.atan2(
            companion.current.position.x - player.current.position.x,
            companion.current.position.z - player.current.position.z,
          )
          : 0
        actionState.current = { type: requestedAction, startedAt: performance.now(), angle }
        callbacks.current.onActionMessage?.({
          circle: 'Your partner is circling around you.',
          kiss: 'A sweet moment together.',
          pose: 'Strike a pose together!',
        }[requestedAction] ?? 'Enjoy this moment together.')
      } else {
        callbacks.current.onActionMessage?.(
          activeHome ? 'Step outside to spend a moment together.' : 'Stand up and move closer to your partner first.',
        )
      }
    }
    const activeAction = actionState.current
    const actionElapsed = activeAction ? (performance.now() - activeAction.startedAt) / 1000 : 0
    const actionDuration = currentActionDuration(activeAction?.type)
    if (activeAction && actionElapsed > actionDuration) {
      actionState.current = null
      callbacks.current.onActionMessage?.('')
    }
    const currentAction = actionState.current
    const greetingAction = ['circle', 'kiss', 'pose'].includes(currentAction?.type)
    const currentDuration = currentActionDuration(currentAction?.type)
    const raise = currentAction
      ? Math.min(1, actionElapsed / 1.1, Math.max(0, (currentDuration - actionElapsed) / 0.8))
      : 0
    const posing = currentAction?.type === 'pose'
    const kissing = currentAction?.type === 'kiss'
    if (playerArm.current) {
      playerArm.current.rotation.z = THREE.MathUtils.damp(
        playerArm.current.rotation.z,
        posing ? Math.PI * 0.6 * raise : kissing ? -0.28 * raise : 0,
        3.5,
        delta,
      )
      playerArm.current.rotation.x = THREE.MathUtils.damp(playerArm.current.rotation.x, kissing ? -0.85 * raise : 0, 3.5, delta)
    }
    if (playerLeftArm.current) {
      playerLeftArm.current.rotation.z = THREE.MathUtils.damp(
        playerLeftArm.current.rotation.z,
        posing ? -Math.PI * 0.6 * raise : kissing ? 0.28 * raise : 0,
        3.5,
        delta,
      )
      playerLeftArm.current.rotation.x = THREE.MathUtils.damp(playerLeftArm.current.rotation.x, kissing ? -0.85 * raise : 0, 3.5, delta)
    }
    if (companionArm.current) {
      companionArm.current.rotation.z = THREE.MathUtils.damp(
        companionArm.current.rotation.z,
        posing ? Math.PI * 0.6 * raise : kissing ? -0.28 * raise : 0,
        3.5,
        delta,
      )
      companionArm.current.rotation.x = THREE.MathUtils.damp(companionArm.current.rotation.x, kissing ? -1.35 * raise : 0, 3.5, delta)
    }
    if (companionLeftArm.current) {
      companionLeftArm.current.rotation.z = THREE.MathUtils.damp(
        companionLeftArm.current.rotation.z,
        posing ? -Math.PI * 0.6 * raise : kissing ? 0.28 * raise : 0,
        3.5,
        delta,
      )
      companionLeftArm.current.rotation.x = THREE.MathUtils.damp(companionLeftArm.current.rotation.x, kissing ? -1.35 * raise : 0, 3.5, delta)
    }
    if (playerTorso.current) {
      playerTorso.current.rotation.x = THREE.MathUtils.damp(playerTorso.current.rotation.x, kissing ? -0.2 * raise : 0, 3.5, delta)
    }
    if (companionTorso.current) {
      companionTorso.current.rotation.x = THREE.MathUtils.damp(companionTorso.current.rotation.x, kissing ? -0.2 * raise : 0, 3.5, delta)
    }
    const touch = touchInput?.current ?? { forward: 0, sideways: 0, run: false }
    const forwardInput = THREE.MathUtils.clamp(
      Number(pressed.has('w') || pressed.has('arrowup')) -
      Number(pressed.has('s') || pressed.has('arrowdown')) +
      touch.forward,
      -1,
      1,
    )
    const sidewaysInput = THREE.MathUtils.clamp(
      Number(pressed.has('d') || pressed.has('arrowright')) -
      Number(pressed.has('a') || pressed.has('arrowleft')) +
      touch.sideways,
      -1,
      1,
    )
    const moving = !seated.current && !actionState.current && (forwardInput !== 0 || sidewaysInput !== 0)

    if (moving) {
      const yaw = cameraYaw.current
      const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw))
      const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw))
      const direction = forward.multiplyScalar(forwardInput)
        .add(right.multiplyScalar(sidewaysInput))
        .normalize()
      const speed = pressed.has('shift') || touch.run ? 7 : 3.8
      const nextX = activeHome
        ? THREE.MathUtils.clamp(player.current.position.x + direction.x * speed * delta, -4.65, 4.65)
        : THREE.MathUtils.clamp(player.current.position.x + direction.x * speed * delta, -118, 134)
      const nextZ = activeHome
        ? THREE.MathUtils.clamp(player.current.position.z + direction.z * speed * delta, -4.65, 5)
        : THREE.MathUtils.clamp(player.current.position.z + direction.z * speed * delta, -105, 105)
      const onBridge = [-70, -30, 0, 30, 70].some((bridgeZ) => Math.abs(nextZ - bridgeZ) < 5.4)
      const blockedByRiver = !activeHome && nextX > 42.5 && nextX < 53.5 && !onBridge
      const blockedByHouse = !activeHome && homes.some((home) => {
        const localX = home.rotation ? home.x - nextX : nextX - home.x
        const localZ = home.rotation ? home.z - nextZ : nextZ - home.z
        const insideWalls = Math.abs(localX) < 7.3 && Math.abs(localZ) < 6.5
        const atDoor = localZ > 5.4 && Math.abs(localX) < 2.25
        return insideWalls && !atDoor
      })
      const blockedByCityBuilding = !activeHome && cityBuildings.some((building) =>
        nextX > building.x - building.halfWidth &&
        nextX < building.x + building.halfWidth &&
        nextZ > building.z - building.halfDepth &&
        nextZ < building.z + building.halfDepth,
      )
      if (!blockedByRiver && !blockedByHouse && !blockedByCityBuilding) {
        player.current.position.set(nextX, player.current.position.y, nextZ)
      }

      player.current.rotation.y = Math.atan2(direction.x, direction.z)
      player.current.position.y = 0.06 + Math.abs(Math.sin(performance.now() * 0.012)) * 0.045
    } else if (!seated.current) {
      player.current.position.y = THREE.MathUtils.damp(player.current.position.y, 0.06, 8, delta)
    }

    if (companion.current) {
      const yaw = player.current.rotation.y
      const seat = seated.current === null ? null : currentSeats[seated.current]
      if (currentAction?.type === 'circle') {
        const progress = THREE.MathUtils.clamp(actionElapsed / currentDuration, 0, 1)
        const angle = currentAction.angle + progress * Math.PI * 2
        companion.current.position.set(
          player.current.position.x + Math.sin(angle) * 2.25,
          0.06,
          player.current.position.z + Math.cos(angle) * 2.25,
        )
        companion.current.rotation.y = Math.atan2(
          player.current.position.x - companion.current.position.x,
          player.current.position.z - companion.current.position.z,
        )
      } else if (currentAction?.type === 'kiss') {
        const angle = currentAction.angle
        companion.current.position.x = THREE.MathUtils.damp(
          companion.current.position.x,
          player.current.position.x + Math.sin(angle) * 0.6,
          5,
          delta,
        )
        companion.current.position.y = THREE.MathUtils.damp(companion.current.position.y, 0.06, 5, delta)
        companion.current.position.z = THREE.MathUtils.damp(
          companion.current.position.z,
          player.current.position.z + Math.cos(angle) * 0.6,
          5,
          delta,
        )
        player.current.rotation.y = THREE.MathUtils.damp(player.current.rotation.y, angle, 5, delta)
        companion.current.rotation.y = THREE.MathUtils.damp(companion.current.rotation.y, angle + Math.PI, 5, delta)
      } else {
        const followX = seat
          ? seat.partnerPosition?.[0] ?? seat.x + Math.cos(seat.yaw) * 0.82
          : player.current.position.x + Math.cos(yaw) * 1.35
        const followZ = seat
          ? seat.partnerPosition?.[2] ?? seat.z - Math.sin(seat.yaw) * 0.82
          : player.current.position.z - Math.sin(yaw) * 1.35
        companion.current.position.x = THREE.MathUtils.damp(companion.current.position.x, followX, 4, delta)
        companion.current.position.z = THREE.MathUtils.damp(companion.current.position.z, followZ, 4, delta)
        companion.current.position.y = seat
          ? seat.partnerPosition?.[1] ?? seat.y ?? 0.27
          : 0.06 + Math.abs(Math.sin(performance.now() * 0.012 - 0.8)) * 0.035
        if (posing) {
          player.current.rotation.y = 0
          companion.current.rotation.y = 0
        } else if (!greetingAction) {
          companion.current.rotation.y = THREE.MathUtils.damp(companion.current.rotation.y, seat?.yaw ?? yaw, 5, delta)
        }
      }
    }

    let prompt = ''
    if (activeHome) {
      const nearExit = player.current.position.z > 3.6 && Math.abs(player.current.position.x) < 2.2
      if (seated.current !== null) {
        const seat = currentSeats[seated.current]
        prompt = 'Press E to stand up'
        if (interactPressed.current) {
          player.current.position.x = seat.x + Math.sin(seat.yaw) * 0.9
          player.current.position.z = seat.z + Math.cos(seat.yaw) * 0.9
          player.current.position.y = 0.06
          seated.current = null
          prompt = ''
        } else {
          player.current.position.y = seat.y ?? 0.06
        }
      } else {
        const nearbySeat = currentSeats.find((seat) =>
          Math.hypot(player.current.position.x - seat.x, player.current.position.z - seat.z) < 1.3,
        )
        if (nearbySeat) {
          prompt = `Press E to sit on the ${nearbySeat.label}`
          if (interactPressed.current) {
            seated.current = currentSeats.indexOf(nearbySeat)
            player.current.position.set(nearbySeat.x, nearbySeat.y ?? 0.06, nearbySeat.z)
            player.current.rotation.y = nearbySeat.yaw
            prompt = 'Press E to stand up'
          }
        } else if (nearExit) {
          prompt = activeHome.type === 'shop' ? 'Press E to leave the shop' : 'Press E to leave the house'
          if (interactPressed.current) callbacks.current.onExitHome?.()
        }
      }
    } else {
      const shopByDoor = shops.find((shop) =>
        Math.hypot(player.current.position.x - shop.x, player.current.position.z - (shop.z + 5.4)) < 4.5,
      )
      const homeByDoor = homes.find((home) => {
        const doorX = home.x
        const doorZ = home.z + (home.rotation ? -8 : 8)
        return Math.hypot(player.current.position.x - doorX, player.current.position.z - doorZ) < 4.8
      })
      if (shopByDoor) {
        prompt = `Press E to enter ${shopByDoor.name}`
        if (interactPressed.current) callbacks.current.onEnterHome?.({ ...shopByDoor, type: 'shop' })
      } else if (homeByDoor) {
        prompt = `Press E to enter ${homeByDoor.name}`
        if (interactPressed.current) callbacks.current.onEnterHome?.(homeByDoor)
      } else if (seated.current !== null) {
        const seat = currentSeats[seated.current]
        prompt = 'Press E to stand up'
        if (interactPressed.current) {
          player.current.position.x += Math.sin(seat.yaw) * 0.9
          player.current.position.z += Math.cos(seat.yaw) * 0.9
          player.current.position.y = 0.06
          seated.current = null
          prompt = ''
        } else {
          player.current.position.y = seat.y ?? 0.06
        }
      } else {
        const nearbySeat = currentSeats.find((seat) =>
          Math.hypot(player.current.position.x - seat.x, player.current.position.z - seat.z) < 1.8,
        )
        if (nearbySeat) {
          prompt = `Press E to sit on the ${nearbySeat.label}`
          if (interactPressed.current) {
            seated.current = currentSeats.indexOf(nearbySeat)
            player.current.position.set(nearbySeat.x, nearbySeat.y ?? 0.06, nearbySeat.z)
            player.current.rotation.y = nearbySeat.yaw
            prompt = 'Press E to stand up'
          }
        }
      }
    }
    if (standingPose.current) standingPose.current.visible = seated.current === null
    if (sittingPose.current) sittingPose.current.visible = seated.current !== null
    if (companionStandingPose.current) companionStandingPose.current.visible = seated.current === null
    if (companionSittingPose.current) companionSittingPose.current.visible = seated.current !== null
    interactPressed.current = false
    if (prompt !== lastPrompt.current) {
      lastPrompt.current = prompt
      callbacks.current.onPromptChange?.(prompt)
    }

    const { x, y, z } = player.current.position
    const distance = (activeHome ? 7.5 : actionState.current ? 10 : 16) * cameraZoom.current
    const orbitPitch = Math.max(cameraPitch.current, 0.12)
    const horizontalDistance = distance * Math.cos(orbitPitch)
    const desiredPosition = cameraTarget.current.set(
      x + Math.sin(cameraYaw.current) * horizontalDistance,
      y + 1.05 + distance * Math.sin(orbitPitch),
      z + Math.cos(cameraYaw.current) * horizontalDistance,
    )
    camera.position.lerp(desiredPosition, 1 - Math.exp(-5 * delta))
    cameraTarget.current.set(x, y + 1.05 + Math.max(0, -cameraPitch.current) * distance * 1.1, z)
    camera.lookAt(cameraTarget.current)
  })

  return (
    <>
      <group ref={player} position={[0, 0.06, 3]}>
        <group ref={standingPose}>
        <mesh ref={playerTorso} castShadow position={[0, 0.72, 0]}>
          <capsuleGeometry args={[0.35, 0.66, 5, 10]} />
          <meshStandardMaterial color="#9b3438" roughness={0.78} />
        </mesh>
        <mesh castShadow position={[0, 1.35, 0.02]}>
          <sphereGeometry args={[0.29, 16, 12]} />
          <meshStandardMaterial color="#f0c99e" roughness={0.82} />
        </mesh>
        <mesh castShadow position={[0, 1.53, 0.02]}>
          <sphereGeometry args={[0.3, 12, 8]} />
          <meshStandardMaterial color="#49352f" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0, 1.66, 0.03]}>
          <cylinderGeometry args={[0.25, 0.28, 0.22, 12]} />
          <meshStandardMaterial color="#9b3438" roughness={0.84} />
        </mesh>
        <mesh castShadow position={[0, 1.81, 0.03]}>
          <coneGeometry args={[0.23, 0.3, 12]} />
          <meshStandardMaterial color="#9b3438" roughness={0.84} />
        </mesh>
        <mesh castShadow position={[0, 1.96, 0.03]}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshStandardMaterial color="#f3eadc" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0, 0.21, 0.02]}>
          <sphereGeometry args={[0.39, 12, 8]} />
          <meshStandardMaterial color="#e1c99a" roughness={0.8} />
        </mesh>
        <mesh position={[0.1, 1.38, 0.27]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#493a32" />
        </mesh>
        <group ref={playerArm} position={[0.36, 1.05, 0.02]}>
          <mesh castShadow position={[0.08, -0.27, 0]}>
            <capsuleGeometry args={[0.1, 0.45, 4, 8]} />
            <meshStandardMaterial color="#9b3438" roughness={0.78} />
          </mesh>
          <mesh castShadow position={[0.08, -0.59, 0]}>
            <sphereGeometry args={[0.105, 10, 8]} />
            <meshStandardMaterial color="#f0c99e" roughness={0.82} />
          </mesh>
        </group>
        <group ref={playerLeftArm} position={[-0.36, 1.05, 0.02]}>
          <mesh castShadow position={[-0.08, -0.27, 0]}>
            <capsuleGeometry args={[0.1, 0.45, 4, 8]} />
            <meshStandardMaterial color="#9b3438" roughness={0.78} />
          </mesh>
          <mesh castShadow position={[-0.08, -0.59, 0]}>
            <sphereGeometry args={[0.105, 10, 8]} />
            <meshStandardMaterial color="#f0c99e" roughness={0.82} />
          </mesh>
        </group>
        </group>
        <group ref={sittingPose} visible={false}>
          <mesh castShadow position={[0, 0.92, 0]}>
            <capsuleGeometry args={[0.33, 0.38, 5, 10]} />
            <meshStandardMaterial color="#9b3438" roughness={0.78} />
          </mesh>
          <mesh castShadow position={[0, 1.44, 0.02]}>
            <sphereGeometry args={[0.29, 16, 12]} />
            <meshStandardMaterial color="#f0c99e" roughness={0.82} />
          </mesh>
          <mesh castShadow position={[0, 1.61, -0.02]}>
            <sphereGeometry args={[0.3, 12, 8]} />
            <meshStandardMaterial color="#49352f" roughness={0.9} />
          </mesh>
          <mesh castShadow position={[0, 0.52, 0.23]}>
            <boxGeometry args={[0.62, 0.2, 0.62]} />
            <meshStandardMaterial color="#9b3438" roughness={0.78} />
          </mesh>
          {[-0.2, 0.2].map((x) => (
            <group key={x}>
              <mesh castShadow position={[x, 0.34, 0.58]}>
                <boxGeometry args={[0.2, 0.5, 0.2]} />
                <meshStandardMaterial color="#9b3438" roughness={0.78} />
              </mesh>
              <mesh castShadow position={[x, 0.13, 0.82]}>
                <boxGeometry args={[0.22, 0.18, 0.45]} />
                <meshStandardMaterial color="#e1c99a" roughness={0.8} />
              </mesh>
            </group>
          ))}
          <mesh castShadow position={[0, 1.74, 0.03]}>
            <cylinderGeometry args={[0.25, 0.28, 0.22, 12]} />
            <meshStandardMaterial color="#9b3438" roughness={0.84} />
          </mesh>
          <mesh castShadow position={[0, 1.89, 0.03]}>
            <coneGeometry args={[0.23, 0.3, 12]} />
            <meshStandardMaterial color="#9b3438" roughness={0.84} />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.34, 1.03, 0.08]} rotation={[0.55, 0, -side * 0.35]}>
              <mesh castShadow position={[side * 0.06, -0.23, 0.04]}>
                <capsuleGeometry args={[0.09, 0.35, 4, 8]} />
                <meshStandardMaterial color="#9b3438" roughness={0.78} />
              </mesh>
              <mesh castShadow position={[side * 0.06, -0.47, 0.09]}>
                <sphereGeometry args={[0.095, 10, 8]} />
                <meshStandardMaterial color="#f0c99e" roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      <group ref={companion} position={[1.35, 0.06, 3]}>
        <group ref={companionStandingPose}>
        <mesh ref={companionTorso} castShadow position={[0, 0.72, 0]}>
          <capsuleGeometry args={[0.34, 0.64, 5, 10]} />
          <meshStandardMaterial color="#315d79" roughness={0.8} />
        </mesh>
        <mesh castShadow position={[0, 1.35, 0.02]}>
          <sphereGeometry args={[0.28, 16, 12]} />
          <meshStandardMaterial color="#eac09f" roughness={0.82} />
        </mesh>
        <mesh castShadow position={[0, 1.53, -0.03]}>
          <sphereGeometry args={[0.31, 12, 8]} />
          <meshStandardMaterial color="#4b3029" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0, 1.05, -0.18]}>
          <capsuleGeometry args={[0.22, 0.78, 5, 10]} />
          <meshStandardMaterial color="#4b3029" roughness={0.9} />
        </mesh>
        {[-0.22, 0.22].map((x) => (
          <mesh key={x} castShadow position={[x, 1.02, 0.09]}>
            <capsuleGeometry args={[0.09, 0.58, 5, 8]} />
            <meshStandardMaterial color="#4b3029" roughness={0.9} />
          </mesh>
        ))}
        <mesh castShadow position={[0, 1.08, 0.02]}>
          <boxGeometry args={[0.67, 0.16, 0.56]} />
          <meshStandardMaterial color="#d7a64e" roughness={0.78} />
        </mesh>
        <mesh castShadow position={[0, 0.21, 0.02]}>
          <sphereGeometry args={[0.38, 12, 8]} />
          <meshStandardMaterial color="#e5d3b9" roughness={0.82} />
        </mesh>
        <mesh castShadow position={[0, 1.63, 0.03]}>
          <cylinderGeometry args={[0.25, 0.26, 0.18, 12]} />
          <meshStandardMaterial color="#d7a64e" roughness={0.84} />
        </mesh>
        <mesh castShadow position={[0, 1.76, 0.03]}>
          <coneGeometry args={[0.21, 0.22, 12]} />
          <meshStandardMaterial color="#d7a64e" roughness={0.84} />
        </mesh>
        <group ref={companionArm} position={[0.35, 1.04, 0.02]}>
          <mesh castShadow position={[0.08, -0.27, 0]}>
            <capsuleGeometry args={[0.1, 0.42, 4, 8]} />
            <meshStandardMaterial color="#315d79" roughness={0.8} />
          </mesh>
          <mesh castShadow position={[0.08, -0.57, 0]}>
            <sphereGeometry args={[0.105, 10, 8]} />
            <meshStandardMaterial color="#eac09f" roughness={0.82} />
          </mesh>
        </group>
        <group ref={companionLeftArm} position={[-0.35, 1.04, 0.02]}>
          <mesh castShadow position={[-0.08, -0.27, 0]}>
            <capsuleGeometry args={[0.1, 0.42, 4, 8]} />
            <meshStandardMaterial color="#315d79" roughness={0.8} />
          </mesh>
          <mesh castShadow position={[-0.08, -0.57, 0]}>
            <sphereGeometry args={[0.105, 10, 8]} />
            <meshStandardMaterial color="#eac09f" roughness={0.82} />
          </mesh>
        </group>
        </group>
        <group ref={companionSittingPose} visible={false}>
          <mesh castShadow position={[0, 0.92, 0]}>
            <capsuleGeometry args={[0.32, 0.38, 5, 10]} />
            <meshStandardMaterial color="#315d79" roughness={0.8} />
          </mesh>
          <mesh castShadow position={[0, 1.44, 0.02]}>
            <sphereGeometry args={[0.28, 16, 12]} />
            <meshStandardMaterial color="#eac09f" roughness={0.82} />
          </mesh>
          <mesh castShadow position={[0, 1.62, -0.02]}>
            <sphereGeometry args={[0.31, 12, 8]} />
            <meshStandardMaterial color="#4b3029" roughness={0.9} />
          </mesh>
          <mesh castShadow position={[0, 1.08, -0.18]}>
            <capsuleGeometry args={[0.22, 0.78, 5, 10]} />
            <meshStandardMaterial color="#4b3029" roughness={0.9} />
          </mesh>
          <mesh castShadow position={[0, 0.52, 0.23]}>
            <boxGeometry args={[0.62, 0.2, 0.62]} />
            <meshStandardMaterial color="#315d79" roughness={0.8} />
          </mesh>
          {[-0.2, 0.2].map((x) => (
            <group key={x}>
              <mesh castShadow position={[x, 0.34, 0.58]}>
                <boxGeometry args={[0.2, 0.5, 0.2]} />
                <meshStandardMaterial color="#315d79" roughness={0.8} />
              </mesh>
              <mesh castShadow position={[x, 0.13, 0.82]}>
                <boxGeometry args={[0.22, 0.18, 0.45]} />
                <meshStandardMaterial color="#e5d3b9" roughness={0.82} />
              </mesh>
            </group>
          ))}
          <mesh castShadow position={[0, 1.74, 0.03]}>
            <cylinderGeometry args={[0.25, 0.26, 0.18, 12]} />
            <meshStandardMaterial color="#d7a64e" roughness={0.84} />
          </mesh>
          <mesh castShadow position={[0, 1.88, 0.03]}>
            <coneGeometry args={[0.21, 0.22, 12]} />
            <meshStandardMaterial color="#d7a64e" roughness={0.84} />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.33, 1.03, 0.08]} rotation={[0.55, 0, -side * 0.35]}>
              <mesh castShadow position={[side * 0.06, -0.23, 0.04]}>
                <capsuleGeometry args={[0.09, 0.35, 4, 8]} />
                <meshStandardMaterial color="#315d79" roughness={0.8} />
              </mesh>
              <mesh castShadow position={[side * 0.06, -0.47, 0.09]}>
                <sphereGeometry args={[0.095, 10, 8]} />
                <meshStandardMaterial color="#eac09f" roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  )
}

export default Player
