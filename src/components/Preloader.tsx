import { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-[#151515] flex flex-col items-center justify-center transition-all duration-600 ${
        progress >= 100 ? 'opacity-0 scale-110' : 'opacity-100'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Orbital Spinner */}
      <div className="relative w-32 h-32 mb-8">
        {/* Outer Ring */}
        <div 
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#FF9F0D]"
          style={{ animation: 'spin 2s linear infinite' }}
        />
        {/* Middle Ring */}
        <div 
          className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#FFCF83]"
          style={{ animation: 'spin 3s linear infinite reverse' }}
        />
        {/* Inner Ring */}
        <div 
          className="absolute inset-4 rounded-full border-2 border-transparent border-t-white/30"
          style={{ animation: 'spin 4s linear infinite' }}
        />
        {/* Center Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <TrendingUp className="w-10 h-10 text-[#FF9F0D]" />
        </div>
      </div>

      {/* Brand Name */}
      <h2 className="text-2xl font-semibold text-white mb-2">
        Invest<span className="text-[#FF9F0D]">Hub</span>
      </h2>
      <p className="text-[#959595] text-sm mb-8">Loading your investment platform...</p>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-[#3D3D3D] rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#FF9F0D] to-[#FFCF83] rounded-full transition-all duration-300"
          style={{ 
            width: `${Math.min(progress, 100)}%`,
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        />
      </div>

      {/* Progress Percentage */}
      <p className="text-[#FF9F0D] text-sm mt-3 font-mono">
        {Math.min(Math.round(progress), 100)}%
      </p>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
