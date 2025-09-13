
"use client";

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import * as THREE from 'three';

const NoisyGradientBackground = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;
        const mount = mountRef.current;

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const renderer = new THREE.WebGLRenderer();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const vertexShader = `
            void main() {
                gl_Position = vec4(position, 1.0);
            }
        `;

        const fragmentShader = `
            uniform vec2 u_resolution;
            uniform float u_time;

            float random(vec2 st) {
                return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
            }

            void main() {
                vec2 st = gl_FragCoord.xy / u_resolution.xy;
                
                vec3 color1 = vec3(0.05, 0.05, 0.1);
                vec3 color2 = vec3(0.1, 0.05, 0.05);

                float mixValue = smoothstep(0.3, 0.7, st.y + sin(u_time * 0.2 + st.x * 2.0) * 0.1);
                vec3 color = mix(color1, color2, mixValue);
                
                float noise = (random(st * u_time) - 0.5) * 0.1;
                
                gl_FragColor = vec4(color + noise, 1.0);
            }
        `;
        
        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: {
                u_time: { value: 0.0 },
                u_resolution: { value: new THREE.Vector2(mount.clientWidth, mount.clientHeight) }
            }
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const handleResize = () => {
            renderer.setSize(mount.clientWidth, mount.clientHeight);
            material.uniforms.u_resolution.value.set(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', handleResize);

        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            material.uniforms.u_time.value = clock.getElapsedTime();
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            mount.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} className="absolute inset-0 -z-10" />;
}


export function WopeHero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-white overflow-hidden">
      <NoisyGradientBackground />
      <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-syne font-bold leading-tight tracking-tighter">
          We create digital products for forward-thinking companies
        </h1>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full border border-neutral-500 flex items-center justify-center"
        >
            <ArrowDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  );
}
