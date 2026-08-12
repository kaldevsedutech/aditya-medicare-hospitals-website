import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const CinematicHeroScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 4, 18);

    // 2. WebGL Renderer with Alpha & Antialiasing
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Hospital Architectural Building Group
    const hospitalGroup = new THREE.Group();
    scene.add(hospitalGroup);

    // Custom X-Ray Fresnel Edge-Glow GLSL Shader Material for Main 3D Hospital Architecture
    const xrayFresnelMaterial = new THREE.ShaderMaterial({
      uniforms: {
        u_time: { value: 0 },
        u_rotation: { value: -Math.PI / 6 },
        colorCore: { value: new THREE.Color(0x0284c7) }, // Deep Electric Cyan
        colorGlow: { value: new THREE.Color(0x38bdf8) }, // Bright Sky Blue Rim
        colorTeal: { value: new THREE.Color(0x2dd4bf) }, // Medical Teal X-Ray Rim
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPositionW;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vPositionW = worldPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float u_time;
        uniform float u_rotation;
        uniform vec3 colorCore;
        uniform vec3 colorGlow;
        uniform vec3 colorTeal;
        varying vec3 vNormal;
        varying vec3 vPositionW;
        varying vec3 vViewPosition;

        void main() {
          vec3 viewDir = normalize(vViewPosition);
          vec3 normal = normalize(vNormal);

          // X-ray Rim Edge Detection (Fresnel Equation)
          float fresnel = pow(1.0 - abs(dot(viewDir, normal)), 2.2);

          // Camera rotation intensity boost (X-ray glow intensifies as building rotates)
          float rotationBoost = 1.0 + 0.8 * abs(sin(u_rotation * 1.8));

          // Scanline pulse moving vertically
          float scanline = sin(vPositionW.y * 3.0 + u_time * 2.0) * 0.12 + 0.88;

          vec3 finalColor = mix(colorCore, colorGlow, fresnel);
          finalColor = mix(finalColor, colorTeal, fresnel * fresnel);

          float alpha = (0.25 + fresnel * 0.75) * rotationBoost * scanline;

          gl_FragColor = vec4(finalColor * rotationBoost, clamp(alpha, 0.2, 0.95));
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const buildingBaseMat = new THREE.MeshPhongMaterial({
      color: 0x03122b,
      emissive: 0x0284c7,
      emissiveIntensity: 0.2,
      shininess: 80,
      transparent: true,
      opacity: 0.85,
    });

    const windowGridMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    // Building Main Tower Block
    const towerGeo = new THREE.BoxGeometry(4.5, 9.0, 4.5);
    const mainTower = new THREE.Mesh(towerGeo, xrayFresnelMaterial);
    mainTower.position.set(0, 3.5, 0);
    hospitalGroup.add(mainTower);

    // Tower Window Mesh Overlay
    const windowMesh = new THREE.Mesh(towerGeo, windowGridMat);
    windowMesh.position.copy(mainTower.position);
    windowMesh.scale.set(1.01, 1.01, 1.01);
    hospitalGroup.add(windowMesh);

    // Emergency Wing Annex
    const annexGeo = new THREE.BoxGeometry(6.5, 4.0, 3.5);
    const annexWing = new THREE.Mesh(annexGeo, xrayFresnelMaterial);
    annexWing.position.set(-3.2, 1.0, 1.0);
    hospitalGroup.add(annexWing);

    // Diagnostic Cath Lab Wing
    const cathLabGeo = new THREE.BoxGeometry(4.0, 3.2, 5.0);
    const cathLabWing = new THREE.Mesh(cathLabGeo, buildingBaseMat);
    cathLabWing.position.set(3.5, 0.6, -0.5);
    hospitalGroup.add(cathLabWing);

    // Rooftop Helipad Pad & Cross Emblem
    const helipadGeo = new THREE.CylinderGeometry(1.6, 1.6, 0.2, 32);
    const helipadMat = new THREE.MeshPhongMaterial({ color: 0x0f172a, emissive: 0x38bdf8, emissiveIntensity: 0.5 });
    const helipad = new THREE.Mesh(helipadGeo, helipadMat);
    helipad.position.set(0, 8.1, 0);
    hospitalGroup.add(helipad);

    // Helipad Red Cross Marker
    const crossBar1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.3), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    crossBar1.position.set(0, 8.22, 0);
    const crossBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 1.2), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    crossBar2.position.set(0, 8.22, 0);
    hospitalGroup.add(crossBar1);
    hospitalGroup.add(crossBar2);

    // Architectural Canopy Entrance
    const canopyGeo = new THREE.BoxGeometry(5.0, 0.3, 3.0);
    const canopy = new THREE.Mesh(canopyGeo, xrayFresnelMaterial);
    canopy.position.set(0, -0.6, 2.8);
    hospitalGroup.add(canopy);

    // 4. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0a192f, 1.5);
    scene.add(ambientLight);

    const blueSpotlight = new THREE.SpotLight(0x38bdf8, 8, 30, Math.PI / 4, 0.5);
    blueSpotlight.position.set(10, 15, 10);
    scene.add(blueSpotlight);

    const tealPointLight = new THREE.PointLight(0x2dd4bf, 5, 20);
    tealPointLight.position.set(-10, -5, 5);
    scene.add(tealPointLight);

    // Initial Angle
    hospitalGroup.rotation.y = -Math.PI / 6;

    // 5. Scroll-driven camera orbit handling: Exterior Panoramic -> Interior Clinical Focus
    let targetRotationY = -Math.PI / 6;
    let targetCameraY = 4;
    let targetCameraZ = 18;

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      // Orbit around the 3D hospital structure
      targetRotationY = -Math.PI / 6 + scrollY * 0.0022;
      // Pan down toward ground entrance / OT suite
      targetCameraY = 4 - Math.min(scrollY * 0.003, 3.2);
      // Zoom camera in from exterior 18 to interior clinical focus 7.5
      targetCameraZ = Math.max(18 - scrollY * 0.012, 7.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // 6. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Update X-ray shader uniforms dynamically
      xrayFresnelMaterial.uniforms.u_time.value = elapsedTime;
      xrayFresnelMaterial.uniforms.u_rotation.value = hospitalGroup.rotation.y;

      // Smooth camera orbit lerp
      hospitalGroup.rotation.y += (targetRotationY + Math.sin(elapsedTime * 0.3) * 0.04 - hospitalGroup.rotation.y) * 0.06;
      camera.position.y += (targetCameraY - camera.position.y) * 0.06;
      camera.position.z += (targetCameraZ - camera.position.z) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    // 7. Responsive Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      towerGeo.dispose();
      xrayFresnelMaterial.dispose();
      buildingBaseMat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-40 overflow-hidden mix-blend-screen"
      title="Cinematic 3D Hospital Architecture with Fresnel Edge-Glow"
    />
  );
};
