"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useState, useRef } from "react";
import * as THREE from "three";
import { GoldParticles } from "./GoldParticles";
import { CssGoldParticles } from "@/components/ui/CssGoldParticles";
import { useWindowSize } from "@/hooks/useWindowSize";

function ParallaxGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const x = state.pointer.x * 0.5;
    const y = state.pointer.y * 0.5;

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      x,
      0.05
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      y,
      0.05
    );
  });

  return <group ref={groupRef}>{children}</group>;
}

function ArchOrnament() {
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (innerRef.current) {
      innerRef.current.rotation.z = elapsed * 0.02;
    }
    if (outerRef.current) {
      outerRef.current.rotation.z = -elapsed * 0.01;
    }
  });

  return (
    <group position={[0, 0, -5]}>
      <mesh ref={innerRef}>
        <ringGeometry args={[2.8, 2.82, 8]} />
        <meshBasicMaterial
          color="#D4AF37"
          opacity={0.12}
          transparent
          wireframe
        />
      </mesh>

      <mesh ref={outerRef}>
        <ringGeometry args={[4.2, 4.23, 12]} />
        <meshBasicMaterial
          color="#C9A646"
          opacity={0.07}
          transparent
          wireframe
        />
      </mesh>

      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.01, 8.5, 0.01]} />
        <meshBasicMaterial color="#F7E7B4" opacity={0.03} transparent />
      </mesh>
      <mesh rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.01, 8.5, 0.01]} />
        <meshBasicMaterial color="#F7E7B4" opacity={0.03} transparent />
      </mesh>
    </group>
  );
}

function LightRays() {
  const raysRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!raysRef.current) return;
    raysRef.current.rotation.z = state.clock.getElapsedTime() * 0.015;
  });

  return (
    <group ref={raysRef} position={[0, 0, -4]}>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} rotation={[0, 0, (Math.PI / 3) * i]}>
          <planeGeometry args={[0.02, 10]} />
          <meshBasicMaterial
            color="#F7E7B4"
            opacity={0.025}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

export function BackgroundCanvas() {
  const { width } = useWindowSize();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || width === undefined) {
    return <div className="fixed inset-0 bg-[#070707] z-0" />;
  }

  if (width < 768) {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#070707]">
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_75%)] rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-[radial-gradient(circle_at_center,rgba(201,166,70,0.05)_0%,transparent_75%)] rounded-full blur-3xl" />
        <CssGoldParticles count={25} />
      </div>
    );
  }

  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;
  const particleCount = isTablet ? 80 : 200;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-[#070707]">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(17,17,17,0.45)_0%,#070707_100%)] z-1 pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={isTablet ? [1, 1.2] : [1, 2]}
      >
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[1, 2, 4]}
          intensity={1.3}
          color="#F7E7B4"
        />

        <ParallaxGroup>
          <Float
            speed={isTablet ? 1 : 1.5}
            rotationIntensity={0.15}
            floatIntensity={0.4}
          >
            <GoldParticles count={particleCount} />
          </Float>
          {isDesktop && (
            <>
              <ArchOrnament />
              <LightRays />
            </>
          )}
        </ParallaxGroup>
      </Canvas>
    </div>
  );
}

export default BackgroundCanvas;
