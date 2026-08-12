import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroSceneLighting: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 10);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Dynamic Orbiting Point Light Source
    const pointLight = new THREE.PointLight(0x38bdf8, 5, 25);
    scene.add(pointLight);

    const secondaryPointLight = new THREE.PointLight(0x2dd4bf, 3.5, 20);
    scene.add(secondaryPointLight);

    const ambientLight = new THREE.AmbientLight(0x020617, 1);
    scene.add(ambientLight);

    // Light flare indicator sphere
    const flareGeo = new THREE.SphereGeometry(0.15, 16, 16);
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.8,
    });
    const flareMesh = new THREE.Mesh(flareGeo, flareMat);
    scene.add(flareMesh);

    // 4. Subtle 3D Mesh Gradient Plane
    const planeGeo = new THREE.PlaneGeometry(24, 14, 32, 32);
    
    // Deform plane vertices slightly to create a wavy surface for dynamic gradient light reflection
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i);
      const v = pos.getY(i);
      const z = Math.sin(u * 0.5) * Math.cos(v * 0.5) * 0.4;
      pos.setZ(i, z);
    }
    planeGeo.computeVertexNormals();

    const planeMat = new THREE.MeshPhongMaterial({
      color: 0x07152e,
      emissive: 0x0284c7,
      emissiveIntensity: 0.15,
      specular: 0x38bdf8,
      shininess: 60,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const gradientMesh = new THREE.Mesh(planeGeo, planeMat);
    gradientMesh.position.z = -2;
    scene.add(gradientMesh);

    // 5. Volumetric Light Beam Mesh
    const beamGeo = new THREE.ConeGeometry(3.5, 12, 32, 1, true);
    beamGeo.translate(0, -6, 0); // Origin at tip of cone

    const beamMat = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0x38bdf8) },
        time: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float time;
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - vUv.y, 1.8);
          float alpha = intensity * 0.35 * (0.8 + 0.2 * sin(time * 2.0 + vUv.y * 10.0));
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const lightBeam = new THREE.Mesh(beamGeo, beamMat);
    lightBeam.position.set(-3, 6, 1);
    lightBeam.rotation.z = -Math.PI / 5;
    scene.add(lightBeam);

    // 6. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Orbiting Point Light Path
      const lightX = Math.sin(t * 0.7) * 6;
      const lightY = Math.cos(t * 0.5) * 3;
      const lightZ = 3 + Math.sin(t * 1.2) * 1.5;

      pointLight.position.set(lightX, lightY, lightZ);
      flareMesh.position.set(lightX, lightY, lightZ);

      secondaryPointLight.position.set(-lightX * 0.8, -lightY * 0.8, lightZ);

      // Light beam gentle sweeping motion
      lightBeam.rotation.z = -Math.PI / 5 + Math.sin(t * 0.4) * 0.12;
      lightBeam.position.x = -3 + Math.sin(t * 0.3) * 1.5;

      // Update shader time uniform
      beamMat.uniforms.time.value = t;

      // Subtle mesh surface animation
      gradientMesh.rotation.z = Math.sin(t * 0.1) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // 7. Responsive Resize Handling
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      planeGeo.dispose();
      beamGeo.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-80 overflow-hidden"
      title="3D Hero Scene Volumetric Lighting & Mesh Gradient"
    />
  );
};
