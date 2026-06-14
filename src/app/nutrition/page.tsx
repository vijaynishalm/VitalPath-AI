'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Apple, Zap, Droplets, CheckCircle } from 'lucide-react';
import RetroLoader from '@/components/RetroLoader';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const DEFAULT_PLAN = {
  dailyCalories: 2100,
  macros: {
    protein: { grams: 130, percentage: 25, color: '#00FF88' },
    carbs: { grams: 260, percentage: 50, color: '#00FFFF' },
    fats: { grams: 65, percentage: 25, color: '#FF6600' },
  },
  water: '3.5 litres',
  meals: [
    { time: '7:00 AM', name: 'Breakfast', items: ['Oats with banana', '2 boiled eggs', 'Green tea'], calories: 420, icon: '🌅' },
    { time: '10:30 AM', name: 'Mid-morning', items: ['Mixed nuts (30g)', 'Apple'], calories: 190, icon: '☕' },
    { time: '1:00 PM', name: 'Lunch', items: ['Brown rice', 'Dal', 'Mixed veg sabzi', 'Curd'], calories: 650, icon: '☀️' },
    { time: '4:00 PM', name: 'Snack', items: ['Sprouts chaat', 'Watermelon juice'], calories: 180, icon: '⚡' },
    { time: '8:00 PM', name: 'Dinner', items: ['2 Rotis', 'Paneer curry', 'Green salad'], calories: 580, icon: '🌙' },
  ],
  supplements: ['Iron tablets (after meals)', 'Vitamin D3 2000 IU (with meal)', 'Vitamin B12 500mcg'],
  foods_to_avoid: ['Processed/junk food', 'Sugary beverages', 'Alcohol', 'Excessive caffeine', 'Refined flour'],
  superfoods: [
    { name: 'Spinach', benefit: 'Iron + Folate', emoji: '🥬' },
    { name: 'Eggs', benefit: 'Protein + B12', emoji: '🥚' },
    { name: 'Almonds', benefit: 'Vit E + Calcium', emoji: '🌰' },
    { name: 'Beetroot', benefit: 'Iron + Nitrates', emoji: '🫚' },
    { name: 'Salmon/Sardines', benefit: 'Vit D + Omega-3', emoji: '🐟' },
    { name: 'Fortified Milk', benefit: 'Vit D + Calcium', emoji: '🥛' },
  ],
  weeklyGoal: 'Lose 0.4-0.5kg this week',
};

export default function NutritionPage() {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(DEFAULT_PLAN);
  const [activeDay, setActiveDay] = useState(0);

  const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const handleGenerate = async () => {
    if (!goal.trim()) { toast.error('Enter a goal first'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/nutrition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, healthData: { vitalScore: 74, deficiencies: ['iron', 'vitamin-d'] } }),
      });
      const data = await res.json();
      setPlan(data);
      toast.success('NUTRITION PLAN GENERATED ✓');
    } catch {
      toast.error('Generation failed — using default plan');
    } finally {
      setLoading(false);
    }
  };

  const macroData = [
    { name: 'Protein', value: plan.macros.protein.percentage, color: plan.macros.protein.color },
    { name: 'Carbs', value: plan.macros.carbs.percentage, color: plan.macros.carbs.color },
    { name: 'Fats', value: plan.macros.fats.percentage, color: plan.macros.fats.color },
  ];

  return (
    <div className="page-enter space-y-6">
      {loading && <RetroLoader message="GENERATING MEAL PLAN..." subMessage="AI is personalizing nutrition for your health markers" />}

      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">NUTRITION SYSTEM</div>
        <h1 className="font-pixel text-sm text-[#FF6600] neon-text-orange">NUTRITION PLAN</h1>
        <p className="font-mono text-xs text-[#6868AA] mt-1">Personalized meal planning based on your health markers</p>
      </div>

      {/* Generate input */}
      <div className="border border-[#FF6600]/30 bg-[#1A1A2E] p-4 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={goal}
          onChange={e => setGoal(e.target.value)}
          placeholder="Your goal: e.g. Lose 5kg, Build muscle, Improve energy..."
          className="retro-input flex-1"
          style={{ borderColor: '#FF660044' }}
          onKeyDown={e => e.key === 'Enter' && handleGenerate()}
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="font-pixel text-[9px] py-2 px-4 border-2 border-[#FF6600] text-[#FF6600] hover:bg-[#FF6600] hover:text-[#0A0A0F] transition-all whitespace-nowrap flex items-center gap-2 disabled:opacity-40"
        >
          <Zap className="w-4 h-4" /> GENERATE PLAN
        </button>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Daily Calories', value: `${plan.dailyCalories}`, unit: 'kcal', color: '#FF6600', icon: '🔥' },
          { label: 'Protein', value: `${plan.macros.protein.grams}g`, unit: `${plan.macros.protein.percentage}%`, color: '#00FF88', icon: '💪' },
          { label: 'Carbs', value: `${plan.macros.carbs.grams}g`, unit: `${plan.macros.carbs.percentage}%`, color: '#00FFFF', icon: '🌾' },
          { label: 'Water', value: plan.water, unit: 'per day', color: '#AA00FF', icon: '💧' },
        ].map(({ label, value, unit, color, icon }) => (
          <div key={label} className="border border-[#2A2A4A] bg-[#1A1A2E] p-4 text-center">
            <div className="text-2xl mb-2">{icon}</div>
            <div className="font-display font-black text-xl" style={{ color, textShadow: `0 0 8px ${color}` }}>{value}</div>
            <div className="font-pixel text-[7px] text-[#6868AA] mt-1">{unit}</div>
            <div className="font-mono text-[9px] text-[#6868AA]">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Macro chart */}
        <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
          <div className="font-pixel text-[8px] text-[#FF6600] mb-4">MACRO SPLIT</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={macroData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" strokeWidth={0}>
                {macroData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} style={{ filter: `drop-shadow(0 0 4px ${entry.color})` }} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1A1A2E', border: '1px solid #2A2A4A', fontFamily: 'Share Tech Mono', fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {macroData.map(({ name, value, color }) => (
              <div key={name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
                <span className="font-mono text-xs text-[#C8C8FF] flex-1">{name}</span>
                <span className="font-mono text-xs" style={{ color }}>{value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Meal plan */}
        <div className="lg:col-span-2 border border-[#2A2A4A] bg-[#1A1A2E] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="font-pixel text-[8px] text-[#FF6600]">DAILY MEAL PLAN</div>
            {/* Day selector */}
            <div className="flex gap-1">
              {DAYS.map((d, i) => (
                <button key={d} onClick={() => setActiveDay(i)}
                  className={`font-pixel text-[7px] px-1.5 py-1 transition-all ${activeDay === i ? 'bg-[#FF6600] text-[#0A0A0F]' : 'border border-[#2A2A4A] text-[#6868AA] hover:text-[#FF6600]'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {plan.meals.map((meal, i) => {
              const totalCals = plan.meals.reduce((s, m) => s + m.calories, 0);
              const pct = (meal.calories / totalCals) * 100;
              return (
                <div key={i} className="border border-[#2A2A4A] p-4 hover:border-[#FF6600]/40 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{meal.icon}</span>
                      <div>
                        <div className="font-pixel text-[8px] text-[#FF6600]">{meal.name}</div>
                        <div className="font-mono text-[10px] text-[#6868AA]">{meal.time}</div>
                      </div>
                    </div>
                    <div className="font-display font-bold text-sm" style={{ color: '#FF6600' }}>{meal.calories} kcal</div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {meal.items.map(item => (
                      <span key={item} className="font-mono text-[9px] border border-[#2A2A4A] px-2 py-0.5 text-[#C8C8FF]">{item}</span>
                    ))}
                  </div>
                  {/* Calorie bar */}
                  <div className="h-1 bg-[#0A0A0F] overflow-hidden">
                    <div className="h-full bg-[#FF6600]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Superfoods */}
        <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-5">
          <div className="font-pixel text-[8px] text-[#00FF88] mb-3 flex items-center gap-2">
            <Apple className="w-3 h-3" /> POWER FOODS
          </div>
          <div className="grid grid-cols-2 gap-2">
            {plan.superfoods.map(({ name, benefit, emoji }) => (
              <div key={name} className="border border-[#2A2A4A] p-2 text-center">
                <div className="text-xl mb-1">{emoji}</div>
                <div className="font-mono text-[9px] text-[#00FF88]">{name}</div>
                <div className="font-mono text-[8px] text-[#6868AA]">{benefit}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Supplements */}
        <div className="border border-[#00FFFF]/30 bg-[#1A1A2E] p-5">
          <div className="font-pixel text-[8px] text-[#00FFFF] mb-3 flex items-center gap-2">
            <Zap className="w-3 h-3" /> SUPPLEMENTS
          </div>
          {plan.supplements.map((s, i) => (
            <div key={i} className="flex items-start gap-2 mb-2">
              <CheckCircle className="w-3 h-3 text-[#00FFFF] flex-shrink-0 mt-0.5" />
              <span className="font-mono text-xs text-[#C8C8FF]">{s}</span>
            </div>
          ))}
          <div className="mt-3 border border-[#FFFF00]/20 p-2">
            <p className="font-mono text-[9px] text-[#FFFF00]">⚠ Consult doctor before starting any supplements</p>
          </div>
        </div>

        {/* Avoid */}
        <div className="border border-[#FF0044]/30 bg-[#1A1A2E] p-5">
          <div className="font-pixel text-[8px] text-[#FF0044] mb-3 flex items-center gap-2">
            <Droplets className="w-3 h-3" /> AVOID THESE
          </div>
          {plan.foods_to_avoid.map((f, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
              <span className="text-[#FF0044] font-mono text-xs">✕</span>
              <span className="font-mono text-xs text-[#C8C8FF]">{f}</span>
            </div>
          ))}
          <div className="mt-3 border border-[#00FF88]/20 p-2">
            <p className="font-pixel text-[7px] text-[#00FF88]">WEEKLY GOAL: {plan.weeklyGoal}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
