import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, CornerDownLeft, RotateCcw } from 'lucide-react'
import type { PointerEvent, RefObject } from 'react'
import { stops, type StopId } from '../portfolio/content'
import type { DriveKey, DriveKeys } from '../vehicle/controls'

interface IntroProps {
  visible: boolean
  loading: boolean
  onStart: () => void
}

export function Intro({ visible, loading, onStart }: IntroProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <div className="intro-grain" />
          <motion.div className="intro-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
            <div className="intro-kicker"><span className="tiny-sun" /> A LITTLE WORLD BY RILEY HART</div>
            <h1>Field<br /><em>Notes.</em></h1>
            <p className="intro-copy">A tiny island for big ideas.<br />Take the long way around.</p>
            <button className="start-button" onClick={onStart} disabled={loading}>
              {loading ? <><span className="loading-dot" /> Setting the scene</> : <>Take a drive <ArrowUpRight size={16} /></>}
            </button>
            <div className="intro-meta"><span>AN INTERACTIVE PORTFOLIO</span><span>EST. 2025 · 00° 00′ N</span></div>
          </motion.div>
          <div className="intro-art" aria-hidden="true">
            <div className="intro-sun" />
            <div className="intro-cloud cloud-one" /><div className="intro-cloud cloud-two" />
            <div className="intro-island island-back" /><div className="intro-island island-front" />
            <div className="intro-tower"><i /><i /><i /></div>
            <div className="intro-tree tree-one" /><div className="intro-tree tree-two" /><div className="intro-tree tree-three" />
            <div className="intro-car"><span /><i /></div>
            <div className="intro-water-line line-one" /><div className="intro-water-line line-two" /><div className="intro-water-line line-three" />
          </div>
          <div className="intro-bottom"><span>SCROLL LESS, EXPLORE MORE</span><span className="intro-bottom-arrow"><ArrowDown size={16} /></span></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

interface HudProps {
  started: boolean
  near: StopId | null
  keys: RefObject<DriveKeys>
  mouseMode: boolean
  onToggleMouse: () => void
  onReset: () => void
  onOpenStop: (id: StopId) => void
}

export function Hud({ started, near, keys, mouseMode, onToggleMouse, onReset, onOpenStop }: HudProps) {
  return (
    <AnimatePresence>
      {started && (
        <motion.div className="game-ui" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.65 }}>
          <div className="hud-top">
            <a className="wordmark" href="#home" onClick={(event) => event.preventDefault()}><span className="tiny-sun" /> RILEY HART <span className="wordmark-slash">/</span> FIELD NOTES</a>
            <div className="hud-status"><span className="status-live" /> OPEN TO GOOD THINGS <span className="hud-year">· 2025</span></div>
            <button className={`mouse-mode-button ${mouseMode ? 'is-active' : ''}`} onClick={onToggleMouse} aria-pressed={mouseMode} title={mouseMode ? 'Mouse drive enabled: move to steer, hold left button to accelerate' : 'Enable mouse driving'}>
              {mouseMode ? 'MOUSE DRIVE ON' : 'MOUSE DRIVE'}
            </button>
          </div>
          <div className="hud-left">
            <span className="map-label">THE ISLAND</span>
            <div className="map-card">
              <span className="map-water" />
              <span className="map-island" />
              <span className="map-route" />
              {stops.map((stop) => <button key={stop.id} className={`map-pin ${near === stop.id ? 'is-near' : ''}`} style={{ left: `${50 + stop.position[0] * 2.45}%`, top: `${50 + stop.position[2] * 3.25}%`, '--pin': stop.color } as React.CSSProperties} aria-label={`Open ${stop.label}`} onClick={() => onOpenStop(stop.id)} />)}
              <span className="map-car" />
            </div>
            <span className="map-coordinates">34° 02′ 09″ N<br />118° 28′ 16″ W</span>
          </div>
          <div className="hud-right">
            <span className="control-caption">HOW TO GET AROUND</span>
            <div className="key-guide"><span className="keycap">W</span><div className="key-pair"><span className="keycap">A</span><span className="keycap">S</span><span className="keycap">D</span></div><span className="key-guide-copy">TO DRIVE</span></div>
            {mouseMode
              ? <div className="key-note mouse-help">MOVE TO STEER <span className="key-separator">·</span> HOLD LEFT TO DRIVE <span className="key-separator">·</span> RIGHT TO BRAKE</div>
              : <div className="key-note"><span className="keycap key-wide">SPACE</span><span>BRAKE</span><span className="key-separator">·</span><span className="keycap">R</span><span>RESET</span></div>}
            <div className="hud-locations">
              {stops.map((stop, index) => <button key={stop.id} onClick={() => onOpenStop(stop.id)} className={near === stop.id ? 'location-active' : ''}><span>0{index + 1}</span>{stop.label}<ArrowUpRight size={12} /></button>)}
            </div>
            <button className="reset-button" onClick={onReset}><RotateCcw size={13} /> PUT ME BACK ON THE ROAD</button>
          </div>
          <div className="hud-bottom">
            <div className="drive-tip"><span className="tip-star">✳</span>{near ? <>YOU FOUND {stops.find((stop) => stop.id === near)?.label.toUpperCase()} <span className="tip-divider">—</span> STOP TO TAKE A LOOK</> : <>A GOOD THING MIGHT BE JUST AROUND THE BEND</>}</div>
            <div className="hud-bottom-right"><span>DESIGNED TO WANDER</span><span className="scroll-indicator"><span /> GO YOUR OWN WAY</span></div>
          </div>
          <MobileControls keys={keys} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function MobileControls({ keys }: { keys: RefObject<DriveKeys> }) {
  const press = (key: DriveKey, pressed: boolean) => {
    if (keys.current) keys.current[key] = pressed
  }
  const handle = (key: DriveKey) => ({
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); press(key, true) },
    onPointerUp: () => press(key, false),
    onPointerCancel: () => press(key, false),
    onLostPointerCapture: () => press(key, false),
  })
  return (
    <div className="mobile-controls">
      <div className="mobile-steer">
        <button {...handle('left')} aria-label="Steer left">←</button>
        <button {...handle('right')} aria-label="Steer right">→</button>
      </div>
      <div className="mobile-drive">
        <button className="mobile-gas" {...handle('forward')} aria-label="Accelerate"><ArrowDown size={16} /></button>
        <button className="mobile-brake" {...handle('brake')} aria-label="Brake">BRAKE</button>
      </div>
    </div>
  )
}

export function MiniHint({ near, onOpen }: { near: StopId | null; onOpen: () => void }) {
  const stop = stops.find((item) => item.id === near)
  return (
    <AnimatePresence>
      {stop && (
        <motion.button className="nearby-hint" onClick={onOpen} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
          <span className="hint-dot" style={{ backgroundColor: stop.color }} />
          <span><b>YOU’RE HERE</b><strong>{stop.label}</strong></span>
          <CornerDownLeft size={15} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
