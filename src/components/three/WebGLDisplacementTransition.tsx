import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

interface WebGLDisplacementTransitionProps {
  currentTab: string;
}

export const WebGLDisplacementTransition: React.FC<WebGLDisplacementTransitionProps> = ({ currentTab }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef<boolean>(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3. Clean Ultra-Subtle Fade Material (No heavy liquid distortion)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_progress: { value: 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float u_progress;
        varying vec2 vUv;

        void main() {
          vec3 col = vec3(0.02, 0.06, 0.14); // #050f24
          float alpha = sin(u_progress * 3.14159265) * 0.35; // Gentle 35% opacity peak
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. Fast Smooth Fade Transition (0.28s)
    const tl = gsap.timeline({
      onUpdate: () => {
        renderer.render(scene, camera);
      },
      onComplete: () => {
        renderer.dispose();
        geometry.dispose();
        material.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      },
    });

    tl.to(material.uniforms.u_progress, {
      value: 1.0,
      duration: 0.28,
      ease: 'power1.inOut',
    });

    return () => {
      tl.kill();
    };
  }, [currentTab]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[130] overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};
