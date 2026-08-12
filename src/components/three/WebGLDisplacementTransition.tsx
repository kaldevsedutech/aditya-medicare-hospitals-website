import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

interface WebGLDisplacementTransitionProps {
  currentTab: string;
}

export const WebGLDisplacementTransition: React.FC<WebGLDisplacementTransitionProps> = ({ currentTab }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef<boolean>(true);
  const [activeTabName, setActiveTabName] = useState<string>(currentTab);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    setActiveTabName(currentTab);

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    
    // Clear previous canvas
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3. Procedural Noise Texture Generation for Liquid Distortion Matrix
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      for (let x = 0; x < 256; x++) {
        for (let y = 0; y < 256; y++) {
          const val = Math.floor(
            (Math.sin(x * 0.05) + Math.cos(y * 0.05) + Math.sin((x + y) * 0.03)) * 42 + 128
          );
          ctx.fillStyle = `rgb(${val}, ${val}, ${val})`;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    const distortionTexture = new THREE.CanvasTexture(canvas);

    // 4. Custom Liquid Morph GLSL Shader Material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_progress: { value: 0.0 },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        u_displacement: { value: distortionTexture },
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
        uniform vec2 u_resolution;
        uniform sampler2D u_displacement;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          
          // Sample displacement distortion map
          vec4 disp = texture2D(u_displacement, uv);
          float distortion = disp.r;

          // Liquid wave calculation
          float wave = sin(uv.y * 12.0 + u_progress * 8.0) * 0.08 * (1.0 - u_progress);
          vec2 distortedUv = uv + vec2(distortion * wave * u_progress, wave);

          // Deep Hospital Navy/Sky/Teal Gradient
          vec3 col1 = vec3(0.02, 0.06, 0.14); // #050f24
          vec3 col2 = vec3(0.01, 0.51, 0.78); // #0284c7
          vec3 col3 = vec3(0.05, 0.46, 0.43); // #0f766e

          vec3 color = mix(col1, col2, sin(distortedUv.x * 3.1415 + u_progress * 3.0) * 0.5 + 0.5);
          color = mix(color, col3, cos(distortedUv.y * 3.1415) * 0.3 + 0.3);

          // Morph opacity curve: starts 0 -> swells to 1 at progress 0.5 -> fades to 0
          float alpha = sin(u_progress * 3.14159265);

          gl_FragColor = vec4(color, alpha * 0.96);
        }
      `,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 5. GSAP Morph Animation Timeline
    const tl = gsap.timeline({
      onUpdate: () => {
        renderer.render(scene, camera);
      },
      onComplete: () => {
        renderer.dispose();
        geometry.dispose();
        material.dispose();
        distortionTexture.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      },
    });

    // Morph displacement expansion
    tl.to(material.uniforms.u_progress, {
      value: 1.0,
      duration: 0.75,
      ease: 'power2.inOut',
    });

    // Badge animation
    if (badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { opacity: 0, scale: 0.8, y: -10 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: 'back.out(1.7)',
          yoyo: true,
          repeat: 1,
          repeatDelay: 0.25,
          onComplete: () => {
            if (badgeRef.current) gsap.set(badgeRef.current, { opacity: 0 });
          }
        }
      );
    }

    return () => {
      tl.kill();
    };
  }, [currentTab]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[130] overflow-hidden">
      {/* WebGL Displacement Shader Canvas Container */}
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};
