
"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import { generatePoints, PointData } from "./utils";

// Particle Ring Component and related logic
const ParticleRing = () => {
  const [points, setPoints] = useState<{ pointsInner: PointData[], pointsOuter: PointData[] }>({ pointsInner: [], pointsOuter: [] });

  useEffect(() => {
    // This function will run on the client after mount, so getComputedStyle is safe.
    const computedStyle = getComputedStyle(document.documentElement);
    const primaryColor = computedStyle.getPropertyValue('--primary').trim();
    const secondaryColor = computedStyle.getPropertyValue('--secondary').trim();
    
    // Simple HSL to Hex conversion
    const hslToHex = (hsl: string) => {
        if (!hsl) return '6366f1'; // Default fallback
        const match = hsl.match(/(\d+(\.\d+)?)/g);
        if (!match || match.length < 3) return '6366f1';
        
        const [h, s, l] = match.map(Number);

        const s_norm = s / 100;
        const l_norm = l / 100;
        let c = (1 - Math.abs(2 * l_norm - 1)) * s_norm;
        let x = c * (1 - Math.abs(((h / 60) % 2) - 1));
        let m = l_norm - c / 2;
        let r = 0, g = 0, b = 0;
        if (0 <= h && h < 60) { r = c; g = x; b = 0; }
        else if (60 <= h && h < 120) { r = x; g = c; b = 0; }
        else if (120 <= h && h < 180) { r = 0; g = c; b = x; }
        else if (180 <= h && h < 240) { r = 0; g = x; b = c; }
        else if (240 <= h && h < 300) { r = x; g = 0; b = c; }
        else if (300 <= h && h < 360) { r = c; g = 0; b = x; }
        r = Math.round((r + m) * 255);
        g = Math.round((g + m) * 255);
        b = Math.round((b + m) * 255);
        return [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
    };
    
    const primaryHex = hslToHex(primaryColor);
    const secondaryHex = hslToHex(secondaryColor);

    setPoints(generatePoints(primaryHex, secondaryHex));
  }, []);

  return (
    <div className="relative pointer-events-none">
      <Canvas
        camera={{
          position: [10, -7.5, -5],
        }}
        style={{ height: "100vh", position: 'fixed', top: 0, left: 0, zIndex: 0 }}
        className="bg-background"
      >
        <OrbitControls maxDistance={20} minDistance={10} />
        <directionalLight />
        <pointLight position={[-30, 0, -30]} power={10.0} />
        <PointCircle pointsInner={points.pointsInner} pointsOuter={points.pointsOuter} />
      </Canvas>
    </div>
  );
};

const PointCircle = ({ pointsInner, pointsOuter }: { pointsInner: PointData[], pointsOuter: PointData[] }) => {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current?.rotation) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={ref}>
      {pointsInner.map((point) => (
        <Point key={point.idx} position={point.position as [number, number, number]} color={point.color} />
      ))}
      {pointsOuter.map((point) => (
        <Point key={point.idx} position={point.position as [number, number, number]} color={point.color} />
      ))}
    </group>
  );
};

const Point = ({ position, color }: { position: [number, number, number], color: string }) => {
  return (
    <Sphere position={position} args={[0.1, 10, 10]}>
      <meshStandardMaterial
        emissive={color}
        emissiveIntensity={0.5}
        roughness={0.5}
        color={color}
      />
    </Sphere>
  );
};


// Main Demo Page Component
export default function DemoPage() {
  return (
    <div className="relative min-h-screen w-full">
      <ParticleRing />
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-foreground h-screen">
        <h1 className="font-medium text-2xl md:text-5xl">
            Drag & Zoom
        </h1>
      </div>
    </div>
  );
}
