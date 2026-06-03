"use client";
import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// Custom sphere point generator
const generatePointsInSphere = (count, radius) => {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = Math.cbrt(Math.random()) * radius;
    
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);
    
    points[i * 3] = x;
    points[i * 3 + 1] = y;
    points[i * 3 + 2] = z;
  }
  return points;
};

// Floating Particles Component
function ParticleSystem({ reducedMotion, ...props }) {
  const ref = useRef();
  const [positions] = useState(() => generatePointsInSphere(1500, 1.5));

  useFrame((state, delta) => {
    if (reducedMotion) return;
    ref.current.rotation.x -= delta / 20;
    ref.current.rotation.y -= delta / 25;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#ff3131"
          size={0.006}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.65}
        />
      </Points>
    </group>
  );
}

// 3D Grid Floor
function GridFloor({ reducedMotion }) {
  const ref = useRef();
  
  useFrame((state) => {
    if (reducedMotion) return;
    ref.current.rotation.z = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <gridHelper
      ref={ref}
      args={[35, 35, "#ff3131", "#111111"]}
      position={[0, -2, 0]}
      rotation={[Math.PI / 2.5, 0, 0]}
    />
  );
}

// Connected Neural Net Nodes
function NeuralNet({ reducedMotion }) {
  const groupRef = useRef();
  const count = 25;
  
  const [nodes] = useState(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 6
        ),
        speed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.005
        )
      });
    }
    return arr;
  });

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    
    nodes.forEach((node) => {
      node.position.add(node.speed);
      
      // Boundary check
      if (Math.abs(node.position.x) > 4) node.speed.x *= -1;
      if (Math.abs(node.position.y) > 3) node.speed.y *= -1;
      if (Math.abs(node.position.z) > 3) node.speed.z *= -1;
    });

    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh key={i} position={node.position}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#ff3131" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function AnimatedBackground() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const listener = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      mediaQuery.removeEventListener("change", listener);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!mounted) return <div className="fixed inset-0 bg-[#050505] -z-20" />;

  return (
    <div className="fixed inset-0 -z-20 w-full h-full bg-[#050505] overflow-hidden pointer-events-none">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 w-full h-full opacity-65">
        <Canvas camera={{ position: [0, 0, 2] }} dpr={[1, 1.5]}>
          <color attach="background" args={["#050505"]} />
          <ambientLight intensity={0.15} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ff3131" />
          <ParticleSystem reducedMotion={reducedMotion} />
          <NeuralNet reducedMotion={reducedMotion} />
          <GridFloor reducedMotion={reducedMotion} />
        </Canvas>
      </div>

      {/* Grid overlay for cyberpunk feel */}
      <div className="absolute inset-0 cyber-grid opacity-20" />

      {/* 8. AI COMMAND CENTER EFFECTS: Vertical Scan Line & Pulse overlay */}
      <div className={reducedMotion ? "" : "scanline-pulse"} />

      {/* Background Data Streams (Cascading Hex values at very low opacity) */}
      <div className="absolute top-[15%] left-[20%] font-mono text-[6px] text-[#ff3131]/10 leading-none pointer-events-none select-none hidden xl:block select-none opacity-40">
        <div>0x4F3A: DEPLOYED [NODE_OK]</div>
        <div>0x5E2B: RESPONDING [12ms]</div>
        <div>0x9C8A: ANALYZING [SQL_CTE]</div>
        <div>0x1A2B: VERIFIED [AI_AGENT]</div>
      </div>
      <div className="absolute bottom-[20%] right-[25%] font-mono text-[6px] text-[#ff3131]/10 leading-none pointer-events-none select-none hidden xl:block select-none opacity-40">
        <div>SYS_METRIC: ACTIVE</div>
        <div>SQL_QUEUE: EMPTY</div>
        <div>INTEGRITY: 99.8%</div>
        <div>STATUS: TRANS-ONLINE</div>
      </div>

      {/* Radar Sweep Display Overlay */}
      <div className={`absolute top-[8%] right-[10%] w-48 h-48 border border-[#ff3131]/10 rounded-full flex items-center justify-center pointer-events-none select-none hidden md:flex opacity-[0.35] ${reducedMotion ? "" : "float-rotate-widget"}`}>
        <svg className="w-full h-full text-[#ff3131]/20 animate-[spin_16s_linear_infinite]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 6" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <line x1="50" y1="50" x2="50" y2="2" stroke="currentColor" strokeWidth="0.75" />
        </svg>
        <span className="absolute text-[7px] font-mono text-[#ff3131]/25 tracking-widest">SYS_SCANNER_A</span>
      </div>

      {/* 7. FLOATING SQL PANELS (Matrix-like code snippet decoration) */}
      <div className={`absolute top-[28%] left-[6%] font-mono text-[8px] text-[#ff3131]/20 border-l border-[#ff3131]/15 pl-2.5 pointer-events-none select-none hidden lg:block opacity-60 ${reducedMotion ? "" : "drift-widget"}`}>
        <span className="text-[#ff3131]/40">SELECT</span> timestamp, efficiency, query_id <br />
        <span className="text-[#ff3131]/40">FROM</span> telemetry.queries <br />
        <span className="text-[#ff3131]/40">WHERE</span> response_time &lt; 50 <br />
        <span className="text-[#ff3131]/40">GROUP BY</span> node_hash <br />
        <span className="text-[#ff3131]/40">ORDER BY</span> efficiency <span className="text-[#ff3131]/40">DESC;</span>
      </div>

      {/* 2. FLOATING DONUT CHARTS (Slow rotating analytics widgets) */}
      <div className={`absolute bottom-[28%] right-[8%] w-36 h-36 glass-panel border-[#ff3131]/10 p-3 flex flex-col justify-between pointer-events-none select-none hidden md:flex opacity-40 hover:opacity-60 transition-opacity duration-500 ${reducedMotion ? "" : "float-rotate-widget"}`}>
        <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-widest">DATA_ALLOCATION</span>
        <div className="flex items-center justify-center my-1 relative">
          <svg className={`w-16 h-16 text-[#ff3131]/60 ${reducedMotion ? "" : "animate-[spin_24s_linear_infinite_reverse]"}`} viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#111" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="65 35" strokeDashoffset="25" />
          </svg>
          <span className="absolute text-[8px] font-mono text-white/70 font-bold">65% BI</span>
        </div>
        <div className="flex justify-between text-[6px] font-mono text-zinc-500">
          <span>SECURE_ID</span>
          <span className="text-[#ff3131]/70 font-bold">ONLINE</span>
        </div>
      </div>

      {/* 2nd Floating Donut Chart for skills representation */}
      <div className={`absolute top-[42%] right-[5%] w-32 h-32 glass-panel border-[#ff3131]/10 p-3 flex flex-col justify-between pointer-events-none select-none hidden xl:flex opacity-30 hover:opacity-50 transition-opacity duration-500 ${reducedMotion ? "" : "floating-widget-delayed"}`}>
        <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-widest">SKILL_DIST</span>
        <div className="flex items-center justify-center my-1 relative">
          <svg className={`w-14 h-14 text-[#ff3131]/50 ${reducedMotion ? "" : "animate-[spin_18s_linear_infinite]"}`} viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#111" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="45 55" strokeDashoffset="10" />
          </svg>
          <span className="absolute text-[7px] font-mono text-white/60 font-bold">45% PY</span>
        </div>
        <div className="flex justify-between text-[6px] font-mono text-zinc-500">
          <span>ALGORITHM</span>
          <span className="text-[#ff3131]/60">OPTIM</span>
        </div>
      </div>

      {/* 1. FLOATING HOLOGRAPHIC KPI PANELS (Data Accuracy / Latency) */}
      <div className={`absolute top-[52%] left-[8%] glass-panel p-3 border-[#ff3131]/10 rounded-sm pointer-events-none select-none hidden lg:block opacity-40 hover:opacity-60 transition-opacity duration-500 ${reducedMotion ? "" : "floating-widget"}`}>
        <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500 gap-6">
          <span>DATA_ACCURACY</span>
          <span className="text-[#ff3131] font-bold">98.7%</span>
        </div>
        <div className="w-28 h-[2px] bg-white/5 mt-1.5 overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 bg-[#ff3131]/80 w-[98.7%] shadow-neon" />
        </div>
        <div className="flex items-center justify-between text-[6px] font-mono text-zinc-500 mt-1 uppercase">
          <span>ID: 0x4F3A</span>
          <span>LATENCY: 8ms</span>
        </div>
      </div>

      {/* Additional KPI Panel: Workflow Efficiency & Performance */}
      <div className={`absolute top-[18%] right-[25%] glass-panel p-3 border-[#ff3131]/10 rounded-sm pointer-events-none select-none hidden xl:block opacity-35 hover:opacity-50 transition-opacity duration-500 ${reducedMotion ? "" : "floating-widget-delayed"}`}>
        <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500 gap-6">
          <span>AI_EFFICIENCY</span>
          <span className="text-[#ff3131] font-bold">94.2%</span>
        </div>
        <div className="w-28 h-[2px] bg-white/5 mt-1.5 overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 bg-[#ff3131]/70 w-[94.2%] shadow-neon" />
        </div>
        <div className="flex items-center justify-between text-[6px] font-mono text-zinc-500 mt-1 uppercase">
          <span>SQL_OPS</span>
          <span className="text-emerald-500/80 font-bold">PASSED</span>
        </div>
      </div>

      {/* 3. FLOATING ANALYTICS DASHBOARDS (Mini Dashboard Console) */}
      <div className={`absolute top-[68%] right-[22%] w-44 h-24 glass-panel border-[#ff3131]/10 p-3 flex flex-col justify-between pointer-events-none select-none hidden lg:flex opacity-35 hover:opacity-50 transition-opacity duration-500 ${reducedMotion ? "" : "drift-widget"}`}>
        <div className="flex items-center justify-between border-b border-[#ff3131]/10 pb-1 mb-1">
          <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-widest">TELEMETRY_CONSOLE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        <div className="flex items-end justify-between h-8 mt-1.5">
          {/* 5. FLOATING BAR CHARTS: Small animated bars */}
          <div className="w-2 bg-[#ff3131]/30 rounded-t-sm h-[60%] animate-[pulse_2s_infinite_alternate]" />
          <div className="w-2 bg-[#ff3131]/50 rounded-t-sm h-[80%] animate-[pulse_1.5s_infinite_alternate_0.2s]" />
          <div className="w-2 bg-[#ff3131]/40 rounded-t-sm h-[40%] animate-[pulse_2.5s_infinite_alternate_0.1s]" />
          <div className="w-2 bg-[#ff3131]/70 rounded-t-sm h-[95%] animate-[pulse_1.8s_infinite_alternate_0.4s]" />
          <div className="w-2 bg-[#ff3131]/20 rounded-t-sm h-[50%] animate-[pulse_2.2s_infinite_alternate_0.3s]" />
        </div>
        <div className="flex justify-between text-[6px] font-mono text-zinc-500 mt-1">
          <span>PERF_RATE</span>
          <span className="text-[#ff3131]/70 font-cyber font-bold">+24%</span>
        </div>
      </div>

      {/* 6. FLOATING DATA TABLES (Diagnostic Table Widget) */}
      <div className={`absolute top-[35%] left-[25%] glass-panel border-[#ff3131]/10 p-2.5 rounded-sm font-mono text-[7px] text-zinc-500 select-none pointer-events-none hidden xl:block opacity-30 hover:opacity-50 transition-opacity duration-500 ${reducedMotion ? "" : "float-rotate-widget"}`}>
        <div className="text-[8px] font-cyber text-[#ff3131]/80 border-b border-[#ff3131]/20 pb-1 mb-1.5 uppercase">SYSTEM_DIAGNOSTICS</div>
        <table className="w-full text-left">
          <tbody>
            <tr className="border-b border-white/5">
              <td className="pr-4 py-0.5 text-zinc-400">DATA_ACCURACY</td>
              <td className="text-[#ff3131] font-bold">98%</td>
            </tr>
            <tr className="border-b border-white/5">
              <td className="pr-4 py-0.5 text-zinc-400">PROJECTS_BUILT</td>
              <td className="text-white font-bold">3+</td>
            </tr>
            <tr>
              <td className="pr-4 py-0.5 text-zinc-400">SYNC_STATUS</td>
              <td className="text-emerald-500/80 font-bold">OK</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 4. FLOATING LINE CHARTS (Pulsing trend line) */}
      <div className={`absolute bottom-[10%] left-[10%] w-40 h-16 glass-panel border-[#ff3131]/10 p-2 flex flex-col justify-between pointer-events-none select-none hidden md:flex opacity-40 hover:opacity-60 transition-opacity duration-500 ${reducedMotion ? "" : "floating-widget"}`}>
        <span className="text-[7px] font-mono text-zinc-500 tracking-wider">TELEMETRY_LOG_INDEX</span>
        <svg className="w-full h-8 text-[#ff3131]/80" viewBox="0 0 100 30" fill="none" preserveAspectRatio="none">
          <path d="M0,25 Q15,5 30,20 T60,5 T90,25 T100,10" stroke="currentColor" strokeWidth="1" className={reducedMotion ? "" : "animate-[pulse_3s_infinite]"} />
          <path d="M0,25 Q15,5 30,20 T60,5 T90,25 T100,10 L100,30 L0,30 Z" fill="rgba(255, 49, 49, 0.03)" />
        </svg>
      </div>

      {/* Interactive mouse follow light effect (glowing radial red aura) */}
      <div
        className="absolute inset-0 transition-opacity duration-1000 ease-out opacity-20"
        style={{
          background: `radial-gradient(circle 450px at ${mousePos.x}% ${mousePos.y}%, rgba(255, 49, 49, 0.12), transparent 80%)`,
        }}
      />

      {/* Ambient static red glowing waves (energy wave overlay) */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[rgba(255,49,49,0.008)] to-transparent pointer-events-none" />
    </div>
  );
}
