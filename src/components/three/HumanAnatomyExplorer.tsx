import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'motion/react';
import { DEPARTMENTS, DOCTORS } from '../../data/hospitalData';
import { Activity, Calendar, CheckCircle2, ChevronRight, UserCheck, Sparkles } from 'lucide-react';

export interface OrganData {
  id: string;
  name: string;
  departmentId: string;
  symbol: string;
  position: [number, number, number]; // Three.js coordinates
  color: string;
  description: string;
}

const ORGANS: OrganData[] = [
  {
    id: 'brain',
    name: 'Brain & Nervous System',
    departmentId: 'neurology',
    symbol: '🧠',
    position: [0, 2.2, 0],
    color: '#38bdf8', // Sky Blue
    description: 'Specialized 24/7 stroke intervention, epilepsy care & minimally invasive brain surgery.',
  },
  {
    id: 'heart',
    name: 'Heart & Coronary Vessels',
    departmentId: 'cardiology',
    symbol: '🫀',
    position: [0.15, 1.1, 0.2],
    color: '#f43f5e', // Rose / Red
    description: '24/7 Primary Angioplasty, flat-panel Cath Lab & drug-eluting stent implantation.',
  },
  {
    id: 'lungs',
    name: 'Lungs & Respiratory System',
    departmentId: 'pulmonology',
    symbol: '🫁',
    position: [-0.4, 1.1, 0],
    color: '#34d399', // Emerald Green
    description: 'Fiberoptic bronchoscopy, sleep apnea sleep studies & asthma management.',
  },
  {
    id: 'stomach',
    name: 'Digestive System & GI Tract',
    departmentId: 'gastroenterology',
    symbol: '🩺',
    position: [-0.1, 0.3, 0.1],
    color: '#fbbf24', // Amber
    description: 'Surgical gastroenterology, laparoscopic GI surgery & upper endoscopy.',
  },
  {
    id: 'kidneys',
    name: 'Kidneys & Urinary Tract',
    departmentId: 'urology',
    symbol: '🧪',
    position: [0.25, -0.2, -0.1],
    color: '#a855f7', // Purple
    description: 'RIRS laser kidney stone removal, prostate laser surgery & dialysis unit.',
  },
  {
    id: 'joints',
    name: 'Knee & Hip Joint Structure',
    departmentId: 'orthopedics',
    symbol: '🦴',
    position: [0.3, -1.6, 0.1],
    color: '#22d3ee', // Cyan
    description: 'MISSO Robotic total knee arthroplasty & arthroscopic ligament reconstruction.',
  },
];

interface TooltipInfo {
  x: number;
  y: number;
  organ: OrganData;
  deptName: string;
  doctorName: string;
  doctorExp: string;
}

export const HumanAnatomyExplorer: React.FC<{
  onBookAppointment?: (departmentId?: string) => void;
}> = ({ onBookAppointment }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(ORGANS[1]);
  const [tooltip, setTooltip] = useState<TooltipInfo | null>(null);

  const meshesRef = useRef<{ [key: string]: THREE.Mesh }>({});

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 450;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // Translucent background

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x22d3ee, 3, 10);
    pointLight.position.set(-2, 1, 3);
    scene.add(pointLight);

    // 5. Body Outline Wireframe Capsule
    const bodyGeo = new THREE.CapsuleGeometry(1.2, 4.2, 8, 16);
    const bodyMat = new THREE.MeshBasicMaterial({
      color: 0x0f2744,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    scene.add(bodyMesh);

    // 6. Create 3D Organ Meshes
    ORGANS.forEach((organ) => {
      let geo: THREE.BufferGeometry;
      if (organ.id === 'brain') geo = new THREE.IcosahedronGeometry(0.5, 2);
      else if (organ.id === 'heart') geo = new THREE.TorusGeometry(0.3, 0.15, 12, 24);
      else if (organ.id === 'lungs') geo = new THREE.SphereGeometry(0.38, 16, 16);
      else if (organ.id === 'stomach') geo = new THREE.DodecahedronGeometry(0.35, 1);
      else if (organ.id === 'kidneys') geo = new THREE.SphereGeometry(0.28, 16, 16);
      else geo = new THREE.CylinderGeometry(0.25, 0.25, 0.6, 16);

      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(organ.color),
        roughness: 0.3,
        metalness: 0.4,
        emissive: new THREE.Color(organ.color),
        emissiveIntensity: 0.3,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...organ.position);
      mesh.userData = { organ };
      scene.add(mesh);

      meshesRef.current[organ.id] = mesh;
    });

    // 7. Three.js Raycaster for mouse pointer hover
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(Object.values(meshesRef.current));

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object as THREE.Mesh;
        const organ = hitMesh.userData.organ as OrganData;

        if (hoveredOrgan?.id !== organ.id) {
          setHoveredOrgan(organ);

          // GSAP scale animation on organ hover
          (Object.values(meshesRef.current) as THREE.Mesh[]).forEach((m) => {
            if (m === hitMesh) {
              gsap.to(m.scale, { x: 1.35, y: 1.35, z: 1.35, duration: 0.35, ease: 'back.out(1.7)' });
              gsap.to(m.material as THREE.MeshStandardMaterial, { emissiveIntensity: 0.8, duration: 0.3 });
            } else {
              gsap.to(m.scale, { x: 1, y: 1, z: 1, duration: 0.3, ease: 'power2.out' });
              gsap.to(m.material as THREE.MeshStandardMaterial, { emissiveIntensity: 0.3, duration: 0.3 });
            }
          });
        }

        const dept = DEPARTMENTS.find((d) => d.id === organ.departmentId);
        const doc = DOCTORS.find((d) => d.departmentId === organ.departmentId);

        setTooltip({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          organ,
          deptName: dept?.name || 'Super Speciality Wing',
          doctorName: doc?.name || 'Senior Consultant',
          doctorExp: doc?.experience || '15+ Years',
        });
      }
    };

    container.addEventListener('mousemove', handlePointerMove);

    // 8. Animation loop (rotating body slightly)
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      bodyMesh.rotation.y += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    // 9. Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(reqId);
      container.removeEventListener('mousemove', handlePointerMove);
      resizeObserver.disconnect();
      if (renderer.domElement) container.removeChild(renderer.domElement);
    };
  }, []);

  const currentOrgan = hoveredOrgan || ORGANS[1];
  const currentDept = DEPARTMENTS.find((d) => d.id === currentOrgan.departmentId) || DEPARTMENTS[0];
  const currentDoctor = DOCTORS.find((d) => d.departmentId === currentOrgan.departmentId) || DOCTORS[0];

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061224] via-[#08182e] to-[#040e1d] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-6 my-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>THREE.JS + GSAP 3D ANATOMICAL EXPLORER</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            3D Human Organ & Speciality Navigator
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Hover over any 3D organ mesh below to trigger GSAP lighting highlights and view department specialists.
          </p>
        </div>

        {/* Organ Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 max-w-md">
          {ORGANS.map((organ) => {
            const isSelected = currentOrgan.id === organ.id;
            return (
              <button
                key={organ.id}
                onClick={() => {
                  setHoveredOrgan(organ);
                  const mesh = meshesRef.current[organ.id];
                  if (mesh) {
                    gsap.to(mesh.scale, { x: 1.4, y: 1.4, z: 1.4, duration: 0.4, ease: 'back.out(1.7)' });
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center space-x-1.5 ${
                  isSelected
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md font-extrabold'
                    : 'bg-[#040c19] text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <span>{organ.symbol}</span>
                <span>{organ.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 3D Canvas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Animated Medical GIF Canvas Container */}
        <div className="lg:col-span-5 relative h-[380px] sm:h-[420px] bg-[#030914] rounded-3xl border-2 border-sky-400/60 overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.25)] flex flex-col items-center justify-center p-6 space-y-4">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 border-sky-400/80 shadow-[0_0_35px_rgba(0,240,255,0.5)] overflow-hidden bg-black/80 flex items-center justify-center">
            <img
              src={
                currentOrgan.id === 'heart'
                  ? '/resources/gifs/CARDIOLOGY.gif'
                  : currentOrgan.id === 'brain'
                  ? '/resources/gifs/brain.gif'
                  : currentOrgan.id === 'joints'
                  ? '/resources/gifs/ORTHOPEDICS.gif'
                  : currentOrgan.id === 'stomach'
                  ? '/resources/gifs/gastology.gif'
                  : currentOrgan.id === 'lungs'
                  ? '/resources/gifs/pulumology.gif'
                  : currentOrgan.id === 'kidneys'
                  ? '/resources/gifs/NEPHROLOGY.gif'
                  : '/resources/gifs/CARDIOLOGY.gif'
              }
              alt={currentOrgan.name}
              className="w-full h-full object-cover scale-110 filter contrast-125 brightness-110 transition-all duration-300"
            />
            <div className="absolute inset-0 rounded-full border border-sky-300/40 pointer-events-none" />
          </div>

          <img
            src={
              currentOrgan.id === 'brain'
                ? '/resources/gifs/brainxray.gif'
                : currentOrgan.id === 'stomach'
                ? '/resources/gifs/ClinicalServices.gif'
                : '/resources/gifs/heart beat line gif.gif'
            }
            alt="Clinical Telemetry Waveform"
            className="w-full max-w-[260px] h-10 object-contain filter contrast-150 brightness-125"
          />

          <div className="flex items-center space-x-2 text-[11px] font-mono text-sky-400 font-bold bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>REALTIME CLINICAL TELEMETRY</span>
          </div>
        </div>

        {/* Selected Organ Department Information Card */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentOrgan.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-3xl bg-[#030914] border border-sky-500/40 space-y-5 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30">
                    {currentOrgan.symbol}
                  </span>
                  <div>
                    <h4 className="text-xl font-extrabold text-white">{currentOrgan.name}</h4>
                    <span className="text-xs text-sky-400 font-mono font-bold uppercase">{currentDept.name}</span>
                  </div>
                </div>

                <button
                  onClick={() => onBookAppointment && onBookAppointment(currentDept.id)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-sky-500/20 transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Consultation</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{currentOrgan.description}</p>

              {/* Department Chief Specialist */}
              <div className="p-4 rounded-2xl bg-[#061224] border border-slate-800 flex items-center space-x-4">
                <img
                  src={currentDoctor.photoUrl}
                  alt={currentDoctor.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-sky-400/40"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-mono font-bold text-sky-400 uppercase block">
                    Chief Super Specialist
                  </span>
                  <h5 className="text-sm font-bold text-white truncate">{currentDoctor.name}</h5>
                  <p className="text-xs text-slate-300 truncate">{currentDoctor.designation}</p>
                  <p className="text-[10px] text-emerald-400 font-mono mt-0.5">
                    {currentDoctor.experience} Exp • OPD: {currentDoctor.opdSchedule}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
