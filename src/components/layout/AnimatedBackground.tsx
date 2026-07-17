import { useEffect, useState } from 'react';

export default function AnimatedBackground() {
  const [stalks, setStalks] = useState<number[]>([]);

  useEffect(() => {
    // Generate crops based on an approximate screen width logic
    const numStalks = Math.floor(window.innerWidth / 15);
    setStalks(Array.from({ length: numStalks }, (_, i) => i));
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-gradient-to-b from-blue-200 via-green-100 to-background dark:from-slate-900 dark:via-green-900 dark:to-background transition-colors duration-500">
      
      {/* Sun */}
      <div className="absolute top-[10%] right-[15%] w-[100px] h-[100px] rounded-full bg-[#ffd666] shadow-[0_0_40px_#ffb938,0_0_100px_#ffb938] animate-pulse-slow dark:bg-slate-200 dark:shadow-[0_0_40px_#fff]">
        <div className="absolute -top-[30px] -left-[30px] -right-[30px] -bottom-[30px] rounded-full animate-spin-slow dark:hidden" style={{ background: 'repeating-conic-gradient(from 0deg, transparent 0deg 30deg, rgba(255, 214, 102, 0.4) 30deg 60deg)' }} />
      </div>

      {/* Clouds */}
      <div className="absolute bg-white/80 dark:bg-slate-400/30 rounded-full w-[120px] h-[40px] opacity-80 animate-drift top-[15%]">
        <div className="absolute bg-white/80 dark:bg-slate-400/30 rounded-full w-[60px] h-[60px] -top-[30px] left-[15px]" />
        <div className="absolute bg-white/80 dark:bg-slate-400/30 rounded-full w-[40px] h-[40px] -top-[15px] right-[20px]" />
      </div>
      <div className="absolute bg-white/60 dark:bg-slate-400/20 rounded-full w-[180px] h-[60px] opacity-60 animate-drift top-[25%] scale-80" style={{ animationDelay: '-20s', animationDuration: '60s' }}>
        <div className="absolute bg-white/80 dark:bg-slate-400/30 rounded-full w-[80px] h-[80px] -top-[40px] left-[25px]" />
        <div className="absolute bg-white/80 dark:bg-slate-400/30 rounded-full w-[60px] h-[60px] -top-[20px] right-[25px]" />
      </div>
      <div className="absolute bg-white/70 dark:bg-slate-400/25 rounded-full w-[100px] h-[35px] opacity-70 animate-drift top-[10%] scale-60" style={{ animationDelay: '-10s', animationDuration: '30s' }}>
        <div className="absolute bg-white/80 dark:bg-slate-400/30 rounded-full w-[50px] h-[50px] -top-[25px] left-[15px]" />
      </div>

      {/* Birds */}
      {[
        { top: '20%', dur: '25s', delay: '0s' },
        { top: '22%', dur: '28s', delay: '-5s' },
        { top: '18%', dur: '22s', delay: '-10s' },
        { top: '25%', dur: '30s', delay: '-15s' },
      ].map((bird, idx) => (
        <div key={idx} className="absolute w-[20px] h-[10px] animate-fly text-gray-700 dark:text-gray-300" style={{ top: bird.top, animationDuration: bird.dur, animationDelay: bird.delay }}>
          <svg viewBox="0 0 24 12" className="w-full h-full fill-none stroke-current stroke-2 object-visible overflow-visible">
            <path d="M2 6 Q 6 2 12 6 Q 18 2 22 6" className="animate-flap [transform-origin:center]" />
          </svg>
        </div>
      ))}

      {/* Hills */}
      <div className="absolute bottom-[12%] -left-[25vw] w-[150vw] h-[40vh] bg-green-600/30 dark:bg-green-800/20 rounded-t-[50%]" />
      <div className="absolute bottom-[5%] -left-[10vw] w-[150vw] h-[30vh] bg-green-700/40 dark:bg-green-900/30 rounded-t-[50%]" />
      <div className="absolute -bottom-[5%] -left-[20vw] w-[150vw] h-[25vh] bg-green-800/50 dark:bg-green-950/50 rounded-t-[50%]" />

      {/* Farmer Walking */}
      <div className="absolute bottom-[40px] w-full h-[100px] z-10 pointer-events-none">
        <div className="absolute left-0 bottom-0 w-[50px] h-[90px] animate-walk">
          <svg viewBox="0 0 50 90" fill="none" stroke="#2c3e2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="dark:stroke-slate-300">
            <circle cx="25" cy="15" r="8" fill="#e8b84b" stroke="none"/>
            <path d="M15 15 Q 25 5 35 15 Q 25 10 15 15" fill="#d4a017" stroke="none"/>
            <line x1="25" y1="23" x2="25" y2="50"/>
            <path d="M25 30 L 15 45 L 5 40"/>
            <path d="M25 30 L 35 45 L 45 40"/>
            <line x1="45" y1="20" x2="5" y2="60" stroke="#8b5a2b" strokeWidth="3"/>
            <path d="M5 60 L 0 65 L 10 70 Z" fill="#576d5b" stroke="none"/>
            <path d="M25 50 L 18 70 L 22 70 L 25 60 L 28 70 L 32 70 Z" fill="#faf6ee" stroke="currentColor"/>
            <line x1="20" y1="70" x2="16" y2="85"/>
            <line x1="30" y1="70" x2="34" y2="85"/>
          </svg>
        </div>
      </div>

      {/* Crop Stalks */}
      <div className="absolute bottom-0 left-0 w-full h-[80px] flex justify-around items-end overflow-hidden">
        {stalks.map((i) => {
          const isEven = i % 2 === 0;
          const isThird = i % 3 === 0;
          const height = Math.random() * 40 + 40;
          const delay = -(Math.random() * 5);
          
          let duration = 3;
          let bgColor = 'bg-[#6b8e23] dark:bg-green-600';
          let leafColor = 'bg-[#8bba25] dark:bg-green-500';
          
          if (isEven) {
            duration = 3.5;
            bgColor = 'bg-[#556b2f] dark:bg-green-800';
            leafColor = 'bg-[#6b8e23] dark:bg-green-700';
          } else if (isThird) {
            duration = 2.5;
            bgColor = 'bg-[#8fbc8f] dark:bg-green-400';
            leafColor = 'bg-[#8fbc8f] dark:bg-green-300';
          }

          return (
            <div 
              key={i} 
              className={`w-1 rounded-t-sm origin-bottom animate-sway relative ${bgColor}`}
              style={{ height: `${height}px`, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
            >
              <div 
                className={`absolute top-2 -left-1.5 w-2.5 h-5 rounded-tl-full rounded-br-full -rotate-30 ${leafColor}`} 
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
