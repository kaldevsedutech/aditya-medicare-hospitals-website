import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface WebGLDepthParallaxProps {
  imageUrl: string;
  className?: string;
  intensity?: number;
}

export const WebGLDepthParallax: React.FC<WebGLDepthParallaxProps> = ({
  imageUrl,
  className = '',
  intensity = 0.035,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene & Orthographic Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Generate Procedural Volumetric Depth Map Canvas
    const depthCanvas = document.createElement('canvas');
    depthCanvas.width = 512;
    depthCanvas.height = 512;
    const dCtx = depthCanvas.getContext('2d');
    if (dCtx) {
      // Dark background (far Z)
      dCtx.fillStyle = 'rgb(30, 30, 30)';
      dCtx.fillRect(0, 0, 512, 512);

      // Central hospital tower block (mid Z)
      const grad = dCtx.createRadialGradient(256, 256, 20, 256, 256, 220);
      grad.addColorStop(0, 'rgb(230, 230, 230)');
      grad.addColorStop(0.5, 'rgb(160, 160, 160)');
      grad.addColorStop(1, 'rgb(50, 50, 50)');
      dCtx.fillStyle = grad;
      dCtx.beginPath();
      dCtx.arc(256, 256, 220, 0, Math.PI * 2);
      dCtx.fill();

      // Foreground entrance canopy & pillars (close Z)
      dCtx.fillStyle = 'rgb(255, 255, 255)';
      dCtx.fillRect(140, 320, 232, 160);
    }

    const depthTexture = new THREE.CanvasTexture(depthCanvas);

    // 4. Load Main Hero Color Texture
    const textureLoader = new THREE.TextureLoader();
    const colorTexture = textureLoader.load(imageUrl);
    colorTexture.minFilter = THREE.LinearFilter;

    // 5. Custom GLSL DepthMap Volumetric Parallax Displacement Shader
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_texture: { value: colorTexture },
        u_depthMap: { value: depthTexture },
        u_mouse: { value: new THREE.Vector2(0.0, 0.0) },
        u_displacementScale: { value: intensity },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D u_texture;
        uniform sampler2D u_depthMap;
        uniform vec2 u_mouse;
        uniform float u_displacementScale;
        varying vec2 vUv;

        void main() {
          // Read depth grayscale value (1.0 = close foreground, 0.0 = far background)
          vec4 depthColor = texture2D(u_depthMap, vUv);
          float depth = depthColor.r;

          // Physically displace UV coords proportional to mouse offset and depth map
          vec2 displacement = u_mouse * depth * u_displacementScale;
          vec2 displacedUv = clamp(vUv + displacement, vec2(0.002), vec2(0.998));

          vec4 color = texture2D(u_texture, displacedUv);

          // Volumetric rim lighting effect based on depth displacement
          float volumetricGlow = smoothstep(0.3, 0.9, depth) * length(u_mouse);
          vec3 cyanVolumetric = vec3(0.02, 0.52, 0.85) * volumetricGlow * 0.35;

          gl_FragColor = vec4(color.rgb + cyanVolumetric, color.a * 0.85);
        }
      `,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 6. Smooth Mouse Movement Target Lerp
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2.0;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * -2.0;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Render Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth lerp mouse coordinates
      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      material.uniforms.u_mouse.value.set(currentMouseX, currentMouseY);
      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      depthTexture.dispose();
      colorTexture.dispose();
    };
  }, [imageUrl, intensity]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden pointer-events-none ${className}`}
      title="3D WebGL Volumetric DepthMap Parallax Shader"
    />
  );
};
