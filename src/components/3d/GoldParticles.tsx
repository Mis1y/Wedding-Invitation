"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GoldParticlesProps {
  count?: number;
}

export function GoldParticles({ count = 200 }: GoldParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions, speeds, and noise seeds for horizontal movement
  const [positions, speeds, noise] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const nse = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Spread positions: X between [-8, 8], Y between [-8, 8], Z between [-5, 5]
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      // Speed of upward motion
      spd[i] = 0.003 + Math.random() * 0.008;

      // Noise factors
      nse[i * 3] = Math.random() * 100;
      nse[i * 3 + 1] = Math.random() * 100;
      nse[i * 3 + 2] = Math.random() * 100;
    }
    return [pos, spd, nse];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    const posArr = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Vertical upward flow
      posArr[i * 3 + 1] += speeds[i];

      // Subtle lateral drift (Sway)
      posArr[i * 3] += Math.sin(time + noise[i * 3]) * 0.0015;
      posArr[i * 3 + 2] += Math.cos(time + noise[i * 3 + 2]) * 0.001;

      // Reset when particle goes above screen
      if (posArr[i * 3 + 1] > 8) {
        posArr[i * 3 + 1] = -8;
        posArr[i * 3] = (Math.random() - 0.5) * 16;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#D4AF37"
        size={0.065}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
export default GoldParticles;
