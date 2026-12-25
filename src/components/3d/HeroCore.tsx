"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface HeroCoreProps {
  scrollProgress?: number;
  reducedMotion?: boolean;
}

export function HeroCore({
  scrollProgress = 0,
  reducedMotion = false,
}: HeroCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const limeRingRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const satellitePositions = useMemo(
    () => [
      new THREE.Vector3(2.55, 0.35, 0.2),
      new THREE.Vector3(-2.45, -0.45, 0.55),
      new THREE.Vector3(0.4, 2.3, -0.7),
      new THREE.Vector3(-0.35, -2.25, -0.4),
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointer.x * 0.48 + scrollProgress * 1.35;
      const targetRotX = -pointer.y * 0.32 + scrollProgress * 0.45;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        reducedMotion ? 0.08 : 0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        reducedMotion ? 0.08 : 0.05
      );

      const scaleTarget = THREE.MathUtils.lerp(1, 0.84, Math.min(scrollProgress, 1));
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, scaleTarget, 0.06)
      );
    }

    if (reducedMotion) return;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.16;
      outerRingRef.current.rotation.x = Math.sin(t * 0.25) * 0.22 + 0.85;
    }

    if (limeRingRef.current) {
      limeRingRef.current.rotation.z -= dt * 0.32;
      limeRingRef.current.rotation.y = Math.cos(t * 0.22) * 0.35 + 0.4;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y += dt * 0.11;
      cageRef.current.rotation.x -= dt * 0.08;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.48;
      innerCoreRef.current.rotation.z += dt * 0.26;
      const pulse = 1 + Math.sin(t * 2.1) * 0.055;
      innerCoreRef.current.scale.setScalar(pulse);
    }

    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += dt * 0.24;
      satellitesRef.current.rotation.z += dt * 0.07;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.42}
      >
        {/* Outer brushed obsidian gyroscope ring */}
        <mesh ref={outerRingRef} castShadow receiveShadow>
          <torusGeometry args={[2.18, 0.065, 28, 128]} />
          <meshStandardMaterial
            color="#1c2026"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {/* Secondary precision neon-lime orbital ring */}
        <mesh ref={limeRingRef} rotation={[1.1, 0.4, 0]}>
          <torusGeometry args={[1.76, 0.018, 20, 128]} />
          <meshStandardMaterial
            color="#b8ff3b"
            emissive="#b8ff3b"
            emissiveIntensity={2.1}
            toneMapped={false}
          />
        </mesh>

        {/* Diagonal hairline titanium ring */}
        <mesh rotation={[0.55, -0.85, 0.25]}>
          <torusGeometry args={[2.52, 0.008, 12, 120]} />
          <meshStandardMaterial
            color="#6e766b"
            metalness={0.85}
            roughness={0.3}
            transparent
            opacity={0.48}
          />
        </mesh>

        {/* Sculpted dark wireframe geodesic shell */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshStandardMaterial
            color="#b8ff3b"
            emissive="#4a7010"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.32}
          />
        </mesh>

        {/* Obsidian reflective crystalline core */}
        <mesh>
          <octahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color="#0b0d10"
            metalness={0.78}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
            reflectivity={1}
          />
        </mesh>

        {/* Inner glowing lime energy heart */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#d7ff82"
            emissive="#b8ff3b"
            emissiveIntensity={3.2}
            toneMapped={false}
            roughness={0.18}
          />
        </mesh>

        {/* Orbiting geometric satellite nodes */}
        <group ref={satellitesRef}>
          {satellitePositions.map((pos, idx) => (
            <group key={idx} position={pos}>
              <mesh>
                <octahedronGeometry args={[idx % 2 === 0 ? 0.1 : 0.075, 0]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? "#b8ff3b" : "#1c2026"}
                  emissive={idx % 2 === 0 ? "#b8ff3b" : "#000000"}
                  emissiveIntensity={idx % 2 === 0 ? 1.8 : 0}
                  metalness={0.85}
                  roughness={0.2}
                  toneMapped={idx % 2 !== 0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      {/* Subtle atmospheric dust motes */}
      {!reducedMotion && (
        <>
          <Sparkles
            count={64}
            scale={7.5}
            size={1.6}
            speed={0.28}
            opacity={0.48}
            color="#b8ff3b"
          />
          <Sparkles
            count={48}
            scale={9}
            size={1.1}
            speed={0.16}
            opacity={0.26}
            color="#e5ece0"
          />
        </>
      )}
    </group>
  );
}
