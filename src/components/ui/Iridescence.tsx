
"use client";

import { Renderer, Program, Mesh, Color, Triangle } from "ogl";
import { useEffect, useRef } from "react";
import type { OGLRenderingContext, Vec2, IProgramOptions, MeshOptions } from "ogl";

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
`;

const fragmentShader = `
precision highp float;

uniform float uTime;
uniform vec3 uColor;
uniform vec3 uResolution;
uniform vec2 uMouse;
uniform float uAmplitude;
uniform float uSpeed;
uniform float uIntensity;

varying vec2 vUv;

vec3 palette(float t) {
  // #010103, #141929, #4d5367, #c1c8d3
  vec3 c0 = vec3(0.0039, 0.0039, 0.0118);
  vec3 c1 = vec3(0.0784, 0.0980, 0.1608);
  vec3 c2 = vec3(0.3020, 0.3255, 0.4039);
  vec3 c3 = vec3(0.7569, 0.7843, 0.8275);
  if (t < 0.33) {
    float k = smoothstep(0.0, 0.33, t);
    return mix(c0, c1, k);
  } else if (t < 0.66) {
    float k = smoothstep(0.33, 0.66, t);
    return mix(c1, c2, k);
  } else {
    float k = smoothstep(0.66, 1.0, t);
    return mix(c2, c3, k);
  }
}

void main() {
  float mr = min(uResolution.x, uResolution.y);
  vec2 uv = (vUv.xy * 2.0 - 1.0) * uResolution.xy / mr;

  uv += (uMouse - vec2(0.5)) * uAmplitude;

  float d = -uTime * 0.5 * uSpeed;
  float a = 0.0;
  for (float i = 0.0; i < 8.0; ++i) {
    a += cos(i - d - a * uv.x);
    d += sin(uv.y * i + a);
  }
  d += uTime * 0.5 * uSpeed;
  vec3 col = vec3(cos(uv * vec2(d, a)) * 0.6 + 0.4, cos(a + d) * 0.5 + 0.5);
  float l = clamp(dot(col, vec3(0.299, 0.587, 0.114)), 0.0, 1.0);
  vec3 pal = palette(l);
  vec3 finalCol = mix(pal, pal * uColor, 0.15) * uIntensity;
  gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
}
`;

interface IridescenceProps {
  color?: [number, number, number];
  speed?: number;
  amplitude?: number;
  mouseReact?: boolean;
  intensity?: number; // 0..1 brightness
  [key: string]: any;
}

export default function Iridescence({
  color = [1, 1, 1],
  speed = 1.0,
  amplitude = 0.1,
  mouseReact = true,
  intensity = 0.6,
  ...rest
}: IridescenceProps) {
  const ctnDom = useRef<HTMLDivElement>(null);
  const mousePos = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const ctn = ctnDom.current;
    if (!ctn) return;
    
    // Clear any previous canvas
    while (ctn.firstChild) {
      ctn.removeChild(ctn.firstChild);
    }
    
    let animateId: number;
    let renderer: Renderer | null = null;

    function init() {
      if (!ctn) return;
      renderer = new Renderer({ alpha: true, antialias: true, dpr: 2 });
      const gl = renderer.gl as OGLRenderingContext;
      gl.clearColor(0, 0, 0, 0);

      let program: Program;

      function resize() {
        if (!ctn || !renderer) return;
        const scale = 1;
        renderer.setSize(ctn.offsetWidth * scale, ctn.offsetHeight * scale);
        if (program) {
          program.uniforms.uResolution.value = new Color(
            gl.canvas.width,
            gl.canvas.height,
            gl.canvas.width / gl.canvas.height
          );
        }
      }
      window.addEventListener("resize", resize, false);

      const geometry = new Triangle(gl);
      program = new Program(gl, {
        vertex: vertexShader,
        fragment: fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new Color(...color) },
          uResolution: {
            value: new Color(
              gl.canvas.width,
              gl.canvas.height,
              gl.canvas.width / gl.canvas.height
            ),
          },
          uMouse: { value: new Float32Array([mousePos.current.x, mousePos.current.y]) as unknown as Vec2 },
          uAmplitude: { value: amplitude },
          uSpeed: { value: speed },
          uIntensity: { value: intensity },
        },
      } as IProgramOptions);

      const mesh = new Mesh(gl, { geometry, program } as MeshOptions);
      
      function update(t: number) {
        animateId = requestAnimationFrame(update);
        program.uniforms.uTime.value = t * 0.001;
        if(renderer) renderer.render({ scene: mesh });
      }
      animateId = requestAnimationFrame(update);
      ctn.appendChild(gl.canvas);
      
      resize();

      function handleMouseMove(e: MouseEvent) {
          if (!ctn) return;
        const rect = ctn.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = 1.0 - (e.clientY - rect.top) / rect.height;
        mousePos.current = { x, y };
        (program.uniforms.uMouse.value as Vec2)[0] = x;
        (program.uniforms.uMouse.value as Vec2)[1] = y;
      }

      if (mouseReact) {
        window.addEventListener("mousemove", handleMouseMove);
      }
      return () => {
        window.removeEventListener("resize", resize);
        if (mouseReact) {
          window.removeEventListener("mousemove", handleMouseMove);
        }
      }
    }
    
    const cleanupListeners = init();

    return () => {
      cancelAnimationFrame(animateId);
      if (cleanupListeners) {
        cleanupListeners();
      }
      try {
        if(renderer && renderer.gl) {
          const loseContext = renderer.gl.getExtension("WEBGL_lose_context");
          if (loseContext) {
            loseContext.loseContext();
          }
        }
        if (renderer && renderer.gl && renderer.gl.canvas && renderer.gl.canvas.parentElement) {
            renderer.gl.canvas.parentElement.removeChild(renderer.gl.canvas);
        }
      } catch (e) {
        console.error("Could not cleanup WebGL context", e);
      }
    };
  }, [color, speed, amplitude, mouseReact, intensity]);

  return (
    <div
      ref={ctnDom}
      className="w-full h-full absolute inset-0 z-0 pointer-events-none"
      {...rest}
    />
  );
}

