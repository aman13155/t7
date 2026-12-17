import { useFrame } from '@react-three/fiber'
import { RigidBody, type RapierRigidBody } from '@react-three/rapier'
import { useEffect, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import type { DriveKeys } from './controls'

interface CarProps {
  keys: MutableRefObject<DriveKeys>
  active: boolean
  onPosition: (position: [number, number, number]) => void
  resetToken: number
}

function Wheel({ position, front }: { position: [number, number, number]; front: boolean }) {
  const wheel = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (wheel.current) wheel.current.rotation.x -= delta * 5
  })
  return (
    <group position={position}>
      {front && <mesh position={[0, 0, 0.09]}><boxGeometry args={[0.08, 0.08, 0.18]} /><meshStandardMaterial color="#d7d0bc" /></mesh>}
      <mesh ref={wheel} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.13, 12]} />
        <meshStandardMaterial color="#263635" roughness={0.8} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.085, 0.085, 0.136, 12]} />
        <meshStandardMaterial color="#e2bb75" metalness={0.15} roughness={0.5} />
      </mesh>
    </group>
  )
}

export function Car({ keys, active, onPosition, resetToken }: CarProps) {
  const body = useRef<RapierRigidBody>(null)
  const yaw = useRef(0)
  const reportClock = useRef(0)
  useEffect(() => {
    if (!resetToken) return
    body.current?.setTranslation({ x: 0, y: 0.43, z: 3 }, true)
    body.current?.setLinvel({ x: 0, y: 0, z: 0 }, true)
    body.current?.setAngvel({ x: 0, y: 0, z: 0 }, true)
    yaw.current = 0
  }, [resetToken])

  useFrame((_, delta) => {
    const rigidBody = body.current
    if (!rigidBody) return
    const step = Math.min(delta, 0.04)
    const input = keys.current
    const velocity = rigidBody.linvel()
    const forward = new THREE.Vector3(Math.sin(yaw.current), 0, Math.cos(yaw.current))
    const speed = Math.hypot(velocity.x, velocity.z)

    if (active) {
      const direction = Number(input.forward || (input.mouseMode && input.mouseForward)) - Number(input.reverse)
      if (direction) {
        const force = direction > 0 ? 14 : 9
        rigidBody.applyImpulse({ x: forward.x * force * step, y: 0, z: forward.z * force * step }, true)
      }
      if (input.brake || (input.mouseMode && input.mouseBrake)) {
        rigidBody.setLinvel({ x: velocity.x * Math.max(0, 1 - step * 4.2), y: velocity.y, z: velocity.z * Math.max(0, 1 - step * 4.2) }, true)
      } else if (!direction) {
        rigidBody.setLinvel({ x: velocity.x * Math.max(0, 1 - step * 0.48), y: velocity.y, z: velocity.z * Math.max(0, 1 - step * 0.48) }, true)
      }
      const steering = Number(input.right) - Number(input.left) + (input.mouseMode ? input.mouseSteer : 0)
      if (steering && speed > 0.12) yaw.current += steering * step * Math.min(1.7, 0.52 + speed * 0.28) * (input.reverse ? -1 : 1)
      rigidBody.setRotation({ x: 0, y: Math.sin(yaw.current / 2), z: 0, w: Math.cos(yaw.current / 2) }, true)
    }

    reportClock.current += step
    if (reportClock.current > 0.14) {
      reportClock.current = 0
      const position = rigidBody.translation()
      onPosition([position.x, position.y, position.z])
    }
  })

  return (
    <RigidBody
      ref={body}
      position={[0, 0.65, 3]}
      colliders="cuboid"
      type="dynamic"
      mass={1.2}
      linearDamping={0.12}
      angularDamping={2}
      enabledRotations={[false, true, false]}
      ccd
      userData={{ vehicle: true }}
    >
      <group>
        <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.34, 1.65]} />
          <meshStandardMaterial color="#f0a268" roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.29, -0.12]} castShadow>
          <boxGeometry args={[0.71, 0.42, 0.78]} />
          <meshStandardMaterial color="#f4eee0" roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.31, 0.28]}>
          <boxGeometry args={[0.67, 0.27, 0.16]} />
          <meshStandardMaterial color="#87b9bd" roughness={0.25} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.31, -0.51]}>
          <boxGeometry args={[0.64, 0.27, 0.15]} />
          <meshStandardMaterial color="#87b9bd" roughness={0.25} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.42, -0.14]}>
          <boxGeometry args={[0.55, 0.035, 0.53]} />
          <meshStandardMaterial color="#fff4dd" roughness={0.55} />
        </mesh>
        <mesh position={[0.28, 0.27, 0.84]}><boxGeometry args={[0.15, 0.1, 0.045]} /><meshStandardMaterial color="#fff2c6" emissive="#ffc765" emissiveIntensity={0.4} /></mesh>
        <mesh position={[-0.28, 0.27, 0.84]}><boxGeometry args={[0.15, 0.1, 0.045]} /><meshStandardMaterial color="#fff2c6" emissive="#ffc765" emissiveIntensity={0.4} /></mesh>
        <mesh position={[0.28, 0.13, -0.57]}><boxGeometry args={[0.13, 0.1, 0.045]} /><meshStandardMaterial color="#c66d58" emissive="#af4938" emissiveIntensity={0.25} /></mesh>
        <mesh position={[-0.28, 0.13, -0.57]}><boxGeometry args={[0.13, 0.1, 0.045]} /><meshStandardMaterial color="#c66d58" emissive="#af4938" emissiveIntensity={0.25} /></mesh>
        <Wheel position={[-0.52, -0.09, 0.49]} front />
        <Wheel position={[0.52, -0.09, 0.49]} front />
        <Wheel position={[-0.52, -0.09, -0.52]} front={false} />
        <Wheel position={[0.52, -0.09, -0.52]} front={false} />
        <mesh position={[0, 0.53, -0.55]} castShadow>
          <boxGeometry args={[0.37, 0.04, 0.14]} />
          <meshStandardMaterial color="#f0a268" />
        </mesh>
      </group>
    </RigidBody>
  )
}
