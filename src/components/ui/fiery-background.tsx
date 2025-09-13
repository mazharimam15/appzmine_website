
"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme-provider';

export function FieryBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (typeof window === 'undefined' || !mountRef.current || !theme) return;

    let animationFrameId: number;
    const mount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 1;
    
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const vertexShader = `
      varying vec2 vUv;
      void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float time;
      uniform vec3 laserColor;
      uniform float opacity;
      varying vec2 vUv;

      void main() {
          vec2 st = vUv;
          st.x *= 2.0; // Make grid cells rectangular

          // Create a grid
          vec2 grid = fract(st * 15.0);
          
          // Calculate distance to the nearest grid line
          float d = min(grid.x, grid.y);
          d = min(d, 1.0 - grid.x);
          d = min(d, 1.0 - grid.y);
          
          // Animate the grid lines with a sine wave for a pulsing effect
          float pulse = sin(st.y * 20.0 + time * 4.0) * 0.5 + 0.5;
          
          // Create glowing lines
          float glow = pow(0.015 / (d + 0.005), 1.8);
          glow *= pulse;

          // Add some faint noise for texture
          float noise = fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453);
          glow += noise * 0.05;

          vec3 color = laserColor * glow;
          
          gl_FragColor = vec4(color, glow * opacity);
      }
    `;
    
    const style = getComputedStyle(document.documentElement);
    const primaryColorHsl = style.getPropertyValue('--primary').trim();
    const fireColor = new THREE.Color(`hsl(${primaryColorHsl})`);
    
    const isDarkMode = theme === 'dark';

    const uniforms = {
      time: { value: 0.0 },
      laserColor: { value: fireColor },
      opacity: { value: isDarkMode ? 0.6 : 0.8 }
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      uniforms: uniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    
    const backgroundGeometry = new THREE.PlaneGeometry(2, 2);
    const backgroundMesh = new THREE.Mesh(backgroundGeometry, material);
    scene.add(backgroundMesh);
    
    const clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      uniforms.time.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
        if (!mount) return;
        renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (mount && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      backgroundMesh.geometry.dispose();
      material.dispose();
    };
  }, [theme]);

  return <div ref={mountRef} className="absolute inset-0 -z-10" />;
}
