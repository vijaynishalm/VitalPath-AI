import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] cyber-grid flex items-center justify-center text-center px-4">
      <div>
        <div className="font-pixel text-[80px] text-[#FF0044] mb-4 leading-none"
          style={{ textShadow: '0 0 30px #FF0044, 4px 4px 0 #AA0000' }}>
          404
        </div>
        <div className="font-pixel text-sm text-[#FFFF00] mb-4 neon-text-yellow">GAME OVER</div>
        <p className="font-mono text-[#6868AA] mb-8 max-w-md mx-auto">
          This page has been lost in the health matrix.<br />
          The level you&apos;re looking for doesn&apos;t exist.
        </p>
        <div className="font-pixel text-xs text-[#6868AA] mb-8 animate-blink">INSERT COIN TO CONTINUE</div>
        <Link href="/">
          <button className="btn-retro-filled font-pixel text-[10px] py-3 px-8">
            ← BACK TO START
          </button>
        </Link>
      </div>
    </div>
  );
}
