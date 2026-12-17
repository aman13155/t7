import { Html, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { BallCollider, CuboidCollider, Physics, RigidBody } from '@react-three/rapier'
import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { stops, type Stop } from '../portfolio/content'
import { Car } from '../vehicle/Car'
import type { DriveKeys } from '../vehicle/controls'

type PlantSpot = [number, number, number, number]

const pineSpots: PlantSpot[] = [
  [-12, 0, -1, 0.9], [-12, 0, 3.2, 0.72], [-10.8, 0, 7, 0.68], [-7.8, 0, 8.3, 0.75],
  [-4.3, 0, 7.6, 0.62], [-2.7, 0, 8.1, 0.78], [1, 0, 7.8, 0.7], [4.1, 0, 8.7, 0.76],
  [11.8, 0, 6.7, 0.8], [12.4, 0, 3.8, 0.7], [12.4, 0, -2.3, 0.76], [11.7, 0, -7, 0.82],
  [7.6, 0, -8.7, 0.78], [4.3, 0, -8.8, 0.68], [-4.1, 0, -8, 0.72], [-8.7, 0, -8, 0.72],
]

const orchardSpots: PlantSpot[] = [
  [-6.9, 0, -1.2, 0.74], [-6.5, 0, 1, 0.8], [-8.2, 0, 2.2, 0.7], [6.8, 0, 2.4, 0.72],
  [6.2, 0, 0.1, 0.74], [2, 0, 0.5, 0.7], [-2.5, 0, -5.1, 0.65],
]

const rockSpots: Array<[number, number, number]> = [
  [-11.4, 0.16, 0], [-9.7, 0.14, -2], [-5.7, 0.13, 5.4], [4.9, 0.15, 6.5],
  [10.6, 0.16, 0], [3.7, 0.12, -6.2], [-2.8, 0.14, -7.1], [1.2, 0.12, 5.3],
]

interface IslandProps {
  keys: MutableRefObject<DriveKeys>
  active: boolean
  onStop: (stop: Stop | null) => void
  resetToken: number
  onReset: () => void
  onReady: () => void
}

interface IslandSceneProps extends IslandProps {
  onPosition: (position: [number, number, number]) => void
}

function Ground() {
  return (
    <>
      <mesh position={[0, -0.9, 0]} scale={[16, 0.9, 11]} receiveShadow>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color="#a9c5a1" roughness={0.96} />
      </mesh>
      <RigidBody type="fixed" colliders="cuboid" position={[0, -0.21, 0]}>
        <mesh visible={false}><boxGeometry args={[29, 0.42, 19]} /><meshBasicMaterial /></mesh>
      </RigidBody>
      <mesh position={[0, -1.6, 0]} scale={[1, 0.18, 1]}>
        <sphereGeometry args={[16.9, 48, 24]} />
        <meshStandardMaterial color="#78aaad" roughness={0.52} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.49, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#89c5c6" roughness={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
        <planeGeometry args={[28.5, 18.5]} />
        <meshStandardMaterial color="#a8c99e" roughness={1} />
      </mesh>
    </>
  )
}

function Road() {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-11, 0.035, -5.3),
    new THREE.Vector3(-7.3, 0.035, -4.5),
    new THREE.Vector3(-5.3, 0.035, -1.7),
    new THREE.Vector3(-2.2, 0.035, -1.8),
    new THREE.Vector3(0, 0.035, -4.1),
    new THREE.Vector3(2.8, 0.035, -4.1),
    new THREE.Vector3(5.2, 0.035, -1.2),
    new THREE.Vector3(8.7, 0.035, -1.1),
    new THREE.Vector3(10, 0.035, 2.1),
    new THREE.Vector3(7, 0.035, 4.1),
    new THREE.Vector3(3.2, 0.035, 4.8),
    new THREE.Vector3(0, 0.035, 2.6),
    new THREE.Vector3(-3.3, 0.035, 3.8),
    new THREE.Vector3(-6.5, 0.035, 4.3),
    new THREE.Vector3(-10, 0.035, 2.2),
    new THREE.Vector3(-10, 0.035, -1.2),
  ], false, 'catmullrom', 0.1), [])
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 160, 0.48, 8, false), [curve])
  return (
    <group>
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial color="#d7c6a5" roughness={1} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.18, 0.02, 0]} receiveShadow>
          <planeGeometry args={[0.035, 0.025]} />
          <meshStandardMaterial color="#eee0bf" />
        </mesh>
      ))}
    </group>
  )
}

function Pine({ position, scale = 1, tone = '#517d62' }: { position: [number, number, number]; scale?: number; tone?: string }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.16, 0.84, 7]} />
        <meshStandardMaterial color="#8c7053" roughness={1} />
      </mesh>
      {[0.67, 1.02, 1.34].map((height, i) => (
        <mesh key={height} position={[0, height, 0]} castShadow>
          <coneGeometry args={[0.56 - i * 0.1, 0.84 - i * 0.1, 8]} />
          <meshStandardMaterial color={tone} roughness={0.96} flatShading />
        </mesh>
      ))}
    </group>
  )
}

function OrchardTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.36, 0]} castShadow><cylinderGeometry args={[0.09, 0.13, 0.72, 7]} /><meshStandardMaterial color="#8a6b4f" /></mesh>
      <mesh position={[0, 0.92, 0]} castShadow><icosahedronGeometry args={[0.56, 1]} /><meshStandardMaterial color="#6e9a72" flatShading roughness={0.9} /></mesh>
      <mesh position={[-0.31, 0.76, 0.1]} castShadow><icosahedronGeometry args={[0.35, 0]} /><meshStandardMaterial color="#84a979" flatShading /></mesh>
      <mesh position={[0.27, 0.78, -0.12]} castShadow><icosahedronGeometry args={[0.36, 0]} /><meshStandardMaterial color="#789f74" flatShading /></mesh>
    </group>
  )
}

function Building({ stop, onSelect }: { stop: Stop; onSelect: () => void }) {
  const group = useRef<THREE.Group>(null)
  const [x, , z] = stop.position
  const collisionHalfExtents: Record<Stop['id'], [number, number, number]> = {
    about: [1.1, 1.05, 0.95],
    work: [1.5, 1.1, 1],
    skills: [1.25, 1.05, 1.25],
    journey: [1.1, 1.15, 1],
    contact: [1.15, 1, 1],
  }
  const colors: Record<Stop['id'], string> = {
    about: '#ead7bd',
    work: '#e9e3d3',
    skills: '#e4dfc9',
    journey: '#ead7bd',
    contact: '#e5d7b6',
  }
  useFrame((state) => {
    if (group.current) group.current.position.y = -1 + Math.sin(state.clock.elapsedTime * 1.5 + x) * 0.035
  })

  return (
    <RigidBody type="fixed" colliders={false} position={[x, 1, z]} userData={{ landmark: stop.id }}>
      <CuboidCollider args={collisionHalfExtents[stop.id]} />
      <group ref={group} position={[0, -1, 0]} onClick={(event) => { event.stopPropagation(); onSelect() }}>
      <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.8, 2, 0.26, 10]} />
        <meshStandardMaterial color="#d7c5a2" roughness={0.9} />
      </mesh>
      {stop.id === 'about' && (
        <>
          <mesh position={[0, 0.95, 0]} castShadow><boxGeometry args={[2, 1.55, 1.65]} /><meshStandardMaterial color={colors[stop.id]} roughness={0.82} /></mesh>
          <mesh position={[0, 1.92, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.7, 1.18, 4]} /><meshStandardMaterial color="#bd8063" roughness={0.92} flatShading /></mesh>
          <mesh position={[0, 0.83, 0.84]}><boxGeometry args={[0.43, 0.9, 0.05]} /><meshStandardMaterial color="#8a6752" /></mesh>
          <mesh position={[-0.58, 1.13, 0.84]}><boxGeometry args={[0.42, 0.4, 0.04]} /><meshStandardMaterial color="#83b5b9" /></mesh>
          <mesh position={[0.58, 1.13, 0.84]}><boxGeometry args={[0.42, 0.4, 0.04]} /><meshStandardMaterial color="#83b5b9" /></mesh>
          <mesh position={[-0.64, 0.08, 0.92]}><boxGeometry args={[0.72, 0.16, 0.42]} /><meshStandardMaterial color="#829d75" /></mesh>
          <mesh position={[0.64, 0.08, 0.92]}><boxGeometry args={[0.72, 0.16, 0.42]} /><meshStandardMaterial color="#829d75" /></mesh>
        </>
      )}
      {stop.id === 'work' && (
        <>
          <mesh position={[0, 1.15, 0]} castShadow><boxGeometry args={[2.75, 1.9, 1.72]} /><meshStandardMaterial color={colors[stop.id]} roughness={0.75} /></mesh>
          <mesh position={[0, 2.17, 0]} castShadow><boxGeometry args={[3, 0.16, 1.98]} /><meshStandardMaterial color="#b4a17e" /></mesh>
          {[-0.88, 0, 0.88].map((offset, index) => (
            <group key={offset} position={[offset, 1.17, 0.88]}>
              <mesh><boxGeometry args={[0.68, 0.9, 0.08]} /><meshStandardMaterial color={['#e8a47f', '#91b8bd', '#a8bb8d'][index]} /></mesh>
              <mesh position={[0, 0, 0.05]}><planeGeometry args={[0.54, 0.76]} /><meshStandardMaterial color={['#efd4b3', '#d2e0d9', '#eee2bd'][index]} /></mesh>
            </group>
          ))}
          <mesh position={[0, 0.23, 0.98]}><boxGeometry args={[0.48, 0.68, 0.12]} /><meshStandardMaterial color="#8d7259" /></mesh>
          <mesh position={[0, 2.29, -0.1]} rotation={[0, 0, -0.07]}><boxGeometry args={[0.62, 0.3, 0.05]} /><meshStandardMaterial color="#f0ebdb" /></mesh>
        </>
      )}
      {stop.id === 'skills' && (
        <>
          <mesh position={[0, 0.86, 0]} castShadow><cylinderGeometry args={[1.14, 1.25, 1.52, 8]} /><meshStandardMaterial color={colors[stop.id]} roughness={0.85} /></mesh>
          <mesh position={[0, 1.66, 0]} castShadow><coneGeometry args={[1.42, 0.64, 8]} /><meshStandardMaterial color="#849a70" flatShading /></mesh>
          {[0, 1, 2].map((index) => <mesh key={index} position={[-0.54 + index * 0.54, 0.83, 0.98]}><boxGeometry args={[0.35, 0.68, 0.055]} /><meshStandardMaterial color={['#9bbdc0', '#e7b577', '#b6a3c4'][index]} transparent opacity={0.82} /></mesh>)}
          <mesh position={[0, 0.17, 1.16]}><boxGeometry args={[0.4, 0.45, 0.16]} /><meshStandardMaterial color="#8a7057" /></mesh>
        </>
      )}
      {stop.id === 'journey' && (
        <>
          <mesh position={[0, 1.02, 0]} castShadow><boxGeometry args={[1.62, 1.65, 1.42]} /><meshStandardMaterial color={colors[stop.id]} /></mesh>
          <mesh position={[0, 1.98, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.35, 0.84, 4]} /><meshStandardMaterial color="#758b78" flatShading /></mesh>
          <mesh position={[0, 1.13, 0.74]}><boxGeometry args={[0.54, 0.98, 0.05]} /><meshStandardMaterial color="#d7a076" /></mesh>
          <mesh position={[0, 2.7, 0]}><cylinderGeometry args={[0.055, 0.055, 1.25, 6]} /><meshStandardMaterial color="#8b7557" /></mesh>
          <mesh position={[0.4, 3.16, 0]}><planeGeometry args={[0.78, 0.43]} /><meshStandardMaterial color="#e5b874" side={THREE.DoubleSide} /></mesh>
        </>
      )}
      {stop.id === 'contact' && (
        <>
          <mesh position={[0, 0.8, 0]} castShadow><boxGeometry args={[1.85, 1.34, 1.52]} /><meshStandardMaterial color={colors[stop.id]} /></mesh>
          <mesh position={[0, 1.64, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.5, 0.82, 4]} /><meshStandardMaterial color="#769b91" flatShading /></mesh>
          <mesh position={[0, 0.78, 0.78]}><boxGeometry args={[0.65, 0.7, 0.05]} /><meshStandardMaterial color="#85b5ba" /></mesh>
          <mesh position={[0, 0.18, 0.82]}><boxGeometry args={[0.4, 0.61, 0.12]} /><meshStandardMaterial color="#947253" /></mesh>
          <mesh position={[0.97, 0.62, 0]} rotation={[0, 0, -0.18]}><boxGeometry args={[0.1, 1.4, 0.1]} /><meshStandardMaterial color="#d0b988" /></mesh>
        </>
      )}
      <mesh position={[0, 0.34, 1.75]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.85, 24]} />
        <meshBasicMaterial color={stop.color} transparent opacity={0.16} />
      </mesh>
      <Html position={[0, stop.id === 'journey' ? 3.48 : stop.id === 'skills' ? 2.1 : 2.85, 0]} center distanceFactor={15} style={{ pointerEvents: 'none' }}>
        <div className="world-label"><span className="world-label-dot" style={{ backgroundColor: stop.color }} />{stop.label}</div>
      </Html>
      <mesh position={[0, 0.33, 1.88]} onClick={(event) => { event.stopPropagation(); onSelect() }}>
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      </group>
    </RigidBody>
  )
}

function Decor() {
  return (
    <group>
      {pineSpots.map(([x, y, z, scale], index) => <Pine key={index} position={[x, y, z]} scale={scale} tone={index % 2 ? '#567d66' : '#63886b'} />)}
      {orchardSpots.map(([x, y, z, scale], index) => <OrchardTree key={index} position={[x, y, z]} scale={scale} />)}
      {rockSpots.map(([x, y, z], i) => (
        <mesh key={`rock-${i}`} position={[x, y, z]} rotation={[0.2 * i, 0.3 * i, 0]} castShadow>
          <dodecahedronGeometry args={[0.32 + (i % 3) * 0.08, 0]} />
          <meshStandardMaterial color={i % 2 ? '#a6aa91' : '#b4ad94'} flatShading roughness={0.95} />
        </mesh>
      ))}
      <group position={[-4.7, 0, -3.2]}>
        <mesh position={[0, 0.38, 0]} castShadow><cylinderGeometry args={[0.08, 0.1, 0.72, 7]} /><meshStandardMaterial color="#927451" /></mesh>
        <mesh position={[0, 0.91, 0]} castShadow><sphereGeometry args={[0.24, 12, 10]} /><meshStandardMaterial color="#de9e70" /></mesh>
        <mesh position={[0.22, 1.32, 0]} rotation={[0, 0, -0.18]}><cylinderGeometry args={[0.01, 0.01, 0.8, 5]} /><meshStandardMaterial color="#907454" /></mesh>
        <mesh position={[0.39, 1.6, 0]} rotation={[0.18, 0, 0.15]}><coneGeometry args={[0.22, 0.46, 3]} /><meshStandardMaterial color="#df9c68" flatShading /></mesh>
      </group>
      <group position={[4.8, 0, -3.5]}>
        <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.08, 0.08, 0.6, 8]} /><meshStandardMaterial color="#ac8b65" /></mesh>
        <mesh position={[0, 0.75, 0]}><icosahedronGeometry args={[0.27, 0]} /><meshStandardMaterial color="#e3c16e" roughness={0.6} /></mesh>
        <mesh position={[0, 1.02, 0]}><coneGeometry args={[0.3, 0.3, 5]} /><meshStandardMaterial color="#f0d788" /></mesh>
      </group>
      <Sparkles count={70} scale={[25, 3, 17]} size={2.2} speed={0.18} opacity={0.34} color="#fff4cc" position={[0, 0.7, 0]} />
    </group>
  )
}

function SceneryColliders() {
  return (
    <RigidBody type="fixed" colliders={false} userData={{ kind: 'scenery' }}>
      {pineSpots.map(([x, , z, scale], index) => (
        <BallCollider key={`pine-${index}`} args={[0.16 * scale]} position={[x, 0.26 * scale, z]} />
      ))}
      {orchardSpots.map(([x, , z, scale], index) => (
        <BallCollider key={`orchard-${index}`} args={[0.13 * scale]} position={[x, 0.26 * scale, z]} />
      ))}
      {rockSpots.map(([x, y, z], index) => (
        <BallCollider key={`rock-${index}`} args={[0.3]} position={[x, 0.25 + y, z]} />
      ))}
    </RigidBody>
  )
}

function IslandScene({ keys, active, onStop, resetToken, onReset, onReady, onPosition }: IslandSceneProps) {
  const lastStop = useRef<string | null>(null)
  useEffect(() => {
    lastStop.current = null
    onStop(null)
  }, [resetToken, onStop])

  const updatePosition = (next: [number, number, number]) => {
    onPosition(next)
    if (next[1] < -1.5) onReset()
    let nearest: Stop | null = null
    let shortest = 2.25
    for (const stop of stops) {
      const distance = Math.hypot(next[0] - stop.position[0], next[2] - stop.position[2])
      if (distance < shortest) {
        nearest = stop
        shortest = distance
      }
    }
    if (nearest?.id !== lastStop.current) {
      lastStop.current = nearest?.id ?? null
      onStop(nearest)
    }
  }

  return (
    <>
      <color attach="background" args={['#a9d8da']} />
      <fog attach="fog" args={['#a9d8da', 24, 62]} />
      <ambientLight intensity={1.3} color="#fff3dc" />
      <directionalLight position={[-8, 16, 7]} intensity={2.1} color="#fff0d4" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} />
      <hemisphereLight args={['#d7f0ec', '#73846b', 0.65]} />
      <Suspense fallback={null}>
        <Physics gravity={[0, -9.81, 0]} timeStep="vary">
          <SceneReady onReady={onReady} />
          <Ground />
          <SceneryColliders />
          <Road />
          <Decor />
          {stops.map((stop) => <Building key={stop.id} stop={stop} onSelect={() => onStop(stop)} />)}
          <Car keys={keys} active={active} onPosition={updatePosition} resetToken={resetToken} />
        </Physics>
      </Suspense>
      <mesh position={[-17, 4, -15]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[3.5, 24, 16]} />
        <meshBasicMaterial color="#f7e5be" />
      </mesh>
      <mesh position={[17, 5, -12]}>
        <sphereGeometry args={[2.5, 20, 16]} />
        <meshBasicMaterial color="#f7e5be" />
      </mesh>
    </>
  )
}

export function Island({ keys, active, onStop, resetToken, onReset, onReady }: IslandProps) {
  const playerPosition = useRef<[number, number, number]>([0, 0.43, 3])
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 7, 13], fov: 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => { gl.setClearColor('#a9d8da'); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12 }}
    >
      <IslandScene
        keys={keys}
        active={active}
        onStop={onStop}
        resetToken={resetToken}
        onReset={onReset}
        onReady={onReady}
        onPosition={(position) => { playerPosition.current = position }}
      />
      <FollowCamera playerPosition={playerPosition} />
    </Canvas>
  )
}

function SceneReady({ onReady }: { onReady: () => void }) {
  useEffect(() => onReady(), [onReady])
  return null
}

function FollowCamera({ playerPosition }: { playerPosition: MutableRefObject<[number, number, number]> }) {
  const target = useRef(new THREE.Vector3(0, 0.4, 3))
  const smoothPosition = useRef(new THREE.Vector3(0, 7, 13))
  useFrame(({ camera }, delta) => {
    const body = camera as THREE.PerspectiveCamera
    target.current.set(playerPosition.current[0], playerPosition.current[1] + 0.3, playerPosition.current[2])
    const desired = new THREE.Vector3(target.current.x, target.current.y + 6.2, target.current.z + 10.2)
    smoothPosition.current.lerp(desired, 1 - Math.exp(-delta * 1.65))
    body.position.lerp(smoothPosition.current, 1 - Math.exp(-delta * 2.2))
    body.lookAt(target.current.x, target.current.y, target.current.z - 1.3)
  })
  return null
}
