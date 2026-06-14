'use client';

import { useState } from 'react';
import { TrendingUp, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const paths = [
  {
    id: 'aggressive',
    icon: '🔥',
    name: 'AGGRESSIVE',
    tagline: 'Maximum Results, Maximum Risk',
    color: '#FF0044',
    risk: 'HIGH RISK',
    weeks: 6,
    weightLoss: '8-10kg',
    exercise: '6x/week intense',
    calories: '1400 kcal/day',
    success: 35,
    safety: 25,
    sustain: 15,
    description: 'Extreme caloric deficit with intense daily exercise. Fast results but high risk of muscle loss, nutrient deficiency, and relapse. NOT recommended with your current iron levels.',
    milestones: ['Week 1: -2kg (water weight)', 'Week 3: -5kg', 'Week 6: -8kg'],
    warnings: ['Extreme fatigue risk', 'May worsen anaemia', 'High dropout probability'],
  },
  {
    id: 'balanced',
    icon: '⚖️',
    name: 'BALANCED',
    tagline: 'AI Recommended Path',
    color: '#00FF88',
    risk: 'LOW RISK',
    weeks: 10,
    weightLoss: '4-5kg',
    exercise: '4x/week moderate',
    calories: '1800 kcal/day',
    success: 82,
    safety: 85,
    sustain: 78,
    description: 'Moderate caloric deficit with consistent exercise. Addresses your nutritional deficiencies first. High success probability with sustainable lifestyle changes.',
    milestones: ['Week 2: Fix deficiencies', 'Week 5: -2.5kg + more energy', 'Week 10: -4.5kg + improved markers'],
    warnings: ['Monitor iron levels', 'Rest days are mandatory'],
    recommended: true,
  },
  {
    id: 'sustainable',
    icon: '🌱',
    name: 'SUSTAINABLE',
    tagline: 'Long-term Transformation',
    color: '#00FFFF',
    risk: 'VERY LOW RISK',
    weeks: 16,
    weightLoss: '3-4kg',
    exercise: '3x/week light-moderate',
    calories: '2000 kcal/day',
    success: 90,
    safety: 97,
    sustain: 95,
    description: 'Slow, steady lifestyle transformation. Focus on building habits rather than rapid results. Highest success rate for permanent change.',
    milestones: ['Month 1: Build habits', 'Month 2: -2kg + habits solid', 'Month 4: -4kg + lifestyle changed'],
    warnings: ['Patience required', 'Results are slow initially'],
  },
];

const chartData = [
  { week: 'W0', aggressive: 74, balanced: 74, sustainable: 74 },
  { week: 'W2', aggressive: 70, balanced: 73, sustainable: 74 },
  { week: 'W4', aggressive: 72, balanced: 76, sustainable: 76 },
  { week: 'W6', aggressive: 65, balanced: 78, sustainable: 78 },
  { week: 'W8', aggressive: 60, balanced: 81, sustainable: 80 },
  { week: 'W10', aggressive: 55, balanced: 84, sustainable: 82 },
  { week: 'W12', aggressive: 62, balanced: 85, sustainable: 84 },
  { week: 'W16', aggressive: 68, balanced: 86, sustainable: 88 },
];

export default function FuturePathsPage() {
  const [selected, setSelected] = useState('balanced');

  const activePath = paths.find(p => p.id === selected)!;

  return (
    <div className="page-enter space-y-6">
      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">SIMULATION MODE</div>
        <h1 className="font-pixel text-sm text-[#FFFF00] neon-text-yellow">FUTURE HEALTH PATHS</h1>
        <p className="font-mono text-xs text-[#6868AA] mt-1">Simulate your health 16 weeks into the future across 3 scenarios</p>
      </div>

      {/* Path selector */}
      <div className="grid md:grid-cols-3 gap-4">
        {paths.map((path) => (
          <button
            key={path.id}
            onClick={() => setSelected(path.id)}
            className={`text-left border p-5 transition-all relative ${selected === path.id ? 'shadow-lg' : 'border-[#2A2A4A] bg-[#1A1A2E] hover:border-[#2A2A4A]/80'}`}
            style={selected === path.id ? {
              borderColor: path.color,
              backgroundColor: `${path.color}08`,
              boxShadow: `0 0 20px ${path.color}22`,
            } : {}}
          >
            {path.recommended && (
              <div className="absolute top-3 right-3 font-pixel text-[7px] px-2 py-0.5 bg-[#00FF88] text-[#0A0A0F]">
                AI PICK
              </div>
            )}
            {selected === path.id && !path.recommended && (
              <div className="absolute top-3 right-3 font-pixel text-[7px] px-2 py-0.5" style={{ backgroundColor: path.color, color: '#0A0A0F' }}>
                SELECTED
              </div>
            )}

            <div className="text-3xl mb-2">{path.icon}</div>
            <div className="font-pixel text-[10px] mb-1" style={{ color: path.color }}>{path.name}</div>
            <div className="font-mono text-[10px] text-[#6868AA] mb-3">{path.tagline}</div>

            <div className="flex items-center gap-2 mb-3">
              <span className="font-pixel text-[7px] px-2 py-0.5" style={{ color: path.color, border: `1px solid ${path.color}44` }}>
                {path.risk}
              </span>
              <span className="font-mono text-[10px] text-[#6868AA]">{path.weeks}wks</span>
            </div>

            {/* Mini stats */}
            {[
              { label: 'Success', value: path.success },
              { label: 'Safety', value: path.safety },
              { label: 'Long-term', value: path.sustain },
            ].map(({ label, value }) => (
              <div key={label} className="mb-1.5">
                <div className="flex justify-between font-mono text-[9px] mb-0.5">
                  <span className="text-[#6868AA]">{label}</span>
                  <span style={{ color: path.color }}>{value}%</span>
                </div>
                <div className="h-1.5 bg-[#0A0A0F] overflow-hidden">
                  <div className="h-full transition-all duration-1000" style={{ width: `${value}%`, backgroundColor: path.color }} />
                </div>
              </div>
            ))}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
        <div className="font-pixel text-[8px] text-[#00FFFF] mb-6">VITAL SCORE SIMULATION (16 WEEKS)</div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A4A" />
            <XAxis dataKey="week" tick={{ fill: '#6868AA', fontSize: 9, fontFamily: 'Share Tech Mono' }} />
            <YAxis domain={[50, 100]} tick={{ fill: '#6868AA', fontSize: 9, fontFamily: 'Share Tech Mono' }} />
            <Tooltip contentStyle={{ background: '#1A1A2E', border: '1px solid #2A2A4A', fontFamily: 'Share Tech Mono', fontSize: 11, color: '#C8C8FF' }} />
            <Legend wrapperStyle={{ fontFamily: 'Share Tech Mono', fontSize: 10 }} />
            <Line type="monotone" dataKey="aggressive" stroke="#FF0044" strokeWidth={selected === 'aggressive' ? 3 : 1.5}
              strokeDasharray={selected === 'aggressive' ? '0' : '4 4'}
              dot={{ fill: '#FF0044', r: selected === 'aggressive' ? 4 : 2 }} />
            <Line type="monotone" dataKey="balanced" stroke="#00FF88" strokeWidth={selected === 'balanced' ? 3 : 1.5}
              strokeDasharray={selected === 'balanced' ? '0' : '4 4'}
              dot={{ fill: '#00FF88', r: selected === 'balanced' ? 4 : 2 }} />
            <Line type="monotone" dataKey="sustainable" stroke="#00FFFF" strokeWidth={selected === 'sustainable' ? 3 : 1.5}
              strokeDasharray={selected === 'sustainable' ? '0' : '4 4'}
              dot={{ fill: '#00FFFF', r: selected === 'sustainable' ? 4 : 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Active path detail */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border bg-[#1A1A2E] p-6" style={{ borderColor: `${activePath.color}40` }}>
          <div className="font-pixel text-[9px] mb-4" style={{ color: activePath.color }}>
            {activePath.icon} {activePath.name} PLAN DETAILS
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: 'Duration', value: `${activePath.weeks} weeks` },
              { label: 'Weight Target', value: activePath.weightLoss },
              { label: 'Exercise', value: activePath.exercise },
              { label: 'Calories', value: activePath.calories },
            ].map(({ label, value }) => (
              <div key={label} className="border border-[#2A2A4A] p-3">
                <div className="font-pixel text-[7px] text-[#6868AA] mb-1">{label}</div>
                <div className="font-mono text-xs" style={{ color: activePath.color }}>{value}</div>
              </div>
            ))}
          </div>

          <p className="font-mono text-xs text-[#6868AA] leading-relaxed">{activePath.description}</p>
        </div>

        <div className="space-y-4">
          <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-5">
            <div className="font-pixel text-[8px] text-[#00FF88] mb-3 flex items-center gap-2">
              <TrendingUp className="w-3 h-3" /> MILESTONES
            </div>
            {activePath.milestones.map((m, i) => (
              <div key={i} className="flex items-start gap-3 mb-2">
                <div className="w-5 h-5 flex-shrink-0 font-pixel text-[7px] flex items-center justify-center"
                  style={{ backgroundColor: `${activePath.color}22`, color: activePath.color }}>
                  {i + 1}
                </div>
                <span className="font-mono text-xs text-[#C8C8FF]">{m}</span>
              </div>
            ))}
          </div>

          <div className="border border-[#FF6600]/30 bg-[#1A1A2E] p-5">
            <div className="font-pixel text-[8px] text-[#FF6600] mb-3 flex items-center gap-2">
              <Zap className="w-3 h-3" /> WATCH OUT FOR
            </div>
            {activePath.warnings.map((w, i) => (
              <p key={i} className="font-mono text-xs text-[#C8C8FF] mb-1">⚠ {w}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
