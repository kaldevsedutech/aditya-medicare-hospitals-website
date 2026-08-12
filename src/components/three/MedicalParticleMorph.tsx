import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MedicalParticleMorphProps {
  className?: string;
  triggerSectionId?: string;
}

export const MedicalParticleMorph: React.FC<MedicalParticleMorphProps> = ({
  className = '',
  triggerSectionId,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isMorphed, setIsMorphed] = useState(false);
  const morphProgressRef = useRef({ progress: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Particle System Setup (450 Particles)
    const particleCount = 450;
    const particlesGeo = new THREE.BufferGeometry();

    const currentPositions = new Float32Array(particleCount * 3);
    const cloudPositions = new Float32Array(particleCount * 3);
    const caduceusPositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    // Generate Initial Cloud Positions (Random Neural Field)
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 8;

      cloudPositions[i * 3] = x;
      cloudPositions[i * 3 + 1] = y;
      cloudPositions[i * 3 + 2] = z;

      currentPositions[i * 3] = x;
      currentPositions[i * 3 + 1] = y;
      currentPositions[i * 3 + 2] = z;

      // Cyan / Medical Teal / Gold Palette
      const c = i % 3 === 0 ? new THREE.Color(0x38bdf8) : i % 3 === 1 ? new THREE.Color(0x2dd4bf) : new THREE.Color(0xf59e0b);
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    // Generate 3D Caduceus Medical Symbol Particle Target Coordinates
    let idx = 0;

    // A. Central Staff Rod (80 particles)
    const staffCount = 80;
    for (let i = 0; i < staffCount && idx < particleCount; i++, idx++) {
      const t = (i / staffCount) * 7.0 - 3.5; // y from -3.5 to +3.5
      caduceusPositions[idx * 3] = (Math.random() - 0.5) * 0.15;
      caduceusPositions[idx * 3 + 1] = t;
      caduceusPositions[idx * 3 + 2] = (Math.random() - 0.5) * 0.15;
    }

    // B. Double Helical Serpents (180 particles)
    const serpentCount = 180;
    for (let i = 0; i < serpentCount && idx < particleCount; i++, idx++) {
      const t = (i / serpentCount) * 6.0 - 3.0; // y from -3.0 to +3.0
      const phase = t * 2.2;
      const radius = 1.35 * Math.sin((t + 3.0) / 6.0 * Math.PI); // tapering radius

      // Helix 1 vs Helix 2
      const isHelix1 = i % 2 === 0;
      const sign = isHelix1 ? 1 : -1;

      caduceusPositions[idx * 3] = Math.sin(phase) * radius * sign + (Math.random() - 0.5) * 0.1;
      caduceusPositions[idx * 3 + 1] = t;
      caduceusPositions[idx * 3 + 2] = Math.cos(phase) * radius * sign + (Math.random() - 0.5) * 0.1;
    }

    // C. Top Wing Arcs (120 particles)
    const wingCount = 120;
    for (let i = 0; i < wingCount && idx < particleCount; i++, idx++) {
      const side = i % 2 === 0 ? 1 : -1;
      const u = (Math.floor(i / 2) / (wingCount / 2));
      const wx = side * (0.3 + u * 2.8);
      const wy = 2.8 + Math.sin(u * Math.PI) * 1.2 - u * 0.5;
      const wz = (Math.random() - 0.5) * 0.3;

      caduceusPositions[idx * 3] = wx;
      caduceusPositions[idx * 3 + 1] = wy;
      caduceusPositions[idx * 3 + 2] = wz;
    }

    // D. Top Sphere Orb & Cross Crest (Remaining particles)
    while (idx < particleCount) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.6;

      caduceusPositions[idx * 3] = r * Math.sin(phi) * Math.cos(theta);
      caduceusPositions[idx * 3 + 1] = 3.6 + r * Math.sin(phi) * Math.sin(theta);
      caduceusPositions[idx * 3 + 2] = r * Math.cos(phi);
      idx++;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Particle Shader Material
    const pMaterial = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
    });

    const pointCloud = new THREE.Points(particlesGeo, pMaterial);
    scene.add(pointCloud);

    // Dynamic Connections Lines Mesh
    const lineGeo = new THREE.BufferGeometry();
    const maxLines = 300;
    const linePos = new Float32Array(maxLines * 6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });

    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineSegments);

    // 4. GSAP Morph Animation Function
    const triggerMorph = (toCaduceus: boolean) => {
      setIsMorphed(toCaduceus);
      gsap.to(morphProgressRef.current, {
        progress: toCaduceus ? 1 : 0,
        duration: 2.2,
        ease: 'power3.inOut',
      });
    };

    // GSAP ScrollTrigger Integration
    let st: ScrollTrigger | null = null;
    if (triggerSectionId) {
      st = ScrollTrigger.create({
        trigger: `#${triggerSectionId}`,
        start: 'top 75%',
        end: 'bottom 25%',
        onEnter: () => triggerMorph(true),
        onLeaveBack: () => triggerMorph(false),
      });
    }

    // 5. Render Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const p = morphProgressRef.current.progress;

      const posAttr = particlesGeo.attributes.position.array as Float32Array;

      // Lerp particle positions between cloud and caduceus
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Subtle floating noise
        const floatX = Math.sin(time * 1.5 + i) * 0.08 * (1.0 - p * 0.8);
        const floatY = Math.cos(time * 1.2 + i * 0.5) * 0.08 * (1.0 - p * 0.8);

        const targetX = cloudPositions[i3] * (1 - p) + caduceusPositions[i3] * p + floatX;
        const targetY = cloudPositions[i3 + 1] * (1 - p) + caduceusPositions[i3 + 1] * p + floatY;
        const targetZ = cloudPositions[i3 + 2] * (1 - p) + caduceusPositions[i3 + 2] * p;

        posAttr[i3] += (targetX - posAttr[i3]) * 0.1;
        posAttr[i3 + 1] += (targetY - posAttr[i3 + 1]) * 0.1;
        posAttr[i3 + 2] += (targetZ - posAttr[i3 + 2]) * 0.1;
      }

      particlesGeo.attributes.position.needsUpdate = true;

      // Rotate Caduceus when morphed
      pointCloud.rotation.y = time * (0.2 + p * 0.4);

      // Update line connections between nearest particles
      let lineIdx = 0;
      const lineArray = lineGeo.attributes.position.array as Float32Array;
      const connectionDist = 1.8 + p * 0.4;

      for (let i = 0; i < particleCount && lineIdx < maxLines; i += 2) {
        for (let j = i + 1; j < particleCount && lineIdx < maxLines; j += 3) {
          const dx = posAttr[i * 3] - posAttr[j * 3];
          const dy = posAttr[i * 3 + 1] - posAttr[j * 3 + 1];
          const dz = posAttr[i * 3 + 2] - posAttr[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < connectionDist) {
            lineArray[lineIdx * 6] = posAttr[i * 3];
            lineArray[lineIdx * 6 + 1] = posAttr[i * 3 + 1];
            lineArray[lineIdx * 6 + 2] = posAttr[i * 3 + 2];

            lineArray[lineIdx * 6 + 3] = posAttr[j * 3];
            lineArray[lineIdx * 6 + 4] = posAttr[j * 3 + 1];
            lineArray[lineIdx * 6 + 5] = posAttr[j * 3 + 2];

            lineIdx++;
          }
        }
      }

      lineGeo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (st) st.kill();
      cancelAnimationFrame(animId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particlesGeo.dispose();
      pMaterial.dispose();
      lineGeo.dispose();
      lineMat.dispose();
    };
  }, [triggerSectionId]);

  return (
    <div className={`relative w-full h-[380px] sm:h-[450px] overflow-hidden rounded-3xl bg-[#040c1a]/90 border border-sky-500/30 shadow-2xl ${className}`}>
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 pointer-events-none" />

      {/* Morph Status Controls Overlay */}
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-3 bg-slate-950/80 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-sky-400/40 text-xs">
        <div className={`w-2.5 h-2.5 rounded-full ${isMorphed ? 'bg-amber-400 animate-ping' : 'bg-sky-400 animate-pulse'}`} />
        <span className="font-mono font-bold text-sky-300 uppercase tracking-wider">
          {isMorphed ? 'GSAP MORPH: CADUCEUS EMBLEM' : 'GSAP MORPH: NEURAL FIELD'}
        </span>
      </div>

      <div className="absolute bottom-4 right-4 z-10">
        <button
          onClick={() => {
            const container = mountRef.current;
            if (container) {
              // Toggle morph manually on button click
              setIsMorphed((prev) => {
                const next = !prev;
                gsap.to(morphProgressRef.current, {
                  progress: next ? 1 : 0,
                  duration: 2.0,
                  ease: 'power3.inOut',
                });
                return next;
              });
            }
          }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 hover:from-sky-300 hover:to-teal-300 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/30 cursor-pointer transition-all"
        >
          Toggle Medical Symbol Morph
        </button>
      </div>
    </div>
  );
};
