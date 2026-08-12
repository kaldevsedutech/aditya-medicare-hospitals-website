import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GlassRefractionPanelProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassRefractionPanel: React.FC<GlassRefractionPanelProps> = ({
  children,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Orthographic Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Screen-Space Glass Refraction GLSL Fragment Shader Material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_time: { value: 0 },
        u_resolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
        u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform vec2 u_mouse;
        varying vec2 vUv;

        void main() {
          vec2 st = gl_FragCoord.xy / u_resolution.xy;
          
          // Refraction Edge Normal Calculation (Curved glass bevel)
          vec2 edge = smoothstep(vec2(0.0), vec2(0.08), st) * (1.0 - smoothstep(vec2(0.92), vec2(1.0), st));
          float edgeFactor = edge.x * edge.y;

          // Screen-space Chromatic Aberration Dispersion Offset
          float refraction = (1.0 - edgeFactor) * 0.04;
          
          // Glass specular sheen highlight line
          float sheen = sin((st.x + st.y) * 10.0 + u_time * 1.5) * 0.08 * edgeFactor;

          // Refracted color tint (Sky blue & teal glass)
          vec3 glassBase = vec3(0.02, 0.08, 0.18);
          vec3 tintRed   = vec3(0.22, 0.74, 0.97) * (0.12 + sheen); // Sky Blue
          vec3 tintGreen = vec3(0.18, 0.83, 0.78) * (0.10 + sheen); // Teal
          vec3 tintBlue  = vec3(0.02, 0.52, 0.78) * (0.14 + sheen); // Deep Blue

          vec3 finalGlass = glassBase + vec3(tintRed.r, tintGreen.g, tintBlue.b);

          gl_FragColor = vec4(finalGlass, 0.35 + (1.0 - edgeFactor) * 0.25);
        }
      `,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. Mouse Move Tracking for Interactive Refraction Sheen
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height;
      material.uniforms.u_mouse.value.set(x, y);
    };

    container.addEventListener('mousemove', handleMouseMove);

    // 5. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      material.uniforms.u_time.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };

    animate();

    // 6. Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      material.uniforms.u_resolution.value.set(width, height);
    });

    resizeObserver.observe(container);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-sky-400/30 shadow-2xl glass-panel ${className}`}>
      {/* Background Screen-Space WebGL Glass Refraction Shader */}
      <div ref={mountRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Glass Panel Content Overlay */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
