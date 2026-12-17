import { lazy, Suspense, useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useDriveKeys } from './vehicle/controls'
import { stops, type Stop } from './portfolio/content'
import { Hud, Intro, MiniHint } from './ui/Interface'
import { PortfolioPanel } from './ui/PortfolioPanel'

const Island = lazy(() => import('./world/Island').then((module) => ({ default: module.Island })))

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const keys = useDriveKeys()
  const reducedMotion = useReducedMotion()
  const [started, setStarted] = useState(false)
  const [worldRequested, setWorldRequested] = useState(false)
  const [launching, setLaunching] = useState(false)
  const [loading, setLoading] = useState(true)
  const [openStop, setOpenStop] = useState<Stop | null>(null)
  const [near, setNear] = useState<Stop | null>(null)
  const [mouseMode, setMouseMode] = useState(false)
  const [resetToken, setResetToken] = useState(0)
  const startedRef = useRef<HTMLDivElement>(null)
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (started || reducedMotion) return
    const tween = gsap.to('.intro-island', { y: -7, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.4 })
    gsap.to('.intro-sun', { scale: 1.04, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    return () => { tween.kill(); gsap.killTweensOf('.intro-sun') }
  }, [started, reducedMotion])

  useEffect(() => {
    if (!started) return
    const keyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'r') setResetToken((value) => value + 1)
      if (event.key === 'Escape') setOpenStop(null)
    }
    window.addEventListener('keydown', keyDown)
    return () => window.removeEventListener('keydown', keyDown)
  }, [started])

  const handleStop = useCallback((stop: Stop | null) => {
    setNear(stop)
    if (stop) setOpenStop(stop)
  }, [])

  const reset = useCallback(() => {
    setOpenStop(null)
    setNear(null)
    setResetToken((value) => value + 1)
  }, [])

  const worldReady = useCallback(() => {
    setStarted(true)
    setLaunching(false)
  }, [])

  const openById = (id: Stop['id']) => {
    const stop = stops.find((item) => item.id === id)
    if (stop) setOpenStop(stop)
  }

  const changeMouseMode = (enabled: boolean) => {
    keys.current.mouseMode = enabled
    keys.current.mouseSteer = 0
    keys.current.mouseForward = false
    keys.current.mouseBrake = false
    setMouseMode(enabled)
  }

  const updateMouseSteering = (event: PointerEvent<HTMLDivElement>) => {
    if (!keys.current.mouseMode || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const position = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const deadZone = 0.12
    keys.current.mouseSteer = Math.abs(position) < deadZone
      ? 0
      : Math.sign(position) * (Math.abs(position) - deadZone) / (1 - deadZone)
  }

  const handleMouseDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!keys.current.mouseMode || event.pointerType !== 'mouse') return
    if (event.button === 0) keys.current.mouseForward = true
    if (event.button === 2) keys.current.mouseBrake = true
    if (event.button === 0 || event.button === 2) event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleMouseUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button === 0) keys.current.mouseForward = false
    if (event.button === 2) keys.current.mouseBrake = false
  }

  const releaseMouseControls = () => {
    keys.current.mouseForward = false
    keys.current.mouseBrake = false
    keys.current.mouseSteer = 0
  }

  const preventMouseContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
    if (keys.current.mouseMode) event.preventDefault()
  }

  const start = () => {
    if (!loading && !launching) {
      setLaunching(true)
      setWorldRequested(true)
    }
  }

  return (
    <main className="experience" ref={startedRef}>
      <div
        className="world-canvas"
        onPointerMove={updateMouseSteering}
        onPointerDown={handleMouseDown}
        onPointerUp={handleMouseUp}
        onPointerCancel={releaseMouseControls}
        onPointerLeave={releaseMouseControls}
        onContextMenu={preventMouseContextMenu}
      >
        {worldRequested && (
          <Suspense fallback={null}>
            <Island keys={keys} active={started && !openStop} onStop={handleStop} resetToken={resetToken} onReset={reset} onReady={worldReady} />
          </Suspense>
        )}
      </div>
      <Intro visible={!started} loading={loading || launching} onStart={start} />
      <Hud
        started={started}
        near={near?.id ?? null}
        keys={keys}
        mouseMode={mouseMode}
        onToggleMouse={() => changeMouseMode(!mouseMode)}
        onReset={reset}
        onOpenStop={openById}
      />
      {started && <MiniHint near={near?.id ?? null} onOpen={() => near && setOpenStop(near)} />}
      <PortfolioPanel stop={openStop} onClose={() => setOpenStop(null)} />
      {!started && <span className="screen-reader-only">An interactive 3D portfolio island is loading.</span>}
      {isMobile && <span className="screen-reader-only">Touch and hold the on-screen arrows to drive.</span>}
    </main>
  )
}
