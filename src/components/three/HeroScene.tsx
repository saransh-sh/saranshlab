// ============================================================================
// HeroScene.tsx — React Three Fiber 3D scene for Hero background
// ============================================================================

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// ── Floating geometric object ──────────────────────────────────────

function FloatingShape({
  position,
  geometry,
  color,
  speed,
  wireframe = false,
}: {
  position: [number, number, number];
  geometry: 'torus' | 'octahedron' | 'icosahedron' | 'dodecahedron';
  color: string;
  speed: number;
  wireframe?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
  });

  const geo = useMemo(() => {
    switch (geometry) {
      case 'torus': return <torusGeometry args={[0.6, 0.2, 16, 32]} />;
      case 'octahedron': return <octahedronGeometry args={[0.5]} />;
      case 'icosahedron': return <icosahedronGeometry args={[0.5, 0]} />;
      case 'dodecahedron': return <dodecahedronGeometry args={[0.5, 0]} />;
    }
  }, [geometry]);

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        {geo}
        <meshStandardMaterial
          color={color}
          wireframe={wireframe}
          transparent
          opacity={wireframe ? 0.3 : 0.15}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  );
}

// ── Particle field ─────────────────────────────────────────────────

function ParticleField({ count = 300 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
      siz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, siz];
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#4af2c8"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── Mouse-reactive camera rig ──────────────────────────────────────

function CameraRig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    state.camera.position.x = Math.sin(t * 0.1) * 0.5;
    state.camera.position.y = Math.cos(t * 0.15) * 0.3;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

// ── Main Scene Export ──────────────────────────────────────────────

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#050505', 5, 20]} />

        {/* Lighting */}
        <ambientLight intensity={0.15} />
        <pointLight position={[5, 5, 5]} intensity={0.4} color="#4af2c8" />
        <pointLight position={[-5, -5, 3]} intensity={0.2} color="#a78bfa" />

        {/* Stars background */}
        <Stars radius={50} depth={50} count={1500} factor={3} saturation={0} fade speed={0.5} />

        {/* Floating shapes */}
        <FloatingShape position={[-3, 1.5, -2]} geometry="torus" color="#4af2c8" speed={1.2} wireframe />
        <FloatingShape position={[3.5, -1, -3]} geometry="octahedron" color="#a78bfa" speed={0.8} wireframe />
        <FloatingShape position={[-1, -2, -1.5]} geometry="icosahedron" color="#f59e0b" speed={1} />
        <FloatingShape position={[2, 2.5, -4]} geometry="dodecahedron" color="#4af2c8" speed={0.6} wireframe />
        <FloatingShape position={[0, -3, -2]} geometry="torus" color="#f472b6" speed={0.9} />

        {/* Particle field */}
        <ParticleField count={300} />

        {/* Camera motion */}
        <CameraRig />
      </Canvas>
    </div>
  );
}
