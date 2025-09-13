
"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme-provider';
import { Atom } from 'lucide-react';

interface FieryCardProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  features?: string[];
}

export function FieryCard({ 
  icon = <Atom />, 
  title = "Smart Contract Audits", 
  description = "Ensure your smart contracts are secure and optimized with our comprehensive auditing services.", 
  features = ["Gas Optimization", "Security Vulnerability Checks", "Code Quality Analysis"] 
}: FieryCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const { theme } = useTheme();

  useEffect(() => {
    let animationFrameId: number;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let backgroundMesh: THREE.Mesh | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let uniforms: any = null;
    let cleanupFunc: (() => void) | null = null;

    const init = () => {
      if (!canvasRef.current || !containerRef.current) return;

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
      camera.position.z = 10;
      
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true
      });
      renderer.setSize(360, 580);

      const vertexShader = `
          varying vec2 vUv;
          void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
      `;

      const fragmentShader = `
          uniform float time;
          uniform vec3 fireColorBase;
          uniform float opacity;
          varying vec2 vUv;

          float random(vec2 st) {
              return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
          }
          float noise(vec2 st) {
              vec2 i = floor(st);
              vec2 f = fract(st);
              float a = random(i);
              float b = random(i + vec2(1.0, 0.0));
              float c = random(i + vec2(0.0, 1.0));
              float d = random(i + vec2(1.0, 1.0));
              vec2 u = f * f * (3.0 - 2.0 * f);
              return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
          }
          float turbulence(vec2 st, float baseFreq, int octaves) {
              float value = 0.0;
              float amplitude = 1.0;
              float frequency = baseFreq;
              for (int i = 0; i < octaves; i++) {
                  value += amplitude * abs(noise(st * frequency));
                  st = st * 1.4 + vec2(3.2, 1.7);
                  frequency *= 2.0;
                  amplitude *= 0.5;
              }
              return value;
          }
          void main() {
              float slowTime = time * 0.1;
              vec2 noiseCoord1 = vec2(vUv.x * 2.0 + slowTime, vUv.y * 4.0 - slowTime);
              float fireDetail1 = turbulence(noiseCoord1, 0.5, 3);
              vec2 noiseCoord2 = vec2(vUv.x * 1.5 - slowTime, vUv.y * 3.0 + slowTime);
              float fireDetail2 = turbulence(noiseCoord2, 0.8, 2);
              float fireDetail = (fireDetail1 * 0.6 + fireDetail2 * 0.4) * 0.7;
              fireDetail = pow(fireDetail, 1.5);
              
              vec3 color = fireColorBase * fireDetail;
              
              gl_FragColor = vec4(color, fireDetail * opacity);
          }
      `;
      
      const style = getComputedStyle(document.documentElement);
      const primaryColorHsl = style.getPropertyValue('--primary').trim();
      const fireColor = new THREE.Color(`hsl(${primaryColorHsl})`);
      
      const isDarkMode = theme === 'dark';

      uniforms = {
        time: { value: 0.0 },
        fireColorBase: { value: fireColor },
        opacity: { value: isDarkMode ? 0.2 : 0.3 }
      };

      material = new THREE.ShaderMaterial({
        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        uniforms: uniforms,
        transparent: true,
        blending: isDarkMode ? THREE.AdditiveBlending : THREE.SubtractiveBlending,
        depthWrite: false,
        depthTest: false,
      });
      
      const updateGeometry = () => {
        if (!containerRef.current || !renderer || !camera) return;
        
        const cardRect = containerRef.current.getBoundingClientRect();
        if (cardRect.width === 0 || cardRect.height === 0) return;

        renderer.setSize(cardRect.width, cardRect.height);

        camera.left = -cardRect.width / 2;
        camera.right = cardRect.width / 2;
        camera.top = cardRect.height / 2;
        camera.bottom = -cardRect.height / 2;
        camera.updateProjectionMatrix();

        if (backgroundMesh) {
          scene?.remove(backgroundMesh);
          backgroundMesh.geometry.dispose();
        }

        const backgroundGeometry = new THREE.PlaneGeometry(cardRect.width, cardRect.height);
        backgroundMesh = new THREE.Mesh(backgroundGeometry, material!);
        scene?.add(backgroundMesh);
      };

      setTimeout(updateGeometry, 100);

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if(uniforms) uniforms.time.value += 0.016;
        if(renderer && scene && camera) renderer.render(scene, camera);
      };

      animate();

      let resizeTimeout: NodeJS.Timeout;
      const onWindowResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateGeometry, 150);
      };
      window.addEventListener('resize', onWindowResize);
      
      cleanupFunc = () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', onWindowResize);
        renderer?.dispose();
        backgroundMesh?.geometry.dispose();
        material?.dispose();
      };
    };
    
    // Ensure this runs only on the client and after the theme is available
    if (typeof window !== 'undefined' && theme) {
      init();
    }

    return () => {
      if (cleanupFunc) {
        cleanupFunc();
      }
    }
  }, [theme]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    const rotateY = (x / width) * 10;
    const rotateX = -(y / height) * 10;
    setTiltStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
    });
  };

  const handleMouseLeave = () => {
      setTiltStyle({
          transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
      });
  };

  return (
    <>
      <style jsx>{`
        .card-container {
            position: relative;
            width: 100%;
            max-width: 24rem; /* 384px */
            transform-style: preserve-3d;
            perspective: 1000px;
        }
        #energy-canvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
            pointer-events: none;
            border-radius: 28px;
            overflow: hidden;
        }
        .rotating-disc-svg {
            width: 20px;
            height: 20px;
            margin-right: 12px;
            animation: spin 3s linear infinite;
        }
        .rotating-disc-svg circle {
            stroke: hsl(var(--primary));
            stroke-width: 2;
            stroke-dasharray: 10 5;
            fill: none;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
      `}</style>
      <div 
        ref={containerRef}
        className="card-container"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div 
          ref={cardRef}
          className="card-tilt relative z-10 overflow-hidden rounded-[28px] border border-primary/20 bg-card/60 p-6 text-card-foreground shadow-2xl shadow-black/50 backdrop-blur-md h-full flex flex-col"
          style={{ ...tiltStyle, transformStyle: "preserve-3d", transition: 'transform 0.4s ease-out' }}
        >
          <canvas ref={canvasRef} id="energy-canvas"></canvas>
          <div className="relative z-20 flex flex-col flex-grow">
            <div className="mb-4 flex justify-center" style={{ transform: "translateZ(30px)" }}>
                 <div className="text-primary h-12 w-12 rounded-lg glass-icon flex items-center justify-center text-2xl">
                    {icon}
                 </div>
            </div>
            <h2 className="mb-4 text-center text-xl md:text-2xl font-bold text-foreground" style={{ transform: "translateZ(20px)" }}>{title}</h2>
            
            <p className="mb-5 text-sm text-center leading-relaxed text-muted-foreground flex-grow" style={{ transform: "translateZ(20px)" }}>
              {description}
            </p>
            <ul className="mb-6 list-none p-0" style={{ transform: "translateZ(20px)" }}>
              {features.map((feature, i) => (
                <li key={i} className="mb-3 flex items-center text-sm text-muted-foreground">
                  <svg className="rotating-disc-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="8"/>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
