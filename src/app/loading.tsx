export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#0A0A0F] flex items-center justify-center z-50">
      <div className="text-center">
        <div className="font-pixel text-[#00FF88] text-xs mb-6 animate-pulse" style={{ textShadow: '0 0 10px #00FF88' }}>
          VITALPATH AI
        </div>
        <div className="w-48 h-2 bg-[#1A1A2E] border border-[#2A2A4A] overflow-hidden mx-auto mb-4">
          <div
            className="h-full bg-[#00FF88]"
            style={{
              width: '60%',
              boxShadow: '0 0 8px #00FF88',
              animation: 'loading-bar 1.5s ease-in-out infinite',
              backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0px, transparent 1px, transparent 6px)',
            }}
          />
        </div>
        <div className="font-pixel text-[8px] text-[#6868AA]">LOADING...</div>
      </div>
      <style>{`
        @keyframes loading-bar {
          0% { width: 0%; margin-left: 0; }
          50% { width: 80%; margin-left: 0; }
          100% { width: 0%; margin-left: 100%; }
        }
      `}</style>
    </div>
  );
}
