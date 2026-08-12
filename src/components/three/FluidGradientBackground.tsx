import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const FluidGradientBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Orthographic Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Subdued Clean Ambient Shader Material (Significantly reduced liquid distortion)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_time: { value: 0 },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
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
        varying vec2 vUv;

        void main() {
          vec2 st = gl_FragCoord.xy / u_resolution.xy;

          // Extremely subtle time pulse (no heavy liquid warp)
          float t = u_time * 0.03;
          float radialGlow = length(st - vec2(0.5, 0.4));

          // Subdued Dark Hospital Palette
          vec3 colorBase = vec3(0.015, 0.045, 0.095); // Deep Dark Slate #040c18
          vec3 colorCyan = vec3(0.008, 0.28, 0.45);   // Soft Deep Cyan
          vec3 colorTeal = vec3(0.02, 0.22, 0.25);    // Soft Dark Teal

          vec3 finalColor = colorBase;
          finalColor = mix(finalColor, colorCyan, (1.0 - smoothstep(0.0, 0.85, radialGlow)) * 0.15);
          finalColor = mix(finalColor, colorTeal, sin(t + st.x * 2.0) * 0.05 + 0.05);

          gl_FragColor = vec4(finalColor, 0.4);
        }
      `,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      material.uniforms.u_time.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };

    animate();

    // 5. Responsive Resize
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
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
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      title="Subdued Clean Ambient Background Shader"
    />
  );
};
