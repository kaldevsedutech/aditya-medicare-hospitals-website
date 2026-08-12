import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import {
  Sparkles,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Layers,
  Crosshair,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Heart,
  Brain,
  Dna,
} from 'lucide-react';

export interface MedicalModelData {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  modelType: 'heart' | 'brain' | 'dna' | 'mri' | 'ct' | 'robotics';
  hotspots: { name: string; pos: [number, number, number]; desc: string }[];
  keySpecs: string[];
}

const GALLERY_MODELS: MedicalModelData[] = [
  {
    id: '3d-heart-model',
    name: '3D Cardiac Heart & Vascular Chamber',
    category: 'Cardiac Sciences',
    tagline: 'Rhythmic 72 BPM Anatomical Chamber & Stent Mapping',
    description: 'High-definition 3D cardiac heart model with real-time pulsing chambers, aortic arches, and coronary arteries utilized for sub-second interventional stent planning and catheterization.',
    modelType: 'heart',
    hotspots: [
      { name: 'Coronary Arteries', pos: [0.3, 0.4, 0.4], desc: 'Primary site for emergency catheterization & drug-eluting stents' },
      { name: 'Left Ventricle', pos: [-0.3, -0.2, 0.3], desc: 'Main pumping chamber monitored for ejection fraction' },
      { name: 'Aortic Arch', pos: [0, 1.2, 0], desc: 'High-pressure oxygenated systemic outflow axis' },
    ],
    keySpecs: [
      'Anatomical 72 BPM bio-simulated cardiac contraction',
      '4K Coronary micro-vascular mapping',
      'Angioplasty stent placement vector guidance',
    ],
  },
  {
    id: '3d-brain-model',
    name: '3D Neural Brain & Cerebral Cortical Model',
    category: 'Neurosciences',
    tagline: 'Real-Time Cortical Pathway & Fiber Tractography',
    description: '3D neural brain model showcasing cortical hemispheres, cerebellum, and brainstem with glowing neural impulses used in acute stroke thrombolysis and 3D neuro-navigation.',
    modelType: 'brain',
    hotspots: [
      { name: 'Cerebral Cortex', pos: [0, 0.8, 0.3], desc: 'Cognitive processing & sensory-motor response center' },
      { name: 'Cerebellum', pos: [0, -0.6, -0.5], desc: 'Fine motor coordination & balance hub' },
      { name: 'Brainstem Axis', pos: [0, -1.1, 0], desc: 'Autonomic life support & cardiac control center' },
    ],
    keySpecs: [
      'Diffusion Tensor Imaging (DTI) neural tractography',
      'Real-time acute stroke clot localization',
      'Sub-millimeter tumor margin boundary scanning',
    ],
  },
  {
    id: '3d-dna-model',
    name: '3D Genetic DNA Double Helix Strand',
    category: 'Genomics & Precision Oncology',
    tagline: 'Interactive 360° Double Helix Base Pair Simulator',
    description: '3D genomic double helix model symbolizing molecular diagnostics, targeted cancer immunotherapies, and patient-specific genetic profiling.',
    modelType: 'dna',
    hotspots: [
      { name: 'Adenine-Thymine Pair', pos: [0, 0.5, 0.4], desc: 'Hydrogen bonded nucleotide base pair' },
      { name: 'Sugar-Phosphate Backbone', pos: [0.5, -0.3, 0.2], desc: 'Helical structural framework for targeted gene delivery' },
      { name: 'Major Groove Site', pos: [-0.4, 1.1, -0.2], desc: 'Targeting binding site for precision oncology drugs' },
    ],
    keySpecs: [
      'Dynamic helical twist & base pair glow simulation',
      'Targeted oncology mutation marker tracking',
      'Next-generation genomic sequencing sync',
    ],
  },
  {
    id: '3d-mri-scanner',
    name: '3.0T Siemens MRI High-Field Suite',
    category: 'Diagnostic Radiology',
    tagline: 'Ultra-HD 3.0 Tesla Silent Magnet Diagnostics',
    description: '3.0T MRI wide-bore imaging suite providing twice the magnetic field strength for sub-millimeter stroke, spine, and joint diagnostic precision.',
    modelType: 'mri',
    hotspots: [
      { name: '3.0T Magnet Core', pos: [0, 1.1, 0], desc: 'Superconducting liquid helium cooled magnet' },
      { name: 'Quiet 70cm Bore', pos: [0, 0, 0], desc: 'Claustrophobia-free ultra-wide patient tunnel' },
      { name: 'Motorized Couch', pos: [0, -0.7, 0.8], desc: 'Precision micro-positioning bed' },
    ],
    keySpecs: [
      '3.0 Tesla ultra-high magnetic field strength',
      'Quiet-Suite 70% noise reduction',
      'Zero ionizing radiation',
    ],
  },
];

export const MedicalTechnologyGallery: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedModelId, setSelectedModelId] = useState<string>('3d-heart-model');
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(6.5);
  const [activeHotspotIndex, setActiveHotspotIndex] = useState<number | null>(0);

  const selectedModel = GALLERY_MODELS.find((m) => m.id === selectedModelId) || GALLERY_MODELS[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.5, zoomLevel);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Grid Floor
    const grid = new THREE.GridHelper(10, 20, 0x38bdf8, 0x1e293b);
    grid.position.y = -1.6;
    scene.add(grid);

    // Laser Beam Line
    const laserGeo = new THREE.PlaneGeometry(6, 0.03);
    const laserMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
    const laserMesh = new THREE.Mesh(laserGeo, laserMat);
    laserMesh.rotation.x = Math.PI / 2;
    scene.add(laserMesh);

    // Build 3D Mesh based on modelType
    const modelGroup = new THREE.Group();
    mainGroup.add(modelGroup);

    const skyMat = new THREE.MeshPhongMaterial({ color: 0x38bdf8, emissive: 0x0284c7, shininess: 90 });
    const roseMat = new THREE.MeshPhongMaterial({ color: 0xf43f5e, emissive: 0xe11d48, shininess: 100 });
    const emeraldMat = new THREE.MeshPhongMaterial({ color: 0x34d399, emissive: 0x059669, shininess: 80 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.8 });

    if (selectedModel.modelType === 'heart') {
      const heartGeo = new THREE.DodecahedronGeometry(1.2, 2);
      const heartMesh = new THREE.Mesh(heartGeo, roseMat);
      modelGroup.add(heartMesh);

      const aortaGeo = new THREE.TorusGeometry(0.5, 0.12, 16, 32);
      const aorta = new THREE.Mesh(aortaGeo, skyMat);
      aorta.position.set(0, 0.8, 0);
      aorta.rotation.x = Math.PI / 3;
      modelGroup.add(aorta);
    } else if (selectedModel.modelType === 'brain') {
      const brainGeo = new THREE.IcosahedronGeometry(1.0, 3);
      const brainMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 });
      
      const leftBrain = new THREE.Mesh(brainGeo, brainMat);
      leftBrain.position.set(-0.35, 0.2, 0);
      leftBrain.scale.set(0.9, 1.1, 1.2);
      modelGroup.add(leftBrain);

      const rightBrain = new THREE.Mesh(brainGeo, brainMat);
      rightBrain.position.set(0.35, 0.2, 0);
      rightBrain.scale.set(0.9, 1.1, 1.2);
      modelGroup.add(rightBrain);

      const stemGeo = new THREE.CylinderGeometry(0.2, 0.15, 1.2, 16);
      const stem = new THREE.Mesh(stemGeo, darkMat);
      stem.position.set(0, -0.8, -0.3);
      modelGroup.add(stem);
    } else if (selectedModel.modelType === 'dna') {
      const count = 14;
      for (let i = 0; i < count; i++) {
        const y = (i - count / 2) * 0.25;
        const angle = i * 0.45;
        const x1 = Math.sin(angle) * 0.85;
        const z1 = Math.cos(angle) * 0.85;

        const barGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.7, 8);
        const bar = new THREE.Mesh(barGeo, i % 2 === 0 ? skyMat : emeraldMat);
        bar.position.set(0, y, 0);
        bar.rotation.z = Math.PI / 2;
        bar.rotation.y = -angle;
        modelGroup.add(bar);

        const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
        const n1 = new THREE.Mesh(nodeGeo, skyMat);
        n1.position.set(x1, y, z1);
        modelGroup.add(n1);

        const n2 = new THREE.Mesh(nodeGeo, emeraldMat);
        n2.position.set(-x1, y, -z1);
        modelGroup.add(n2);
      }
    } else {
      // MRI
      const tunnelGeo = new THREE.CylinderGeometry(1.6, 1.6, 2.6, 32, 1, true);
      const tunnel = new THREE.Mesh(tunnelGeo, darkMat);
      tunnel.rotation.z = Math.PI / 2;
      modelGroup.add(tunnel);

      const ringGeo = new THREE.TorusGeometry(1.2, 0.06, 16, 32);
      const ring = new THREE.Mesh(ringGeo, skyMat);
      ring.position.x = 1.3;
      modelGroup.add(ring);
    }

    // Add Hotspot Nodes
    selectedModel.hotspots.forEach((hs, idx) => {
      const hsGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const hsMat = new THREE.MeshPhongMaterial({
        color: idx === activeHotspotIndex ? 0x10b981 : 0x38bdf8,
        emissive: idx === activeHotspotIndex ? 0x059669 : 0x0284c7,
        shininess: 100,
      });
      const hsMesh = new THREE.Mesh(hsGeo, hsMat);
      hsMesh.position.set(...hs.pos);
      modelGroup.add(hsMesh);
    });

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambient);

    const light1 = new THREE.PointLight(0x38bdf8, 3, 20);
    light1.position.set(5, 8, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x34d399, 2, 20);
    light2.position.set(-5, -5, -5);
    scene.add(light2);

    // Mouse Drag Orbit
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevMouse = { x, y };
    };

    const onMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const dx = x - prevMouse.x;
      const dy = y - prevMouse.y;

      mainGroup.rotation.y += dx * 0.008;
      mainGroup.rotation.x += dy * 0.008;

      prevMouse = { x, y };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('touchstart', onMouseDown, { passive: true });
    container.addEventListener('touchmove', onMouseMove, { passive: true });
    container.addEventListener('touchend', onMouseUp);

    let reqId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      if (isAutoRotate && !isDragging) {
        mainGroup.rotation.y += 0.007;
      }

      if (selectedModel.modelType === 'heart') {
        const pulse = 1 + Math.sin(time * 6) * 0.05;
        modelGroup.scale.set(pulse, pulse, pulse);
      }

      laserMesh.position.y = Math.sin(time * 2) * 1.2;
      camera.position.z += (zoomLevel - camera.position.z) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onMouseDown);
      container.removeEventListener('touchmove', onMouseMove);
      container.removeEventListener('touchend', onMouseUp);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [selectedModelId, isAutoRotate, zoomLevel, activeHotspotIndex]);

  return (
    <div className="w-full bg-gradient-to-br from-[#061224] via-[#08182f] to-[#040e1d] rounded-3xl p-6 sm:p-8 border border-sky-500/30 shadow-2xl relative overflow-hidden space-y-6 my-8">
      {/* Top Title & Model Switcher Tabs */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>PRIMARY INTERACTIVE 3D MEDICAL SHOWCASE</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            3D Heart, Brain, DNA & High-Tech Gallery
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Orbit the 3D camera to inspect anatomical chambers, neural networks, and DNA helix base pairs in real-time.
          </p>
        </div>

        {/* Quick Model Selector Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {GALLERY_MODELS.map((model) => {
            const isSelected = selectedModelId === model.id;
            return (
              <button
                key={model.id}
                onClick={() => {
                  setSelectedModelId(model.id);
                  setActiveHotspotIndex(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer border flex items-center space-x-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 border-sky-300 shadow-lg shadow-sky-500/30 scale-105'
                    : 'bg-[#040c19] text-slate-300 hover:text-white border-slate-800'
                }`}
              >
                {model.modelType === 'heart' && <Heart className="w-3.5 h-3.5 text-rose-500" />}
                {model.modelType === 'brain' && <Brain className="w-3.5 h-3.5 text-sky-400" />}
                {model.modelType === 'dna' && <Dna className="w-3.5 h-3.5 text-emerald-400" />}
                {model.modelType === 'mri' && <Zap className="w-3.5 h-3.5 text-amber-400" />}
                <span>{model.name.split(' ')[1] || model.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Three.js 3D Viewport Canvas */}
        <div className="lg:col-span-7 relative h-[400px] sm:h-[460px] rounded-3xl bg-[#030914] border border-sky-500/30 overflow-hidden shadow-2xl">
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Top Canvas Controls Overlay */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
            <span className="text-[11px] font-mono text-sky-300 bg-slate-950/80 px-3 py-1 rounded-full border border-sky-500/30 backdrop-blur-md flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>THREE.JS • 360° ORBIT CAMERA</span>
            </span>

            <div className="flex items-center space-x-2 pointer-events-auto">
              <button
                onClick={() => setIsAutoRotate(!isAutoRotate)}
                className={`p-2 rounded-xl border text-xs font-bold backdrop-blur-md transition-all cursor-pointer ${
                  isAutoRotate
                    ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                    : 'bg-slate-900/80 border-slate-700 text-slate-400'
                }`}
                title="Toggle 360° Auto-Rotate"
              >
                <RotateCcw className={`w-3.5 h-3.5 ${isAutoRotate ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Bottom Zoom & Orbit Helper */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
            <div className="flex items-center space-x-2 pointer-events-auto">
              <button
                onClick={() => setZoomLevel((z) => Math.max(3.5, z - 0.8))}
                className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-sky-400 text-white cursor-pointer shadow-md"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel((z) => Math.min(9.5, z + 0.8))}
                className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-sky-400 text-white cursor-pointer shadow-md"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>

            <span className="text-[10px] font-mono text-slate-400 bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800 backdrop-blur-md">
              🖱️ Drag mouse to orbit 3D model
            </span>
          </div>

          {/* Hotspots Overlay Buttons */}
          <div className="absolute top-16 left-4 right-4 flex flex-wrap gap-2 pointer-events-auto z-10">
            {selectedModel.hotspots.map((hs, idx) => {
              const isActive = activeHotspotIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveHotspotIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer backdrop-blur-md flex items-center space-x-1.5 border ${
                    isActive
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-lg'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Crosshair className="w-3 h-3 text-emerald-400" />
                  <span>{hs.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Model Information & Clinical Specs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedModel.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 space-y-5 text-slate-200"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-bold">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>{selectedModel.category}</span>
            </div>

            <h4 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedModel.name}</h4>
            <p className="text-sky-300 text-xs sm:text-sm font-semibold leading-relaxed">{selectedModel.tagline}</p>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{selectedModel.description}</p>

            {/* Active Hotspot Spotlight */}
            {activeHotspotIndex !== null && selectedModel.hotspots[activeHotspotIndex] && (
              <div className="p-4 rounded-2xl bg-[#030914] border border-emerald-500/40 space-y-1 shadow-lg">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                  <Crosshair className="w-3.5 h-3.5 animate-spin" />
                  <span>Interactive Hotspot: {selectedModel.hotspots[activeHotspotIndex].name}</span>
                </div>
                <p className="text-xs text-slate-300">{selectedModel.hotspots[activeHotspotIndex].desc}</p>
              </div>
            )}

            {/* Specs Checklist */}
            <div className="space-y-2 pt-1">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                3D Clinical Capabilities:
              </h5>
              <ul className="space-y-1.5">
                {selectedModel.keySpecs.map((spec, index) => (
                  <li key={index} className="flex items-start text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Standard Accreditation:</span>
              <span className="text-emerald-400 font-mono font-bold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sub-Millimeter Certified</span>
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
