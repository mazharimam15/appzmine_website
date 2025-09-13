
"use client";

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Torus } from '@react-three/drei';

const vertexShader = `
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vPosition;
  uniform float uTime;
  
  // Gradient colors
  uniform vec3 uColor1; // Green
  uniform vec3 uColor2; // Blue

  void main() {
    float angle = atan(vPosition.x, vPosition.y);
    float t = (angle + 3.14159) / (2.0 * 3.14159); // Normalize angle to 0-1
    
    vec3 mixedColor = mix(uColor1, uColor2, t);
    
    // Add a subtle glow based on the view angle
    vec3 viewDir = normalize(-vPosition);
    float glow = dot(vec3(0, 1, 0), viewDir);
    glow = smoothstep(0.0, 0.8, glow);

    gl_FragColor = vec4(mixedColor * glow, glow);
  }
`;

function Shape() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  const uniforms = {
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color('#2ECC71') }, // Bright Green
    uColor2: { value: new THREE.Color('#3498DB') }, // Bright Blue
  };

  useFrame((state) => {
    const { clock } = state;
    if (meshRef.current) {
      // You can add subtle animation here if needed
      // For example: meshRef.current.rotation.z = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <Torus ref={meshRef} args={[1.5, 0.08, 16, 100]} rotation={[Math.PI / 1.8, 0, 0]}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </Torus>
  );
}

export function CtaShape() {
  return (
    <Canvas camera={{ position: [0, 0, 2.5], fov: 75 }}>
      <ambientLight intensity={0.5} />
      <Shape />
    </Canvas>
  );
}
