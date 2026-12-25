"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { HeroCore } from "./HeroCore";
import { ContactBeacon } from "./ContactBeacon";
import { MobileOrbFallback } from "./MobileOrbFallback";

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function useCanRenderWebGL() {
  const [state, setState] = useState({
    mounted: false,
    webgl: false,
    isMobile: false,
    reducedMotion: false,
  });

  useEffect(() => {
    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      webgl = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
    } catch {
      webgl = false;
    }

    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setState({
        mounted: true,
        webgl,
        isMobile: mqMobile.matches,
        reducedMotion: mqMotion.matches,
      });
    };

    update();
    mqMobile.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqMobile.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  return state;
}

interface SceneCanvasProps {
  variant: "hero" | "contact";
  scrollProgress?: number;
  className?: string;
}

export function SceneCanvas({
  variant,
  scrollProgress = 0,
  className = "",
}: SceneCanvasProps) {
  const { mounted, webgl, isMobile, reducedMotion } = useCanRenderWebGL();

  if (!mounted || !webgl || isMobile) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <MobileOrbFallback compact={variant === "contact"} />
      </div>
    );
  }

  return (
    <CanvasErrorBoundary
      fallback={
        <div className={`flex items-center justify-center ${className}`}>
          <MobileOrbFallback compact={variant === "contact"} />
        </div>
      }
    >
      <div className={className}>
        <Canvas
          camera={{ position: [0, 0, variant === "hero" ? 6.4 : 4.8], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={["#050506"]} />
          <fog attach="fog" args={["#050506", 7.5, 16]} />

          {/* Dark-luxury studio lighting */}
          <ambientLight intensity={0.28} />
          <directionalLight position={[5, 6, 5]} intensity={1.85} color="#f5f8f0" />
          <pointLight position={[-4, -2, 3]} intensity={1.6} color="#b8ff3b" distance={10} />
          <pointLight position={[3, 4, -4]} intensity={0.9} color="#7ea84c" distance={12} />
          <spotLight
            position={[0, 7, 2]}
            angle={0.45}
            penumbra={0.9}
            intensity={1.3}
            color="#d7ff82"
          />

          {variant === "hero" ? (
            <HeroCore
              scrollProgress={scrollProgress}
              reducedMotion={reducedMotion}
            />
          ) : (
            <ContactBeacon reducedMotion={reducedMotion} />
          )}
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
