import { useEffect, useRef, useState } from 'react'
import WorldCanvas from './components/WorldCanvas'

function needsTouchControls() {
  if (typeof window === 'undefined') return false
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const compactTouchDevice = typeof navigator !== 'undefined' &&
    navigator.maxTouchPoints > 0 &&
    window.innerWidth <= 1200
  return coarsePointer || compactTouchDevice
}

function App() {
  const [activeHome, setActiveHome] = useState(null)
  const [homePrompt, setHomePrompt] = useState('')
  const [actionRequest, setActionRequest] = useState(null)
  const [actionMessage, setActionMessage] = useState('')
  const [kissHeartUntil, setKissHeartUntil] = useState(0)
  const [touchControls, setTouchControls] = useState(needsTouchControls)
  const [joystickKnob, setJoystickKnob] = useState({ x: 0, y: 0 })
  const [interactRequest, setInteractRequest] = useState(0)
  const touchInput = useRef({ forward: 0, sideways: 0, run: false })
  const joystickPointer = useRef(null)

  useEffect(() => {
    const updateTouchControls = () => setTouchControls(needsTouchControls())
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)')
    window.addEventListener('resize', updateTouchControls)
    window.addEventListener('orientationchange', updateTouchControls)
    coarsePointerQuery.addEventListener('change', updateTouchControls)
    return () => {
      window.removeEventListener('resize', updateTouchControls)
      window.removeEventListener('orientationchange', updateTouchControls)
      coarsePointerQuery.removeEventListener('change', updateTouchControls)
    }
  }, [])

  useEffect(() => {
    if (!kissHeartUntil) return undefined
    const timeout = window.setTimeout(() => setKissHeartUntil(0), kissHeartUntil - Date.now())
    return () => window.clearTimeout(timeout)
  }, [kissHeartUntil])

  function requestAction(type) {
    setActionRequest((previous) => ({ type, id: (previous?.id ?? 0) + 1 }))
    setKissHeartUntil(type === 'kiss' ? Date.now() + 8500 : 0)
  }

  return (
    <main className="relative h-dvh min-h-[480px] w-full overflow-hidden bg-slate-950 text-stone-800 landscape:min-h-0">
      <WorldCanvas
        activeHome={activeHome}
        actionRequest={actionRequest}
        interactRequest={interactRequest}
        touchInput={touchInput}
        onActionMessage={setActionMessage}
        onEnterHome={setActiveHome}
        onExitHome={() => setActiveHome(null)}
        onPromptChange={setHomePrompt}
      />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-4 sm:p-6">
        <div className={`absolute flex items-center rounded-2xl border border-white/55 bg-slate-950/55 text-white shadow-lg shadow-slate-950/20 backdrop-blur-md ${touchControls ? 'left-3 top-3 gap-1.5 px-2.5 py-1.5 sm:left-4 sm:top-4' : 'left-1/2 top-3 -translate-x-1/2 gap-2 px-3 py-2 sm:top-5 sm:gap-3 sm:px-5 sm:py-3'}`}>
          <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-amber-100/30 bg-rose-100/15 text-lg text-amber-100 sm:size-9 sm:text-xl">
            ✦
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-bold tracking-wide text-white sm:text-sm">Dream City</span>
            <span className="block truncate text-[9px] text-amber-100/90 sm:mt-0.5 sm:text-xs">
              A little winter magic
            </span>
          </span>
        </div>
      </header>

      {!touchControls && (
        <section className="pointer-events-none absolute bottom-5 left-4 z-10 max-w-sm sm:bottom-7 sm:left-7">
          <div className="rounded-2xl border border-white/60 bg-white/85 p-4 shadow-xl shadow-emerald-950/10 backdrop-blur-md sm:p-5">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-red-700">Christmas Eve · Night Walk</p>
            <h1 className="font-serif text-2xl leading-tight tracking-tight text-emerald-950 sm:text-3xl">
              {activeHome ? `Welcome inside ${activeHome.name}` : 'A snowy city night'}
            </h1>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone-600 sm:text-sm">
              {activeHome
                ? `Take a look around ${activeHome.type === 'shop' ? 'the shop' : 'this home'}. Head to the front door and press E when you are ready to step outside.`
                : 'Explore wide downtown streets, visit the winter park, cross the riverside bridges and relax by the seafront.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] text-stone-600 sm:text-xs">
              <span className="rounded-lg bg-stone-100 px-2 py-1"><kbd className="font-semibold text-stone-800">W / ↑</kbd> forward</span>
              <span className="rounded-lg bg-stone-100 px-2 py-1"><kbd className="font-semibold text-stone-800">A D</kbd> strafe</span>
              <span className="rounded-lg bg-stone-100 px-2 py-1"><kbd className="font-semibold text-stone-800">S / ↓</kbd> back</span>
              <span className="rounded-lg bg-stone-100 px-2 py-1"><kbd className="font-semibold text-stone-800">Shift</kbd> run</span>
              <span className="rounded-lg bg-emerald-50 px-2 py-1 text-emerald-800">Drag mouse · look up/down</span>
              <span className="rounded-lg bg-amber-50 px-2 py-1 text-amber-900">
                <kbd className="font-semibold">E</kbd> {activeHome ? 'leave' : 'enter · sit · stand'}
              </span>
            </div>
          </div>
        </section>
      )}

      {homePrompt && (
        <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-white/60 bg-stone-950/75 px-4 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur">
          {!touchControls && <kbd className="mr-2 rounded-md bg-white/20 px-2 py-1 font-bold">E</kbd>}
          {homePrompt.replace(/^Press E to /, '')}
        </div>
      )}

      {actionMessage && (
        <div
          role="status"
          className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-xl border border-white/60 bg-stone-950/80 px-4 py-2.5 text-center text-sm font-medium text-white shadow-lg backdrop-blur ${touchControls ? 'bottom-40 landscape:bottom-auto landscape:top-20' : 'bottom-24'}`}
        >
          {actionMessage}
        </div>
      )}

      {kissHeartUntil > 0 && !activeHome && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[28%] z-30 -translate-x-1/2 animate-pulse text-7xl font-bold leading-none text-rose-500 drop-shadow-[0_0_10px_rgba(255,255,255,0.95)]"
        >
          ♥
        </div>
      )}

      {touchControls && (
        <>
          <div
            aria-label="Movement joystick"
            className="pointer-events-auto absolute bottom-10 left-4 z-20 grid size-18 touch-none select-none place-items-center rounded-full border border-white/45 bg-slate-950/30 shadow-lg backdrop-blur-sm landscape:bottom-3 landscape:left-3 landscape:size-20 !bottom-10 !left-6 !size-20 landscape:!bottom-6 landscape:!left-5 landscape:!size-20"
            onPointerDown={(event) => {
              event.preventDefault()
              joystickPointer.current = event.pointerId
              event.currentTarget.setPointerCapture(event.pointerId)
              const rect = event.currentTarget.getBoundingClientRect()
              const radius = rect.width * 0.34
              const dx = event.clientX - (rect.left + rect.width / 2)
              const dy = event.clientY - (rect.top + rect.height / 2)
              const distance = Math.hypot(dx, dy)
              const scale = distance > radius ? radius / distance : 1
              const x = dx * scale
              const y = dy * scale
              setJoystickKnob({ x, y })
              touchInput.current = { forward: -y / radius, sideways: x / radius, run: distance > radius * 0.78 }
            }}
            onPointerMove={(event) => {
              if (joystickPointer.current !== event.pointerId) return
              const rect = event.currentTarget.getBoundingClientRect()
              const radius = rect.width * 0.34
              const dx = event.clientX - (rect.left + rect.width / 2)
              const dy = event.clientY - (rect.top + rect.height / 2)
              const distance = Math.hypot(dx, dy)
              const scale = distance > radius ? radius / distance : 1
              const x = dx * scale
              const y = dy * scale
              setJoystickKnob({ x, y })
              touchInput.current = { forward: -y / radius, sideways: x / radius, run: distance > radius * 0.78 }
            }}
            onPointerUp={(event) => {
              if (joystickPointer.current !== event.pointerId) return
              joystickPointer.current = null
              setJoystickKnob({ x: 0, y: 0 })
              touchInput.current = { forward: 0, sideways: 0, run: false }
            }}
            onPointerCancel={() => {
              joystickPointer.current = null
              setJoystickKnob({ x: 0, y: 0 })
              touchInput.current = { forward: 0, sideways: 0, run: false }
            }}
          >
            <span className="pointer-events-none absolute text-[8px] font-semibold uppercase tracking-widest text-white/75">Move</span>
            <span
              className="pointer-events-none absolute size-10 rounded-full border border-white/60 bg-white/40 shadow-md landscape:size-9"
              style={{ transform: `translate(${joystickKnob.x}px, ${joystickKnob.y}px)` }}
            />
          </div>
          <button
            type="button"
            onClick={() => setInteractRequest((request) => request + 1)}
            className={`pointer-events-auto absolute bottom-32 right-4 z-20 grid size-18 place-items-center rounded-full border border-white/70 bg-amber-100/90 px-1 text-center text-[10px] font-bold text-amber-950 shadow-lg backdrop-blur-sm active:scale-95 landscape:bottom-3 landscape:right-3 landscape:size-12 ${touchControls ? '!bottom-10 !left-auto !right-4 !size-14 landscape:!bottom-6 landscape:!left-auto landscape:!right-3 landscape:!size-14' : ''}`}
          >
            <span>{activeHome ? 'Leave' : 'Interact'}</span>
          </button>
        </>
      )}

      {!activeHome && (
        <section
          aria-label="Partner actions"
          className={`absolute bottom-4 right-4 z-20 flex flex-col gap-2 rounded-2xl border border-white/60 bg-white/85 p-3 shadow-lg shadow-emerald-950/15 backdrop-blur-md sm:bottom-6 sm:right-6 ${touchControls ? '!top-3 !right-3 !bottom-auto !left-auto !flex-col !items-start !gap-1 !rounded-xl !p-1.5 !translate-x-0 landscape:!top-3 landscape:!right-3 landscape:!bottom-auto landscape:!left-auto landscape:!translate-x-0 landscape:!gap-1 landscape:!p-1.5' : ''}`}
        >
          <p className={`text-xs font-semibold text-emerald-950 ${touchControls ? 'text-[10px] landscape:hidden' : ''}`}>Together</p>
          <div className={`flex gap-2 ${touchControls ? '!gap-1 landscape:!gap-1' : ''}`}>
            <button
              type="button"
              onClick={() => requestAction('circle')}
              className={`rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 ${touchControls ? '!px-2 !py-1 !text-[10px] landscape:!px-2 landscape:!py-1 landscape:!text-[10px]' : ''}`}
            >
              Circle
            </button>
            <button
              type="button"
              onClick={() => requestAction('kiss')}
              className={`rounded-xl bg-rose-100 px-3 py-2 text-xs font-semibold text-rose-950 transition hover:bg-rose-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-800 ${touchControls ? '!px-2 !py-1 !text-[10px] landscape:!px-2 landscape:!py-1 landscape:!text-[10px]' : ''}`}
            >
              Kiss
            </button>
            <button
              type="button"
              onClick={() => requestAction('pose')}
              className={`rounded-xl bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 ${touchControls ? '!px-2 !py-1 !text-[10px] landscape:!px-2 landscape:!py-1 landscape:!text-[10px]' : ''}`}
            >
              Pose
            </button>
          </div>
          <p className={`max-w-48 text-[10px] leading-snug text-stone-600 ${touchControls ? 'hidden' : ''}`}>
            Get close to your partner to share a moment.
          </p>
        </section>
      )}

      <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 rounded-xl border border-white/50 bg-white/75 px-3 py-2 text-xs text-stone-600 shadow-md backdrop-blur sm:block">
        Let it snow <span className="ml-1 text-blue-700">✦</span>
      </div>
    </main>
  )
}

export default App
