
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
  onSave: () => void;
}

const AvatarCustomizeScreen: React.FC<Props> = ({ onBack, onSave }) => {
  const [activeTab, setActiveTab] = useState('Hair');
  const [selectedScene, setSelectedScene] = useState('Studio');
  const [selections, setSelections] = useState({
    Hair: 'Style 1',
    Face: 'Vultus 1',
    Skin: 'Fair',
    Background: 'Studio'
  });

  const options = {
    Hair: ['Style 1', 'Style 2', 'Style 3', 'Style 4', 'Style 5', 'Style 6'],
    Face: ['Vultus 1', 'Vultus 2', 'Vultus 3', 'Vultus 4'],
    Skin: ['Fair', 'Natural', 'Tan', 'Deep'],
    Background: ['Studio', 'Beach', 'City', 'Cozy']
  };

  const scenes = [
    { name: 'Studio', icon: 'photo_camera' },
    { name: 'Beach', icon: 'beach_access' },
    { name: 'City', icon: 'location_city' },
    { name: 'Cozy', icon: 'home' },
  ];

  const handleSelect = (category: string, item: string) => {
    setSelections(prev => ({ ...prev, [category]: item }));
    if (category === 'Background') setSelectedScene(item);
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-screen overflow-hidden relative">
      {/* Visual Preview Area */}
      <div className="relative h-[44%] w-full bg-slate-50 flex items-center justify-center overflow-hidden">
        {/* Dynamic Background */}
        <div 
          className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-all duration-700 ease-in-out"
          style={{ 
            backgroundImage: selectedScene === 'Beach' 
              ? "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80')" 
              : selectedScene === 'City' 
              ? "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80')"
              : selectedScene === 'Cozy'
              ? "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80')"
              : "none",
            backgroundColor: selectedScene === 'Studio' ? '#f8fafc' : 'transparent'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white/80"></div>
        </div>

        {/* The Avatar Image */}
        <div className="relative z-10 h-full flex items-end justify-center pb-10">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiAas8RPAXtgR9DB0pIxRdYjHGVvhqy6AePy-FpeMDUEwC83XOIIcF_GjW1wIhAgpBC0KMXd7XJojf-2r0wgtpiH5YR7GRRJBFO2CC8ytluMJDU2nu_AXEi985-fJBVKX2Gq_v8F-U7vlfi54vaZT0sMvrHC7zTthhdOr8kyjTsy9w-b7ZqCmw9WsWgH7S9mf1cIkFRzKW7uMx2rzA8UJVz8e_uVAe2mpCVWIckc9SXpLAVanvdpuJSJu1FONF89fhK30E65iBVQY" 
            className="h-[85%] w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
            alt="My Avatar"
          />
        </div>

        {/* Top Actions */}
        <div className="absolute top-0 left-0 w-full flex items-center justify-between p-6 pt-12 z-20">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-slate-100">
            <span className="material-symbols-outlined text-slate-800 text-[18px]">arrow_back_ios_new</span>
          </button>
          <div className="bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/50 shadow-sm">
            <h2 className="text-slate-900 text-[9px] font-[950] uppercase tracking-[0.25em]">Avatar Studio</h2>
          </div>
          <button className="size-10 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-slate-100">
            <span className="material-symbols-outlined text-slate-800 text-[20px]">360</span>
          </button>
        </div>

        <div className="absolute bottom-6 left-0 w-full flex justify-center z-20 pointer-events-none">
          <div className="px-3 py-1 bg-black/10 rounded-full backdrop-blur-md border border-white/10 flex items-center gap-2">
            <span className="text-[8px] font-[900] text-slate-600 uppercase tracking-[0.2em]">Rotate to inspect</span>
          </div>
        </div>
      </div>

      {/* Controls Area */}
      <div className="flex-1 bg-white rounded-t-[2rem] shadow-[0_-15px_40px_rgba(0,0,0,0.04)] relative z-30 flex flex-col overflow-hidden -mt-4 border-t border-slate-50">
        <div className="flex px-6 pt-5 border-b border-slate-50 overflow-x-auto no-scrollbar">
          {['Hair', 'Face', 'Skin', 'Background'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 min-w-[70px] pb-3 text-[10px] font-[950] uppercase tracking-[0.15em] transition-all relative ${activeTab === tab ? 'text-primary' : 'text-slate-300'}`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"></div>}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-6 pb-24">
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid grid-cols-4 gap-4">
              {activeTab === 'Background' ? (
                scenes.map(scene => (
                  <button 
                    key={scene.name} 
                    onClick={() => handleSelect('Background', scene.name)}
                    className={`flex flex-col items-center gap-2 transition-all`}
                  >
                    <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${selections.Background === scene.name ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}>
                      <span className="material-symbols-outlined text-xl">{scene.icon}</span>
                    </div>
                    <span className={`text-[8px] font-[900] uppercase tracking-tighter ${selections.Background === scene.name ? 'text-slate-900' : 'text-slate-400'}`}>{scene.name}</span>
                  </button>
                ))
              ) : (
                options[activeTab as keyof typeof options].map((opt: string) => (
                  <button 
                    key={opt} 
                    onClick={() => handleSelect(activeTab, opt)}
                    className={`flex flex-col items-center gap-2 transition-all`}
                  >
                    <div className={`size-14 rounded-2xl border-2 transition-all overflow-hidden flex items-center justify-center ${selections[activeTab as keyof typeof selections] === opt ? 'border-primary bg-primary/5 shadow-sm' : 'border-slate-50 bg-slate-50'}`}>
                      <span className="material-symbols-outlined text-slate-300">
                        {activeTab === 'Hair' ? 'face_retouching_natural' : activeTab === 'Face' ? 'face' : 'palette'}
                      </span>
                    </div>
                    <span className={`text-[8px] font-[900] uppercase tracking-tighter truncate w-full text-center ${selections[activeTab as keyof typeof selections] === opt ? 'text-slate-900' : 'text-slate-400'}`}>{opt}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button and Nav Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-40">
        <div className="px-6 pb-4">
          <button onClick={onSave} className="w-full h-14 bg-primary text-white rounded-2xl font-[950] text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
            Save Avatar & Shop
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
        
        {/* Standard Navigation Bar from Image 4 */}
        <div className="bg-white border-t border-slate-100 px-8 py-3 flex justify-between items-center safe-area-pb">
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined text-[26px]">storefront</span>
            <span className="text-[10px] font-[700]">Shop</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>accessibility_new</span>
            <span className="text-[10px] font-[700]">Fitting</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined text-[26px]">favorite</span>
            <span className="text-[10px] font-[700]">Saved</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-symbols-outlined text-[26px]">person</span>
            <span className="text-[10px] font-[700]">Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvatarCustomizeScreen;
