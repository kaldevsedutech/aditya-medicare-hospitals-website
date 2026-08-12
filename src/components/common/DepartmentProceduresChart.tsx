import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { motion } from 'motion/react';
import { Activity, BarChart3, ShieldCheck, Sparkles } from 'lucide-react';

interface DepartmentProcedureData {
  department: string;
  shortName: string;
  procedures: number;
  successRate: number;
  color: string;
  primaryProcedure: string;
}

const PROCEDURE_STATS: DepartmentProcedureData[] = [
  {
    department: 'Orthopedics & MISSO Robotics',
    shortName: 'Ortho/Robotics',
    procedures: 3420,
    successRate: 99.4,
    color: '#38bdf8',
    primaryProcedure: 'MISSO Robotic Knee & Joint Replacement',
  },
  {
    department: 'Cardiology & Cath Lab',
    shortName: 'Cardiology',
    procedures: 2850,
    successRate: 98.8,
    color: '#34d399',
    primaryProcedure: 'Primary Angioplasty & Stenting',
  },
  {
    department: 'Urology & Laser Center',
    shortName: 'Urology',
    procedures: 2140,
    successRate: 99.1,
    color: '#818cf8',
    primaryProcedure: 'Laser Lithotripsy & Kidney Care',
  },
  {
    department: 'Gastroenterology & ERCP',
    shortName: 'Gastro',
    procedures: 1980,
    successRate: 98.5,
    color: '#f472b6',
    primaryProcedure: 'SpyGlass ERCP & Endoscopy',
  },
  {
    department: 'Neurosciences & 3T MRI',
    shortName: 'Neuroscience',
    procedures: 1650,
    successRate: 97.9,
    color: '#fbbf24',
    primaryProcedure: 'Complex Brain & Spine Surgery',
  },
  {
    department: 'Pulmonology & Sleep ICU',
    shortName: 'Pulmonology',
    procedures: 1280,
    successRate: 98.2,
    color: '#2dd4bf',
    primaryProcedure: 'Fiberoptic Bronchoscopy & Sleep Lab',
  },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data: DepartmentProcedureData = payload[0].payload;
    return (
      <div className="bg-[#060e1a]/95 border border-sky-500/40 backdrop-blur-md p-4 rounded-2xl shadow-2xl space-y-2 text-white max-w-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: data.color }} />
          <p className="text-xs font-bold text-sky-300">{data.department}</p>
        </div>
        <div className="text-sm font-extrabold text-white">
          {data.procedures.toLocaleString()} Specialized Procedures
        </div>
        <p className="text-[11px] text-slate-300">
          <span className="font-semibold text-emerald-400">Key Focus:</span> {data.primaryProcedure}
        </p>
        <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-1.5 mt-1">
          <span>Clinical Success Rate:</span>
          <span className="font-mono font-bold text-emerald-400">{data.successRate}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export const DepartmentProceduresChart: React.FC = () => {
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);

  const totalProceduresSum = PROCEDURE_STATS.reduce((acc, curr) => acc + curr.procedures, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 sm:p-8 rounded-3xl bg-[#060e1a] border border-slate-800 space-y-6 shadow-2xl"
    >
      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <span className="text-xs font-mono text-sky-400 uppercase tracking-widest flex items-center space-x-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-teal-400" />
            <span>ANNUAL CLINICAL PERFORMANCE TELEMETRY</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Specialized Procedures Per Department
          </h3>
          <p className="text-xs text-slate-300">
            Comparative annual volume of robotic surgeries, primary PCI angioplasties, laser lithotripsies, and advanced interventions.
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-right shrink-0">
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Total Interventions</span>
          <span className="text-lg font-black text-sky-400 font-mono">
            {totalProceduresSum.toLocaleString()}+ Cases
          </span>
        </div>
      </div>

      {/* Recharts Bar Chart */}
      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={PROCEDURE_STATS} margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
            <XAxis
              dataKey="shortName"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              interval={0}
              angle={-15}
              textAnchor="end"
            />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="procedures"
              radius={[10, 10, 0, 0]}
              onMouseEnter={(_, index) => setActiveBarIndex(index)}
              onMouseLeave={() => setActiveBarIndex(null)}
            >
              {PROCEDURE_STATS.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  opacity={activeBarIndex === null || activeBarIndex === index ? 1 : 0.45}
                  className="transition-opacity duration-300 cursor-pointer"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend & Highlights Footer */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-800">
        {PROCEDURE_STATS.map((item) => (
          <div key={item.department} className="p-2.5 rounded-xl bg-[#08172c] border border-slate-800 text-center space-y-1">
            <div className="text-[10px] text-slate-400 truncate">{item.shortName}</div>
            <div className="text-xs font-black text-white font-mono">{item.procedures.toLocaleString()}</div>
            <div className="text-[9px] text-emerald-400 font-bold">{item.successRate}% Success</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
