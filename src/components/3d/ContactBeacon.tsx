"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function ContactBeacon({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.25,
        0.05
      );
    }

    if (reducedMotion) return;

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.25;
      ring1Ref.current.rotation.x = 1.2 + Math.sin(t * 0.4) * 0.15;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.35;
      ring2Ref.current.rotation.y = 0.6 + Math.cos(t * 0.35) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshPhysicalMaterial
          color="#0a0c0f"
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.26, 32, 32]} />
        <meshStandardMaterial
          color="#d7ff82"
          emissive="#b8ff3b"
          emissiveIntensity={2.6}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.45, 0.022, 16, 100]} />
        <meshStandardMaterial
          color="#b8ff3b"
          emissive="#b8ff3b"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.85, 0.014, 16, 100]} />
        <meshStandardMaterial color="#3c433b" metalness={0.85} roughness={0.28} />
      </mesh>
      {!reducedMotion && (
        <Sparkles
          count={40}
          scale={5.5}
          size={1.5}
          speed={0.25}
          opacity={0.45}
          color="#b8ff3b"
        />
      )}
    </group>
  );
}
