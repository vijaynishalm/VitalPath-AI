'use client';

import { useState } from 'react';
import { Activity, Zap, Clock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const EXERCISE_PLANS = {
  light: {
    label: 'LIGHT',
    color: '#00FF88',
    icon: '🚶',
    days: 3,
    duration: '20-30 min',
    intensity: 'Low',
    for: 'Low haemoglobin, high BP, beginners',
    workouts: [
      { day: 'MON', name: 'Morning Walk', duration: '25 min', type: 'Cardio', calories: 120, icon: '🚶' },
      { day: 'WED', name: 'Gentle Yoga', duration: '30 min', type: 'Flexibility', calories: 90, icon: '🧘' },
      { day: 'FRI', name: 'Light Cycling', duration: '20 min', type: 'Cardio', calories: 100, icon: '🚲' },
    ],
  },
  moderate: {
    label: 'MODERATE',
    color: '#FFFF00',
    icon: '🏃',
    days: 4,
    duration: '30-45 min',
    intensity: 'Medium',
    for: 'Normal health, weight loss goals',
    workouts: [
      { day: 'MON', name: 'Jogging', duration: '30 min', type: 'Cardio', calories: 250, icon: '🏃' },
      { day: 'TUE', name: 'Bodyweight Strength', duration: '35 min', type: 'Strength', calories: 200, icon: '💪' },
      { day: 'THU', name: 'Swimming / Cycling', duration: '40 min', type: 'Cardio', calories: 280, icon: '🏊' },
      { day: 'SAT', name: 'HIIT (Light)', duration: '25 min', type: 'HIIT', calories: 300, icon: '⚡' },
    ],
  },
  intense: {
    label: 'INTENSE',
    color: '#FF6600',
    icon: '🔥',
    days: 5,
    duration: '45-60 min',
    intensity: 'High',
    for: 'Athletic goals, muscle gain',
    workouts: [
      { day: 'MON', name: 'Heavy Lifting — Upper', duration: '50 min', type: 'Strength', calories: 350, icon: '🏋️' },
      { day: 'TUE', name: 'Running 5K', duration: '35 min', type: 'Cardio', calories: 380, icon: '🏃' },
      { day: 'WED', name: 'Heavy Lifting — Lower', duration: '55 min', type: 'Strength', calories: 320, icon: '🏋️' },
      { day: 'FRI', name: 'HIIT Intense', duration: '30 min', type: 'HIIT', calories: 420, icon: '⚡' },
      { day: 'SAT', name: 'Sport / Swimming', duration: '60 min', type: 'Cardio', calories: 450, icon: '🏊' },
    ],
  },
};

const RESTRICTIONS = [
  { condition: 'Low Haemoglobin', restriction: 'No intense cardio. Max 65% heart rate.', color: '#FF6600' },
  { condition: 'Low Vitamin D', restriction: 'Outdoor morning exercise recommended.', color: '#FFFF00' },
  { condition: 'High Blood Pressure', restriction: 'No heavy lifting. Avoid breath-holding.', color: '#FF0044' },
  { condition: 'Diabetes (Type 2)', restriction: 'Monitor glucose before/after. Carry snack.', color: '#FF6600' },
  { condition: 'Knee Issues', restriction: 'Low-impact only. No running. Pool exercises.', color: '#FFFF00' },
];

type PlanKey = 'light' | 'moderate' | 'intense';

export default function ExercisePage() {
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>('light');
  const plan = EXERCISE_PLANS[selectedPlan];

  return (
    <div className="page-enter space-y-6">
      {/* Header */}
      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">FITNESS MODULE</div>
        <h1 className="font-pixel text-sm text-[#FF00FF] neon-text-pink">EXERCISE PLAN</h1>
        <p className="font-mono text-xs text-[#6868AA] mt-1">Personalized workout plan based on your health markers</p>
      </div>

      {/* Alert for current health */}
      <div className="border border-[#FF6600]/40 bg-[#FF6600]/5 p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#FF6600] flex-shrink-0 mt-0.5" />
        <div>
          <div className="font-pixel text-[8px] text-[#FF6600] mb-1">HEALTH-ADJUSTED RECOMMENDATION</div>
          <p className="font-mono text-xs text-[#C8C8FF]">
            Based on your report: Low Haemoglobin + Vitamin D deficiency → <span className="text-[#00FF88]">Light plan recommended</span> until markers improve.
          </p>
        </div>
      </div>

      {/* Plan selector */}
      <div className="grid md:grid-cols-3 gap-4">
        {(Object.entries(EXERCISE_PLANS) as [PlanKey, typeof EXERCISE_PLANS.light][]).map(([key, p]) => (
          <button
            key={key}
            onClick={() => setSelectedPlan(key)}
            className={`text-left border p-5 transition-all ${selectedPlan === key ? 'shadow-lg' : 'border-[#2A2A4A] bg-[#1A1A2E]'}`}
            style={selectedPlan === key ? { borderColor: p.color, backgroundColor: `${p.color}08`, boxShadow: `0 0 20px ${p.color}22` } : {}}
          >
            {key === 'light' && selectedPlan === key && (
              <div className="mb-2 font-pixel text-[7px] px-2 py-0.5 inline-block" style={{ backgroundColor: '#00FF88', color: '#0A0A0F' }}>
                AI RECOMMENDED
              </div>
            )}
            <div className="text-3xl mb-2">{p.icon}</div>
            <div className="font-pixel text-[10px] mb-1" style={{ color: p.color }}>{p.label}</div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {[
                { l: 'Days/week', v: `${p.days}x` },
                { l: 'Duration', v: p.duration },
                { l: 'Intensity', v: p.intensity },
              ].map(({ l, v }) => (
                <div key={l} className="border border-[#2A2A4A] p-2">
                  <div className="font-pixel text-[6px] text-[#6868AA]">{l}</div>
                  <div className="font-mono text-xs mt-0.5" style={{ color: p.color }}>{v}</div>
                </div>
              ))}
            </div>
            <p className="font-mono text-[9px] text-[#6868AA] mt-3">{p.for}</p>
          </button>
        ))}
      </div>

      {/* Weekly plan */}
      <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="font-pixel text-[8px] flex items-center gap-2" style={{ color: plan.color }}>
            <Activity className="w-3 h-3" />
            {plan.label} WEEKLY PLAN
          </div>
          <div className="font-pixel text-[7px] text-[#6868AA]">
            ~{plan.workouts.reduce((s, w) => s + w.calories, 0)} kcal/week
          </div>
        </div>

        {/* Days grid */}
        <div className="grid gap-1 mb-6">
          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => {
            const workout = plan.workouts.find(w => w.day === day);
            return (
              <div
                key={day}
                className={`flex items-center gap-4 p-3 border transition-all ${
                  workout ? 'border-[#2A2A4A] hover:border-current' : 'border-[#1A1A2E] opacity-40'
                }`}
                style={workout ? { borderColor: `${plan.color}30` } : {}}
              >
                <div className="w-10 font-pixel text-[8px]" style={{ color: workout ? plan.color : '#2A2A4A' }}>{day}</div>
                {workout ? (
                  <>
                    <span className="text-xl">{workout.icon}</span>
                    <div className="flex-1">
                      <div className="font-mono text-xs text-[#C8C8FF]">{workout.name}</div>
                      <div className="flex gap-3 mt-0.5">
                        <span className="font-pixel text-[7px] text-[#6868AA] flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" /> {workout.duration}
                        </span>
                        <span className="font-pixel text-[7px] text-[#6868AA] flex items-center gap-1">
                          <Zap className="w-2.5 h-2.5" /> {workout.calories} kcal
                        </span>
                      </div>
                    </div>
                    <span className="font-pixel text-[7px] px-2 py-0.5" style={{ color: plan.color, border: `1px solid ${plan.color}44` }}>
                      {workout.type}
                    </span>
                  </>
                ) : (
                  <span className="font-pixel text-[8px] text-[#2A2A4A]">REST DAY</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Weekly stats */}
        <div className="grid grid-cols-3 gap-4 border-t border-[#2A2A4A] pt-4">
          {[
            { label: 'Active Days', value: `${plan.days}/7`, icon: Activity, color: plan.color },
            { label: 'Total Duration', value: `${plan.workouts.reduce((s, w) => s + parseInt(w.duration), 0)} min`, icon: Clock, color: '#00FFFF' },
            { label: 'Calories Burned', value: `~${plan.workouts.reduce((s, w) => s + w.calories, 0)}`, icon: TrendingUp, color: '#FF6600' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="text-center border border-[#2A2A4A] p-3">
              <Icon className="w-4 h-4 mx-auto mb-1" style={{ color }} />
              <div className="font-display font-black text-lg" style={{ color }}>{value}</div>
              <div className="font-pixel text-[7px] text-[#6868AA] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Restrictions panel */}
      <div className="border border-[#FF0044]/30 bg-[#1A1A2E] p-6">
        <div className="font-pixel text-[8px] text-[#FF0044] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-3 h-3" /> EXERCISE RESTRICTIONS BY CONDITION
        </div>
        <div className="space-y-3">
          {RESTRICTIONS.map(({ condition, restriction, color }) => (
            <div key={condition} className="flex items-start gap-3 border border-[#2A2A4A] p-3">
              <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: color }} />
              <div>
                <div className="font-pixel text-[8px] mb-1" style={{ color }}>{condition}</div>
                <p className="font-mono text-xs text-[#C8C8FF]">{restriction}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-6">
        <div className="font-pixel text-[8px] text-[#00FF88] mb-4 flex items-center gap-2">
          <CheckCircle className="w-3 h-3" /> PRO TIPS
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            '🌅 Exercise in morning sunlight to boost Vitamin D naturally',
            '💧 Drink 500ml water 30 minutes before every workout',
            '🎵 Use music — it improves performance by up to 15%',
            '😴 Sleep 7-8 hours. Recovery happens while you rest',
            '📊 Track every workout. Progress requires measurement',
            '🩺 Re-check blood markers every 3 months to update plan',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2 border border-[#2A2A4A] p-3">
              <span className="text-[#00FF88] font-mono text-xs flex-shrink-0">›</span>
              <span className="font-mono text-xs text-[#C8C8FF]">{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
