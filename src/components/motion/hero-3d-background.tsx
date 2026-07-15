"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image as DreiImage, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

const galleryPhotos: Array<{
  url: string;
  position: [number, number, number];
  phase: number;
  depthFactor: number;
}> = [
  { url: "/images/hero/egg-trays.jpg", position: [-3.6, 0.6, -1], phase: 0, depthFactor: 0.35 },
  { url: "/images/hero/wheat-field.jpg", position: [-1.1, -0.9, 1.4], phase: 1.6, depthFactor: 0.5 },
  { url: "/images/hero/poultry-barn.jpg", position: [1.6, 0.4, -0.4], phase: 3.1, depthFactor: 0.3 },
  { url: "/images/hero/produce-market.jpg", position: [3.9, -0.6, 0.8], phase: 4.5, depthFactor: 0.45 },
];

/**
 * Undulating hill terrain, vertex-displaced with layered sine waves (no
 * external heightmap/noise dependency needed for a gentle rolling-field look).
 */
function Hills() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(44, 26, 64, 40);
    const position = geo.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const height =
        Math.sin(x * 0.25) * 0.6 +
        Math.cos(y * 0.35 + x * 0.1) * 0.4 +
        Math.sin(x * 0.6 + y * 0.6) * 0.15;
      position.setZ(i, height);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
      <meshStandardMaterial color="#0d1a13" flatShading roughness={1} />
    </mesh>
  );
}

/**
 * Real sourcing photo floating as a lit 3D card — gentle bob + tilt plus its
 * own mouse-parallax depth offset (closer cards drift further than distant
 * ones), so the gallery reads as a layered scene rather than a flat overlay.
 */
function PhotoCard({
  url,
  position,
  phase = 0,
  depthFactor = 0.4,
  scale = [2.5, 1.6] as [number, number],
}: {
  url: string;
  position: [number, number, number];
  phase?: number;
  depthFactor?: number;
  scale?: [number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);
  const parallax = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const t = state.clock.elapsedTime + phase;

    parallax.current.x += (state.pointer.x * depthFactor - parallax.current.x) * 0.04;
    parallax.current.y += (state.pointer.y * depthFactor - parallax.current.y) * 0.04;

    group.position.x = position[0] + parallax.current.x;
    group.position.y = position[1] + Math.sin(t * 0.5) * 0.22 + parallax.current.y;
    group.rotation.y = Math.sin(t * 0.3) * 0.16;
    group.rotation.z = Math.sin(t * 0.22) * 0.035;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Soft dark frame behind the photo */}
      <mesh position={[0, 0, -0.03]}>
        <planeGeometry args={[scale[0] + 0.14, scale[1] + 0.14]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.4} />
      </mesh>
      <DreiImage url={url} scale={scale} radius={0.09} transparent toneMapped={false} />
    </group>
  );
}

/** Slow rising gold dust/fireflies — a small accent of the site's signature particle motion. */
function Fireflies({ count = 60 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = Math.random() * 4 - 1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 + 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    const points = ref.current;
    if (!points) return;
    const position = points.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const nextY = position.getY(i) + delta * 0.15;
      position.setY(i, nextY > 3 ? -1 : nextY);
      position.setX(i, position.getX(i) + Math.sin(state.clock.elapsedTime + i) * 0.001);
    }
    position.needsUpdate = true;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#f5921f"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

/** Gentle autonomous drift plus subtle mouse parallax on the camera. */
function CameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 1.1;
    const targetY = 0.8 + state.pointer.y * 0.4;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.02;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.02;
    state.camera.lookAt(0, -0.2, 0);
  });
  return null;
}

export function Hero3DBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 z-0 bg-fresh-green-darker overflow-hidden">
      {/* Golden-hour horizon wash — a soft glow low in frame, dark everywhere else so
          the headline stays legible and the silhouettes read against the warmth */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(to bottom, #08100B 0%, #0d1a13 52%, #251705 72%, rgba(238,116,6,0.55) 84%, #1a1207 94%, #08100B 100%)",
        }}
      />

      {/* Dairy-farm scene is purely decorative continuous motion — skip it entirely
          under prefers-reduced-motion, matching every other continuous-motion piece
          in this codebase (see PLACEHOLDERS.md). */}
      {!reduceMotion && (
        <Canvas
          camera={{ position: [0, 0.8, 7], fov: 50 }}
          className="absolute inset-0 z-10"
          dpr={[1, 2]} // Support retina displays but cap at 2x for performance
          gl={{ alpha: true }}
        >
          <fog attach="fog" args={["#08100B", 9, 22]} />
          <ambientLight intensity={0.3} color="#1f422e" />
          {/* Warm gold key light from behind the herd — rim-lights every silhouette */}
          <directionalLight position={[-6, 4, -5]} intensity={1.8} color="#f5921f" />
          <directionalLight position={[4, 3, 6]} intensity={0.3} color="#edf2f0" />

          <CameraRig />
          <Hills />
          {galleryPhotos.map((photo) => (
            <PhotoCard
              key={photo.url}
              url={photo.url}
              position={photo.position}
              phase={photo.phase}
              depthFactor={photo.depthFactor}
            />
          ))}
          <Fireflies />
        </Canvas>
      )}

      {/* Film grain overlay for editorial/cinematic feel */}
      <div
        className="absolute inset-0 z-20 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      {/* Gradient mask to fade into the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-fresh-green-darker to-transparent z-20 pointer-events-none" />
    </div>
  );
}
