
import React, { useEffect, useState } from 'react';

interface Props {
  onReturn: () => void;
}

const RedirectionScreen: React.FC<Props> = ({ onReturn }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 0;
        return prev + 1;
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 relative bg-background-light overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
      
      <div className="w-full max-w-xs flex flex-col items-center z-10">
        {/* Animated Bridge */}
        <div className="flex items-center justify-between w-full mb-16 relative">
          <div className="size-20 bg-white rounded-3xl shadow-xl border border-slate-50 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl font-bold">checkroom</span>
          </div>
          
          <div className="flex-1 mx-4 relative">
            <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary shadow-glow transition-all duration-100 ease-linear" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div 
              className="absolute top-1/2 -translate-y-1/2 bg-white p-1 rounded-full border border-primary/20 shadow-sm transition-all duration-100"
              style={{ left: `calc(${progress}% - 12px)` }}
            >
              <span className="material-symbols-outlined text-primary text-[10px] font-black">arrow_forward</span>
            </div>
          </div>

          <div className="size-20 bg-white rounded-3xl shadow-xl border border-slate-50 flex items-center justify-center overflow-hidden p-3">
             <div 
              className="w-full h-full bg-center bg-contain bg-no-repeat"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDJzYJpxlNkqKCYHzy1i6dDFwxyb5l8eltGuQAhS6qgDiFMnU5Uufd3GCXEv-oMykx0F4n4IeYzNFanG-o0S1FRHwm2DYwQzI34-fuBgHIjx3grSSykaXTkHkLqtMMFNTopQXvz044zBvhrNft5G4IIYTDbyyBulGEIBZyo1rLer3nmU7Lg4tVt69nv6HPi1vFE2ZgkGjDzDdGKaLgdF4h5tU5Ufx1q9-3FyKBhxSiRtWP37b1zzvxQd-4QYIm7cfen2EeZh7MuiI')" }}
             ></div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Taking you to Zara...</h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">Please wait while we securely redirect you to the vendor's store to view this bundle.</p>
        </div>

        <div className="w-full mb-12">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connecting</span>
            <span className="text-[10px] font-black text-primary">{progress}%</span>
          </div>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-100 mb-20">
          <span className="material-symbols-outlined text-green-600 text-sm">lock</span>
          <span className="text-[10px] font-bold text-green-700">Secure Connection</span>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 px-6">
        <button onClick={onReturn} className="w-full h-14 bg-white border border-slate-200 rounded-2xl font-bold text-slate-900 shadow-sm active:scale-[0.98] transition-all">
          Return to App
        </button>
      </div>
    </div>
  );
};

export default RedirectionScreen;
