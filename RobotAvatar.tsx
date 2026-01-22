
import React, { useEffect, useState, useRef } from 'react';

interface RobotAvatarProps {
  isSpeaking: boolean;
  isListening: boolean;
}

const RobotAvatar: React.FC<RobotAvatarProps> = ({ isSpeaking, isListening }) => {
  const [waveHeight, setWaveHeight] = useState<number[]>(new Array(12).fill(4));
  
  useEffect(() => {
    let animationFrame: number;
    const animate = () => {
      if (isSpeaking || isListening) {
        setWaveHeight(prev => prev.map(() => 4 + Math.random() * (isSpeaking ? 40 : 20)));
      } else {
        setWaveHeight(new Array(12).fill(4));
      }
      animationFrame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, [isSpeaking, isListening]);

  return (
    <div className="relative flex items-center justify-center w-80 h-80">
      {/* Outer Glow & Rotating Rings */}
      <div className={`absolute inset-0 rounded-full border border-indigo-500/20 transition-all duration-1000 ${isSpeaking || isListening ? 'scale-110 opacity-100' : 'scale-100 opacity-30'}`} />
      <div className={`absolute inset-4 rounded-full border border-dashed border-indigo-400/30 animate-[spin_10s_linear_infinite] ${isSpeaking || isListening ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute inset-8 rounded-full border border-indigo-500/10 animate-[spin_15s_linear_infinite_reverse] ${isSpeaking || isListening ? 'opacity-100' : 'opacity-0'}`} />

      {/* Main Robot Body (Glassmorphism) */}
      <div className="relative z-10 w-48 h-56 bg-gradient-to-b from-slate-800/80 to-slate-900/90 rounded-[60px] border-2 border-indigo-400/50 backdrop-blur-2xl shadow-[0_0_50px_rgba(79,70,229,0.2)] flex flex-col items-center justify-center overflow-hidden">
        
        {/* Internal Glow */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent transition-opacity duration-500 ${isSpeaking || isListening ? 'opacity-100' : 'opacity-0'}`} />

        {/* Expressive Eyes Section */}
        <div className="flex gap-10 mt-12 mb-8 relative">
          {/* Eye 1 */}
          <div className="relative w-10 h-10">
             <div className={`absolute inset-0 bg-indigo-500/20 rounded-full blur-md transition-transform duration-300 ${isSpeaking ? 'scale-150' : 'scale-100'}`} />
             <div className={`relative w-10 h-10 bg-slate-950 rounded-full border-2 border-indigo-400/30 overflow-hidden flex items-center justify-center`}>
                <div className={`w-4 h-4 rounded-full transition-all duration-300 ${isListening ? 'bg-emerald-400 shadow-[0_0_15px_#34d399]' : isSpeaking ? 'bg-indigo-400 shadow-[0_0_15px_#818cf8]' : 'bg-slate-700'} ${isSpeaking ? 'scale-125' : 'scale-100'}`} />
             </div>
             {/* Eyelid (Blink effect) */}
             <div className="absolute top-0 left-0 w-full h-full bg-slate-800 transition-all duration-100 animate-[blink_4s_infinite]" />
          </div>

          {/* Eye 2 */}
          <div className="relative w-10 h-10">
             <div className={`absolute inset-0 bg-indigo-500/20 rounded-full blur-md transition-transform duration-300 ${isSpeaking ? 'scale-150' : 'scale-100'}`} />
             <div className={`relative w-10 h-10 bg-slate-950 rounded-full border-2 border-indigo-400/30 overflow-hidden flex items-center justify-center`}>
                <div className={`w-4 h-4 rounded-full transition-all duration-300 ${isListening ? 'bg-emerald-400 shadow-[0_0_15px_#34d399]' : isSpeaking ? 'bg-indigo-400 shadow-[0_0_15px_#818cf8]' : 'bg-slate-700'} ${isSpeaking ? 'scale-125' : 'scale-100'}`} />
             </div>
             {/* Eyelid */}
             <div className="absolute top-0 left-0 w-full h-full bg-slate-800 transition-all duration-100 animate-[blink_4s_infinite]" />
          </div>
        </div>

        {/* Audio Visualizer Mouth */}
        <div className="flex items-center justify-center gap-1.5 h-16 w-full px-6">
          {waveHeight.map((h, i) => (
            <div 
              key={i}
              className={`w-1 rounded-full transition-all duration-75 ${isSpeaking ? 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]' : isListening ? 'bg-emerald-400' : 'bg-slate-700'}`}
              style={{ 
                height: `${h}px`,
                opacity: isSpeaking || isListening ? 1 : 0.3
              }}
            />
          ))}
        </div>

        {/* Processing Indicator */}
        <div className="mt-auto mb-6 flex gap-1">
          <div className={`w-1.5 h-1.5 rounded-full ${isListening ? 'bg-emerald-400 animate-pulse' : 'bg-slate-700'}`} />
          <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`} />
          <div className={`w-1.5 h-1.5 rounded-full bg-slate-700`} />
        </div>
      </div>

      {/* Floating Particles Around */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isSpeaking || isListening ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute top-10 left-10 w-2 h-2 bg-indigo-400 rounded-full animate-ping opacity-50" />
        <div className="absolute bottom-10 right-10 w-3 h-3 bg-emerald-400 rounded-full animate-pulse opacity-40" />
        <div className="absolute top-1/2 -right-4 w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce opacity-60" />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes blink {
          0%, 96%, 100% { height: 0%; }
          98% { height: 100%; }
        }
      `}} />
    </div>
  );
};

export default RobotAvatar;
