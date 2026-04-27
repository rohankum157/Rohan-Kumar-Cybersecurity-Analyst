"use client"

import { useRef, useMemo, useEffect, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { MathUtils } from "three"
import type { Points, ShaderMaterial } from "three"

function ParticleField() {
  const pointsRef = useRef<Points>(null)
  const materialRef = useRef<ShaderMaterial>(null)
  const { pointer } = useThree()

  const particleCount = 2000

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: [0, 0] },
    }),
    []
  )

  const vertexShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    attribute float aScale;
    varying float vDistance;
    
    void main() {
      vec3 pos = position;
      
      // Wave motion
      pos.y += sin(pos.x * 0.5 + uTime) * 0.3;
      pos.x += cos(pos.y * 0.5 + uTime * 0.8) * 0.2;
      pos.z += sin(pos.x * 0.3 + pos.y * 0.3 + uTime * 0.5) * 0.4;
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      vDistance = length(mvPosition.xyz);
      
      gl_PointSize = (50.0 / -mvPosition.z) * (1.0 + sin(uTime + position.x) * 0.3);
      gl_Position = projectionMatrix * mvPosition;
    }
  `

  const fragmentShader = `
    varying float vDistance;
    
    void main() {
      float distanceToCenter = length(gl_PointCoord - vec2(0.5));
      if (distanceToCenter > 0.5) discard;
      
      float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
      alpha *= smoothstep(15.0, 5.0, vDistance);
      
      vec3 color = vec3(0.0, 0.8, 0.4); // Cyber green
      gl_FragColor = vec4(color, alpha * 0.6);
    }
  `

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta * 0.5
      materialRef.current.uniforms.uMouse.value = [pointer.x, pointer.y]
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02
      pointsRef.current.rotation.x = MathUtils.lerp(
        pointsRef.current.rotation.x,
        pointer.y * 0.1,
        0.05
      )
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  )
}

function DataStreams() {
  const groupRef = useRef<THREE.Group>(null)

  const streams = useMemo(() => {
    const data = []
    for (let i = 0; i < 20; i++) {
      data.push({
        x: (Math.random() - 0.5) * 8,
        z: (Math.random() - 0.5) * 8,
        speed: 0.5 + Math.random() * 1.5,
        height: 2 + Math.random() * 4,
        delay: Math.random() * Math.PI * 2,
      })
    }
    return data
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const stream = streams[i]
        child.position.y = Math.sin(state.clock.elapsedTime * stream.speed + stream.delay) * stream.height
      })
    }
  })

  return (
    <group ref={groupRef}>
      {streams.map((stream, i) => (
        <mesh key={i} position={[stream.x, 0, stream.z]}>
          <boxGeometry args={[0.02, 0.5, 0.02]} />
          <meshBasicMaterial color="#00cc66" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export function CyberMatrix() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-32 h-32 border border-[#00cc66]/20 animate-pulse rounded-full" />
      </div>
    )
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      className="w-full h-full"
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      <ambientLight intensity={0.3} />
      <ParticleField />
      <DataStreams />
    </Canvas>
  )
}
