'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Target, Zap, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import RetroLoader from '@/components/RetroLoader';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';

const GOAL_PRESETS = [
  { label: 'Lose 5kg', icon: '⚖️', color: '#00FF88' },
  { label: 'Lose 10kg', icon: '🔥', color: '#FF6600' },
  { label: 'Gain Muscle', icon: '💪', color: '#00FFFF' },
  { label: 'Run 5km', icon: '🏃', color: '#FF00FF' },
  { label: 'Lower Sugar', icon: '🩸', color: '#FFFF00' },
  { label: 'Improve Sleep', icon: '😴', color: '#AA00FF' },
];

export default function GoalAnalysisPage() {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);

  const handleValidate = async () => {
    if (!goal.trim()) { toast.error('Enter a health goal first'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/goal-validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal,
          reportData: { vitalScore: 74, haemoglobin: 'low', vitaminD: 'deficient' },
        }),
      });
      const data = await res.json();
      setResult(data);
      toast.success('GOAL VALIDATED ✓');
    } catch {
      toast.error('Validation failed');
    } finally {
      setLoading(false);
    }
  };

  const feasibility = (result?.feasibility as number) ?? 0;
  const radialData = [{ name: 'Feasibility', value: feasibility, fill: feasibility >= 70 ? '#00FF88' : feasibility >= 50 ? '#FFFF00' : '#FF0044' }];

  return (
    <div className="page-enter space-y-6">
      {loading && <RetroLoader message="VALIDATING GOAL..." subMessage="AI is assessing feasibility against your health data" />}

      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">MISSION OBJECTIVE</div>
        <h1 className="font-pixel text-sm text-[#FF00FF] neon-text-pink">GOAL VALIDATION</h1>
        <p className="font-mono text-xs text-[#6868AA] mt-1">AI checks if your goal is safe and achievable for YOUR body</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="border border-[#FF00FF]/30 bg-[#1A1A2E] p-6 relative">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FF00FF]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FF00FF]" />

          <div className="font-pixel text-[8px] text-[#FF00FF] mb-4">SET YOUR GOAL</div>

          {/* Presets */}
          <div className="font-pixel text-[7px] text-[#6868AA] mb-2">QUICK SELECT:</div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {GOAL_PRESETS.map(({ label, icon, color }) => (
              <button
                key={label}
                onClick={() => setGoal(label)}
                className={`border p-2 text-center transition-all hover:scale-105 ${goal === label ? 'border-current bg-current/10' : 'border-[#2A2A4A]'}`}
                style={goal === label ? { borderColor: color, color } : {}}
              >
                <div className="text-lg mb-1">{icon}</div>
                <div className="font-pixel text-[7px]" style={{ color: goal === label ? color : '#6868AA' }}>{label}</div>
              </button>
            ))}
          </div>

          <div className="font-pixel text-[7px] text-[#6868AA] mb-2">OR DESCRIBE YOUR GOAL:</div>
          <textarea
            value={goal}
            onChange={e => setGoal(e.target.value)}
            placeholder="e.g. Lose 8kg in 2 months by intermittent fasting..."
            rows={4}
            className="retro-input resize-none mb-4"
            style={{ borderColor: '#FF00FF44' }}
          />

          <button
            onClick={handleValidate}
            disabled={loading || !goal.trim()}
            className="w-full font-pixel text-[10px] py-3 flex items-center justify-center gap-2 disabled:opacity-40 border-2 border-[#FF00FF] text-[#FF00FF] hover:bg-[#FF00FF] hover:text-[#0A0A0F] transition-all"
            style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
          >
            <Target className="w-4 h-4" />
            VALIDATE GOAL
          </button>
        </div>

        {/* Result */}
        {result ? (
          <div className="space-y-4">
            {/* Feasibility gauge */}
            <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
              <div className="font-pixel text-[8px] text-[#6868AA] mb-4">FEASIBILITY SCORE</div>
              <div className="flex items-center gap-6">
                <div className="relative w-32 h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart innerRadius="60%" outerRadius="90%" data={radialData} startAngle={90} endAngle={-270}>
                      <RadialBar dataKey="value" cornerRadius={4} background={{ fill: '#2A2A4A' }} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="font-display font-black text-2xl" style={{ color: radialData[0].fill }}>{feasibility}%</div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="font-pixel text-[10px] mb-2" style={{ color: radialData[0].fill }}>
                    {result.verdict as string}
                  </div>
                  <div className="font-mono text-xs text-[#6868AA]">Timeline: {result.timeline as string}</div>
                  <div className="font-mono text-xs text-[#00FF88] mt-1">Safe: {result.safeTimeline as string}</div>
                  <div className="font-mono text-xs text-[#6868AA] mt-1">Weekly target: {result.weeklyTarget as string}</div>
                </div>
              </div>
            </div>

            {/* Issues */}
            {(result.issues as string[])?.length > 0 && (
              <div className="border border-[#FF6600]/30 bg-[#1A1A2E] p-5">
                <div className="font-pixel text-[8px] text-[#FF6600] mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-3 h-3" /> ISSUES DETECTED
                </div>
                {(result.issues as string[]).map((issue: string, i: number) => (
                  <p key={i} className="font-mono text-xs text-[#C8C8FF] mb-1">▸ {issue}</p>
                ))}
              </div>
            )}

            {/* Adjusted goal */}
            <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#00FF88] mb-2 flex items-center gap-2">
                <CheckCircle className="w-3 h-3" /> AI RECOMMENDED GOAL
              </div>
              <p className="font-mono text-sm text-[#C8C8FF]">{result.adjustedGoal as string}</p>
            </div>

            {/* Paths */}
            <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#00FFFF] mb-3 flex items-center gap-2">
                <TrendingUp className="w-3 h-3" /> PATH OPTIONS
              </div>
              <div className="space-y-3">
                {Object.entries((result.paths as Record<string, { label: string; weeks: number; risk: string; description: string }>) || {}).map(([key, path]) => {
                  const colors: Record<string, string> = { aggressive: '#FF0044', balanced: '#00FF88', sustainable: '#00FFFF' };
                  const c = colors[key] || '#6868AA';
                  return (
                    <div key={key} className="flex items-center gap-3 border border-[#2A2A4A] p-3">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: c }} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-pixel text-[8px]" style={{ color: c }}>{path.label}</span>
                          <span className="font-mono text-[10px] text-[#6868AA]">·</span>
                          <span className="font-mono text-[10px] text-[#6868AA]">{path.weeks} weeks</span>
                          <span className="font-pixel text-[7px] px-1.5 py-0.5 ml-auto" style={{ color: c, border: `1px solid ${c}44` }}>{path.risk}</span>
                        </div>
                        <p className="font-mono text-[10px] text-[#6868AA] mt-1">{path.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-dashed border-[#2A2A4A] bg-[#1A1A2E]/50 p-8 flex flex-col items-center justify-center text-center">
            <Target className="w-12 h-12 text-[#2A2A4A] mb-4" />
            <div className="font-pixel text-[8px] text-[#2A2A4A]">AWAITING GOAL INPUT</div>
            <p className="font-mono text-xs text-[#2A2A4A] mt-2">Set a goal and run validation to see AI assessment</p>
          </div>
        )}
      </div>

      {/* What makes a good goal */}
      <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
        <div className="font-pixel text-[8px] text-[#FFFF00] mb-4">GOAL SETTING RULES</div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🎯', title: 'SPECIFIC', desc: 'Define exactly what you want to achieve' },
            { icon: '📏', title: 'MEASURABLE', desc: 'Use numbers — kg, km, % improvement' },
            { icon: '✅', title: 'REALISTIC', desc: 'Based on your current health status' },
            { icon: Clock, title: 'TIME-BOUND', desc: 'Set a clear deadline for your goal' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="text-center p-4 border border-[#2A2A4A]">
              <div className="text-2xl mb-2">{typeof icon === 'string' ? icon : <Clock className="w-6 h-6 text-[#FFFF00] mx-auto" />}</div>
              <div className="font-pixel text-[8px] text-[#FFFF00] mb-1">{title}</div>
              <p className="font-mono text-[10px] text-[#6868AA]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
