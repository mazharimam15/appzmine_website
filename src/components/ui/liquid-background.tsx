
"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme-provider';
import { cn } from '@/lib/utils';
import { gsap } from 'gsap';

interface LiquidBackgroundProps {
  className?: string;
}

export function LiquidBackground({ className }: LiquidBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animationFrameId: number;

    // Check for window to ensure client-side execution
    if (typeof window !== 'undefined') {
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      mount.appendChild(renderer.domElement);
      
      const mousePosition = new THREE.Vector2(0.5, 0.5);
      const targetMousePosition = new THREE.Vector2(0.5, 0.5);

      const uniforms = {
        u_time: { value: 0 },
        u_resolution: { value: new THREE.Vector2(mount.clientWidth, mount.clientHeight) },
        u_mouse: { value: mousePosition },
        u_color1: { value: new THREE.Color('#333333') }, // Dark metallic grey
        u_color2: { value: new THREE.Color('#888888') }, // Lighter metallic highlight
        u_color_bg: { value: new THREE.Color('#111111') }, // Very dark background
      };

      const geometry = new THREE.PlaneGeometry(2, 2);
      const material = new THREE.ShaderMaterial({
        uniforms: uniforms,
        vertexShader: `
          void main() {
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec2 u_resolution;
          uniform float u_time;
          uniform vec2 u_mouse;
          uniform vec3 u_color1;
          uniform vec3 u_color2;
          uniform vec3 u_color_bg;

          float circle(in vec2 st, in float radius) {
              vec2 dist = st;
              return 1.0 - smoothstep(radius - (radius * 0.1), radius + (radius * 0.1), dot(dist, dist) * 3.14);
          }

          void main() {
              vec2 st = (gl_FragCoord.xy * 2.0 - u_resolution) / min(u_resolution.x, u_resolution.y);
              
              vec3 color = u_color_bg;
              
              float t = u_time * 0.2;

              vec2 pos1 = vec2(0.8 * sin(t * 0.9), 0.8 * cos(t * 1.1));
              vec2 pos2 = u_mouse * 2.0 - 1.0;
              
              float c1 = circle(st - pos1, 0.4);
              float c2 = circle(st - pos2, 0.2);
              
              float mixed_circles = c1 + c2;
              
              color = mix(color, u_color1, mixed_circles);
              color = mix(color, u_color2, c2 * 0.5);

              gl_FragColor = vec4(color, 1.0);
          }
        `
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const handleResize = () => {
        if (!mount) return;
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        uniforms.u_resolution.value.x = mount.clientWidth;
        uniforms.u_resolution.value.y = mount.clientHeight;
      };
      
      const handleMouseMove = (event: MouseEvent) => {
        gsap.to(targetMousePosition, {
          x: event.clientX / window.innerWidth,
          y: 1.0 - (event.clientY / window.innerHeight),
          duration: 0.5,
          ease: 'power2.out',
        });
      };

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        uniforms.u_time.value = clock.getElapsedTime();
        
        mousePosition.lerp(targetMousePosition, 0.05);
        
        renderer.render(scene, camera);
      };

      window.addEventListener('resize', handleResize);
      window.addEventListener('mousemove', handleMouseMove);
      handleResize();
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        if (mount && renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
        renderer.dispose();
        geometry.dispose();
        material.dispose();
      };
    }
  }, [theme]);

  return <div ref={mountRef} className={cn("absolute inset-0 -z-10", className)} />;
}
