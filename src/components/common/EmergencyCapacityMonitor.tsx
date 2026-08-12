import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Activity, ShieldAlert, RefreshCw, Layers, Clock, AlertTriangle, Zap, CheckCircle2 } from 'lucide-react';

export interface CriticalUnitData {
  id: string;
  unitName: string;
  totalBeds: number;
  occupiedBeds: number;
  avgWaitMins: number; // ED & Unit Wait times
  type: 'emergency' | 'icu' | 'ot' | 'mri' | 'general';
}

const INITIAL_UNITS: CriticalUnitData[] = [
  { id: 'u1', unitName: 'Level-3 Emergency & Trauma Bay', totalBeds: 30, occupiedBeds: 24, avgWaitMins: 8, type: 'emergency' },
  { id: 'u2', unitName: 'Cardiac Care Unit (CCU / ICCU)', totalBeds: 20, occupiedBeds: 17, avgWaitMins: 12, type: 'icu' },
  { id: 'u3', unitName: 'Surgical ICU (SICU Wing)', totalBeds: 15, occupiedBeds: 11, avgWaitMins: 15, type: 'icu' },
  { id: 'u4', unitName: 'Neonatal & Pediatric ICU (NICU)', totalBeds: 12, occupiedBeds: 7, avgWaitMins: 10, type: 'icu' },
  { id: 'u5', unitName: 'MISSO Robotic Modular OTs', totalBeds: 8, occupiedBeds: 5, avgWaitMins: 20, type: 'ot' },
  { id: 'u6', unitName: '3.0T MRI & CT Rapid Diagnostics', totalBeds: 10, occupiedBeds: 8, avgWaitMins: 14, type: 'mri' },
];

export const EmergencyCapacityMonitor: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [units, setUnits] = useState<CriticalUnitData[]>(INITIAL_UNITS);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [viewMode, setViewMode] = useState<'occupancy' | 'waitTimes'>('occupancy');

  // Live telemetry pulse simulation
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setUnits((prev) =>
        prev.map((unit) => {
          const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
          const newOccupied = Math.max(1, Math.min(unit.totalBeds, unit.occupiedBeds + delta));
          const waitDelta = Math.floor(Math.random() * 3) - 1;
          const newWait = Math.max(3, unit.avgWaitMins + waitDelta);
          return { ...unit, occupiedBeds: newOccupied, avgWaitMins: newWait };
        })
      );
      setLastUpdated(new Date().toLocaleTimeString());
    }, 3500);

    return () => clearInterval(timer);
  }, [isSimulating]);

  // D3.js Dynamic Animated Bar Charts
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 680;
    const barHeight = 26;
    const gap = 18;
    const marginTop = 20;
    const marginLeft = 230;
    const chartWidth = width - marginLeft - 80;

    const maxVal = viewMode === 'occupancy' ? 100 : 30; // 100% or 30 mins
    const xScale = d3.scaleLinear().domain([0, maxVal]).range([0, chartWidth]);

    // Draw Unit Bars
    units.forEach((unit, i) => {
      const percentage = Math.round((unit.occupiedBeds / unit.totalBeds) * 100);
      const displayVal = viewMode === 'occupancy' ? percentage : unit.avgWaitMins;
      const y = marginTop + i * (barHeight + gap);

      // Status color logic
      let barColor = '#34d399'; // Emerald
      if (viewMode === 'occupancy') {
        if (percentage >= 85) barColor = '#ef4444'; // Red
        else if (percentage >= 70) barColor = '#f59e0b'; // Amber
      } else {
        if (unit.avgWaitMins >= 18) barColor = '#ef4444';
        else if (unit.avgWaitMins >= 12) barColor = '#f59e0b';
      }

      // Y-axis Label
      svg
        .append('text')
        .attr('x', marginLeft - 12)
        .attr('y', y + barHeight / 1.6)
        .attr('text-anchor', 'end')
        .attr('fill', '#cbd5e1')
        .attr('font-size', '11px')
        .attr('font-weight', 'bold')
        .text(unit.unitName);

      // Background Track
      svg
        .append('rect')
        .attr('x', marginLeft)
        .attr('y', y)
        .attr('width', chartWidth)
        .attr('height', barHeight)
        .attr('rx', 6)
        .attr('fill', '#0b1324')
        .attr('stroke', '#1e293b')
        .attr('stroke-width', 1);

      // Animated D3 Bar Fill
      const fillBar = svg
        .append('rect')
        .attr('x', marginLeft)
        .attr('y', y)
        .attr('width', 0)
        .attr('height', barHeight)
        .attr('rx', 6)
        .attr('fill', barColor)
        .attr('opacity', 0.85);

      fillBar
        .transition()
        .duration(700)
        .ease(d3.easeCubicOut)
        .attr('width', xScale(displayVal));

      // Value Text
      const labelText =
        viewMode === 'occupancy'
          ? `${percentage}% (${unit.occupiedBeds}/${unit.totalBeds} Beds)`
          : `${unit.avgWaitMins} Mins Wait`;

      const valueText = svg
        .append('text')
        .attr('x', marginLeft + xScale(displayVal) + 10)
        .attr('y', y + barHeight / 1.6)
        .attr('fill', barColor)
        .attr('font-size', '11px')
        .attr('font-weight', '800')
        .text(labelText);

      valueText
        .transition()
        .duration(700)
        .attr('x', marginLeft + xScale(displayVal) + 10);
    });
  }, [units, viewMode]);

  const totalCapacity = units.reduce((acc, u) => acc + u.totalBeds, 0);
  const totalOccupied = units.reduce((acc, u) => acc + u.occupiedBeds, 0);
  const overallPercentage = Math.round((totalOccupied / totalCapacity) * 100);
  const avgEmergencyWait = Math.round(
    units.reduce((acc, u) => acc + u.avgWaitMins, 0) / units.length
  );

  return (
    <div className="glass-panel p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#061224] via-[#091b33] to-[#040e1d] border border-sky-500/30 text-white space-y-6 shadow-2xl relative overflow-hidden my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
              D3.JS REAL-TIME HOSPITAL TELEMETRY
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-white mt-1">
            Emergency & Critical Care Capacity Monitor
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="bg-[#040b17] p-1 rounded-xl border border-slate-800 flex items-center space-x-1 text-xs">
            <button
              onClick={() => setViewMode('occupancy')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                viewMode === 'occupancy'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Bed Occupancy
            </button>
            <button
              onClick={() => setViewMode('waitTimes')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                viewMode === 'waitTimes'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Wait Times
            </button>
          </div>

          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1.5 cursor-pointer transition-all ${
              isSimulating
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'Live Telemetry' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#040b17] p-4 rounded-2xl border border-slate-800">
        <div>
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Total Critical Beds</span>
          <p className="text-lg font-black text-white">{totalCapacity}</p>
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Available ICU Beds</span>
          <p className="text-lg font-black text-emerald-400">{totalCapacity - totalOccupied}</p>
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Overall Occupancy</span>
          <p className="text-lg font-black text-amber-400">{overallPercentage}%</p>
        </div>
        <div>
          <span className="text-[10px] font-mono text-slate-400 uppercase block">Avg Triage Wait</span>
          <p className="text-lg font-black text-sky-400">{avgEmergencyWait} Mins</p>
        </div>
      </div>

      {/* D3 SVG Chart */}
      <div className="overflow-x-auto">
        <svg ref={svgRef} viewBox="0 0 680 300" className="w-full max-w-[680px] mx-auto min-w-[550px]" />
      </div>

      {/* Footer Legend */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80 gap-3">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>Normal (&lt;70%)</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>High (70-84%)</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span>Critical (&ge;85%)</span>
          </span>
        </div>

        <span className="text-[10px] font-mono text-slate-500">Telemetry Sync: {lastUpdated}</span>
      </div>
    </div>
  );
};
