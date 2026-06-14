'use client';

import { useState } from 'react';
import Link from 'next/link';
import VitalScoreRing from '@/components/VitalScoreRing';
import HealthBar from '@/components/HealthBar';
import { Upload, Target, TrendingUp, Apple, MessageSquare, Trophy, Activity, Zap, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const MOCK_REPORT = {
  vitalScore: 74,
  scoreLabel: 'Moderate — Room to Improve',
  markers: [
    { name: 'Haemoglobin', value: '11.2 g/dL', status: 'low', percentage: 55, color: '#FF6600', insight: 'Below normal. May cause fatigue.' },
    { name: 'Vitamin D', value: '18 ng/mL', status: 'deficient', percentage: 40, color: '#FF0044', insight: 'Critically low. Supplement needed.' },
    { name: 'Blood Sugar', value: '92 mg/dL', status: 'normal', percentage: 82, color: '#00FF88', insight: 'Within normal fasting range.' },
    { name: 'Cholesterol', value: '182 mg/dL', status: 'normal', percentage: 76, color: '#00FF88', insight: 'Good cholesterol level.' },
    { name: 'Thyroid (TSH)', value: '2.8 mIU/L', status: 'normal', percentage: 80, color: '#00FF88', insight: 'Normal thyroid function.' },
    { name: 'Vitamin B12', value: '210 pg/mL', status: 'borderline', percentage: 60, color: '#FFFF00', insight: 'Borderline low. Monitor.' },
    { name: 'Creatinine', value: '0.9 mg/dL', status: 'normal', percentage: 88, color: '#00FFFF', insight: 'Kidney function healthy.' },
  ],
  risks: ['Iron deficiency anaemia risk', 'Vitamin D affecting bone health'],
  recommendations: ['Add iron-rich foods', 'Vitamin D3 2000 IU/day', 'Moderate daily exercise'],
  urgentFlags: ['Vitamin D critically low — consult doctor'],
};

const radarData = [
  { subject: 'HEART', value: 82 },
  { subject: 'KIDNEY', value: 88 },
  { subject: 'LIVER', value: 75 },
  { subject: 'THYROID', value: 80 },
  { subject: 'BLOOD', value: 55 },
  { subject: 'BONE', value: 48 },
];

const trendData = [
  { month: 'JAN', score: 62 },
  { month: 'FEB', score: 65 },
  { month: 'MAR', score: 68 },
  { month: 'APR', score: 71 },
  { month: 'MAY', score: 74 },
  { month: 'JUN', score: 74 },
];

const quickActions = [
  { href: '/upload', icon: Upload, label: 'UPLOAD REPORT', color: '#00FF88', desc: 'Add new report' },
  { href: '/goal-analysis', icon: Target, label: 'SET GOAL', color: '#FF00FF', desc: 'Validate health goal' },
  { href: '/nutrition', icon: Apple, label: 'NUTRITION', color: '#FF6600', desc: 'View meal plan' },
  { href: '/chat', icon: MessageSquare, label: 'ASK AI', color: '#00FFFF', desc: 'Chat with AI' },
  { href: '/future-paths', icon: TrendingUp, label: 'FUTURE', color: '#FFFF00', desc: 'See health paths' },
  { href: '/leaderboard', icon: Trophy, label: 'SCORES', color: '#AA00FF', desc: 'Friend ranking' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'markers' | 'trends'>('overview');

  return (
    <div className="page-enter space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="font-pixel text-[8px] text-[#6868AA] mb-1">MISSION CONTROL</div>
          <h1 className="font-pixel text-sm text-[#00FF88] neon-text-green">HEALTH DASHBOARD</h1>
          <p className="font-mono text-xs text-[#6868AA] mt-1">Last updated: June 2026 · 1 report uploaded</p>
        </div>
        <Link href="/upload">
          <button className="btn-retro-filled font-pixel text-[9px] py-2 px-4 flex items-center gap-2">
            <Upload className="w-4 h-4" /> UPLOAD REPORT
          </button>
        </Link>
      </div>

      {/* Urgent flags */}
      {MOCK_REPORT.urgentFlags.length > 0 && (
        <div className="border border-[#FF0044]/40 bg-[#FF0044]/5 p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-[#FF0044] flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-pixel text-[8px] text-[#FF0044] mb-1">URGENT FLAGS</div>
            {MOCK_REPORT.urgentFlags.map((f, i) => (
              <p key={i} className="font-mono text-xs text-[#FF0044]/80">{f}</p>
            ))}
          </div>
        </div>
      )}

      {/* Top row: Score + Quick actions */}
      <div className="grid lg:grid-cols-4 gap-6">

        {/* Vital Score */}
        <div className="lg:col-span-1 border border-[#00FF88]/30 bg-[#1A1A2E] p-6 relative flex flex-col items-center">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00FF88]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00FF88]" />
          <div className="font-pixel text-[8px] text-[#00FF88] mb-4">VITAL SCORE</div>
          <VitalScoreRing score={MOCK_REPORT.vitalScore} size={140} />
          <div className="mt-4 w-full space-y-2">
            {[
              { label: 'Reports', value: '3', color: '#00FF88' },
              { label: 'Goals Set', value: '2', color: '#00FFFF' },
              { label: 'Streak', value: '5 days', color: '#FF00FF' },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex justify-between border-b border-[#2A2A4A] pb-1">
                <span className="font-mono text-xs text-[#6868AA]">{label}</span>
                <span className="font-mono text-xs" style={{ color }}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-3 border border-[#2A2A4A] bg-[#1A1A2E] p-6">
          <div className="font-pixel text-[8px] text-[#6868AA] mb-4">QUICK ACTIONS</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {quickActions.map(({ href, icon: Icon, label, color, desc }) => (
              <Link key={href} href={href}>
                <div
                  className="group border border-[#2A2A4A] bg-[#0A0A0F] p-4 hover:border-current transition-all cursor-pointer relative overflow-hidden"
                  style={{ '--color': color } as React.CSSProperties}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(135deg, ${color}08, transparent)` }} />
                  <Icon className="w-5 h-5 mb-2 relative z-10" style={{ color }} />
                  <div className="font-pixel text-[8px] mb-1 relative z-10" style={{ color }}>{label}</div>
                  <div className="font-mono text-[10px] text-[#6868AA] relative z-10">{desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#2A2A4A]">
        {(['overview', 'markers', 'trends'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-pixel text-[8px] px-4 py-3 transition-all uppercase ${
              activeTab === tab
                ? 'text-[#00FF88] border-b-2 border-[#00FF88]'
                : 'text-[#6868AA] hover:text-[#00FF88]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Radar chart */}
          <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
            <div className="font-pixel text-[8px] text-[#00FFFF] mb-4">HEALTH RADAR</div>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#2A2A4A" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6868AA', fontSize: 9, fontFamily: 'Share Tech Mono' }} />
                <Radar name="Health" dataKey="value" stroke="#00FF88" fill="#00FF88" fillOpacity={0.15}
                  strokeWidth={2} dot={{ fill: '#00FF88', r: 3 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Risks + Recommendations */}
          <div className="space-y-4">
            <div className="border border-[#FF0044]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#FF0044] mb-3 flex items-center gap-2">
                <AlertTriangle className="w-3 h-3" /> RISK FLAGS
              </div>
              {MOCK_REPORT.risks.map((r, i) => (
                <div key={i} className="flex items-start gap-2 mb-2">
                  <span className="text-[#FF0044] font-mono text-xs">▸</span>
                  <span className="font-mono text-xs text-[#C8C8FF]">{r}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#00FF88] mb-3 flex items-center gap-2">
                <CheckCircle className="w-3 h-3" /> RECOMMENDATIONS
              </div>
              {MOCK_REPORT.recommendations.map((r, i) => (
                <div key={i} className="flex items-start gap-2 mb-2">
                  <span className="text-[#00FF88] font-mono text-xs">✓</span>
                  <span className="font-mono text-xs text-[#C8C8FF]">{r}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#FFFF00]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#FFFF00] mb-3 flex items-center gap-2">
                <Info className="w-3 h-3" /> DEFICIENCIES
              </div>
              <div className="flex flex-wrap gap-2">
                {['Iron', 'Vitamin D', 'Vitamin B12'].map(d => (
                  <span key={d} className="font-pixel text-[7px] px-2 py-1 border border-[#FFFF00]/30 text-[#FFFF00] bg-[#FFFF00]/5">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'markers' && (
        <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
          <div className="font-pixel text-[8px] text-[#00FF88] mb-6">HEALTH MARKERS</div>
          <div className="space-y-5">
            {MOCK_REPORT.markers.map((m, i) => (
              <HealthBar key={i} {...m} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'trends' && (
        <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6">
          <div className="font-pixel text-[8px] text-[#00FFFF] mb-6">VITAL SCORE TREND</div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2A4A" />
              <XAxis dataKey="month" tick={{ fill: '#6868AA', fontSize: 9, fontFamily: 'Share Tech Mono' }} />
              <YAxis domain={[50, 100]} tick={{ fill: '#6868AA', fontSize: 9, fontFamily: 'Share Tech Mono' }} />
              <Tooltip
                contentStyle={{ background: '#1A1A2E', border: '1px solid #00FF88', fontFamily: 'Share Tech Mono', fontSize: 11, color: '#00FF88' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#00FF88"
                strokeWidth={2}
                dot={{ fill: '#00FF88', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#00FFFF' }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-4 grid grid-cols-3 gap-4">
            {[
              { label: 'Starting Score', value: '62', color: '#FF6600' },
              { label: 'Current Score', value: '74', color: '#00FF88' },
              { label: 'Improvement', value: '+12', color: '#00FFFF' },
            ].map(({ label, value, color }) => (
              <div key={label} className="text-center border border-[#2A2A4A] p-3">
                <div className="font-display font-black text-2xl" style={{ color }}>{value}</div>
                <div className="font-pixel text-[7px] text-[#6868AA] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
