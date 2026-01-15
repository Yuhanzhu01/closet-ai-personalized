import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

interface Props {
  onBack: () => void;
  onContinue: () => void;
}

const OnboardingScreen: React.FC<Props> = ({ onBack, onContinue }) => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [selectedShape, setSelectedShape] = useState('Rectangle');
  const [gender, setGender] = useState('Female');
  const [standardSize, setStandardSize] = useState('M');
  const [isScanning, setIsScanning] = useState(false);
  const [measurements, setMeasurements] = useState({
    chest: '88',
    waist: '66',
    hips: '92',
    inseam: '78'
  });
  const [loading, setLoading] = useState(false);

  const bodyShapes = [
    { label: 'Hourglass', icon: 'hourglass_empty' },
    { label: 'Pear', icon: 'humidity_low' },
    { label: 'Apple', icon: 'circle' },
    { label: 'Rectangle', icon: 'crop_portrait' },
    { label: 'Inverted', icon: 'change_history' },
    { label: 'Athletic', icon: 'fitness_center' },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate scan
    setTimeout(() => {
      setIsScanning(false);
      alert("Body Scan Complete! Measurements calibrated.");
    }, 3000);
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("No user found");

      // Update Gender in Profiles
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ gender })
        .eq('id', user.id);

      if (profileError) throw profileError;

      // Insert Body Profile
      const { error: bodyError } = await supabase
        .from('body_profiles')
        .insert({
          user_id: user.id,
          name: 'Main Profile',
          body_shape: selectedShape,
          chest_cm: parseFloat(measurements.chest),
          waist_cm: parseFloat(measurements.waist),
          hips_cm: parseFloat(measurements.hips),
          inseam_cm: parseFloat(measurements.inseam),
          is_default: true
        });

      if (bodyError) throw bodyError;

      onContinue();
    } catch (error: any) {
      alert('Error saving profile: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-y-auto no-scrollbar relative min-h-screen">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] -mr-40 -mt-20 pointer-events-none"></div>

      <header className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-xl z-20">
        <button onClick={onBack} className="size-11 flex items-center justify-center rounded-full bg-slate-50 hover:bg-slate-100 transition-colors">
          <span className="material-symbols-outlined text-slate-900 text-[20px]">arrow_back_ios_new</span>
        </button>
        <h2 className="text-xs font-[900] uppercase tracking-[0.25em] text-slate-400">Profile Creator</h2>
        <div className="size-11"></div>
      </header>

      <main className="px-6 space-y-10 flex-1 pb-16 pt-4">
        <div className="space-y-3">
          <h1 className="text-4xl font-[900] text-slate-900 tracking-tight leading-[1.1]">Body Scan</h1>
          <p className="text-slate-500 text-[14px] font-medium leading-relaxed max-w-[280px]">
            Details used to generate your unique 3D avatar for real-time fitting.
          </p>
        </div>

        {/* Identity Section */}
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-[900] text-slate-400 uppercase tracking-widest px-1">Gender</label>
            <div className="grid grid-cols-3 gap-3">
              {['Female', 'Male', 'Other'].map(g => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`h-14 rounded-2xl border-2 font-[800] text-[13px] transition-all duration-300 ${gender === g ? 'bg-primary/5 border-primary text-primary shadow-sm scale-[1.02]' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Body Shape Section */}
        <div className="space-y-5">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] font-[900] text-slate-400 uppercase tracking-widest">Body Physique</label>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {bodyShapes.map(shape => (
              <button
                key={shape.label}
                onClick={() => setSelectedShape(shape.label)}
                className={`h-28 rounded-[2rem] border-2 flex flex-col items-center justify-center gap-3 transition-all duration-300 ${selectedShape === shape.label ? 'bg-primary/5 border-primary text-primary shadow-lg shadow-primary/10 scale-[1.02]' : 'bg-white border-slate-100 text-slate-300 hover:border-slate-200'}`}
              >
                <div className={`size-12 rounded-2xl flex items-center justify-center transition-colors ${selectedShape === shape.label ? 'bg-primary/10' : 'bg-slate-50'}`}>
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: selectedShape === shape.label ? "'FILL' 1" : "'FILL' 0" }}>{shape.icon}</span>
                </div>
                <span className="text-[10px] font-[900] tracking-tight uppercase">{shape.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Advanced Details Section - Refitted Size Buttons & Inputs */}
        <div className="space-y-8 pt-8 pb-12 border-t border-slate-100">
          <div className="flex items-center justify-between px-1">
            <div className="flex flex-col gap-1">
              <h3 className="text-[10px] font-[950] text-slate-900 uppercase tracking-[0.2em]">Advanced Calibration</h3>
              <p className="text-[9px] text-slate-400 font-bold">Refine your 3D fit for better accuracy</p>
            </div>
            <span className="text-[9px] font-[900] text-slate-300 bg-slate-50 px-2 py-1 rounded-md uppercase border border-slate-100">Optional</span>
          </div>

          {/* Camera Scan Trigger - NEW FEATURE */}
          <div className="px-1">
            <button
              onClick={handleStartScan}
              className={`w-full group relative h-24 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-blue-700 p-0.5 shadow-xl shadow-primary/20 active:scale-95 transition-all ${isScanning ? 'animate-pulse' : ''}`}
            >
              <div className="w-full h-full bg-slate-900/10 rounded-[1.9rem] flex items-center px-6 gap-4">
                <div className="size-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-3xl">{isScanning ? 'sync' : 'camera_enhance'}</span>
                </div>
                <div className="text-left">
                  <p className="text-white font-[950] text-base leading-tight">
                    {isScanning ? 'Scanning Body...' : 'AI Body Scan'}
                  </p>
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-1">
                    Use Camera for precision
                  </p>
                </div>
                <span className="material-symbols-outlined text-white/50 ml-auto">chevron_right</span>
              </div>
              {isScanning && <div className="absolute inset-0 bg-white/10 animate-scan-line"></div>}
            </button>
          </div>

          {/* Standard Size Buttons */}
          <div className="space-y-3">
            <label className="text-[10px] font-[900] text-slate-400 uppercase tracking-widest px-1">Preferred Base Size</label>
            <div className="flex justify-between bg-slate-50 p-1.5 rounded-[1.5rem] border border-slate-100">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setStandardSize(size)}
                  className={`size-12 rounded-2xl text-[11px] font-[950] transition-all duration-300 ${standardSize === size ? 'bg-white text-primary shadow-md shadow-primary/10 border border-primary/10 scale-105' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Measurement Grid */}
          <div className="grid grid-cols-2 gap-3.5">
            {[
              { label: 'Chest', icon: 'person', key: 'chest' },
              { label: 'Waist', icon: 'line_weight', key: 'waist' },
              { label: 'Hips', icon: 'accessibility', key: 'hips' },
              { label: 'Inseam', icon: 'straighten', key: 'inseam' }
            ].map((m) => (
              <div key={m.label} className="group flex flex-col gap-2 p-4 rounded-[1.75rem] border border-slate-100 bg-slate-50/30 hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="size-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-slate-400 text-[18px] group-hover:text-primary transition-colors">{m.icon}</span>
                  </div>
                  <span className="text-[9px] font-[950] text-slate-300 uppercase">cm</span>
                </div>
                <div className="mt-1">
                  <p className="text-[9px] font-[900] text-slate-400 uppercase tracking-tighter mb-1">{m.label}</p>
                  <input
                    className="w-full bg-transparent border-none p-0 text-base font-[950] text-slate-900 focus:ring-0 placeholder:text-slate-200"
                    type="number"
                    value={measurements[m.key as keyof typeof measurements]}
                    onChange={(e) => setMeasurements({ ...measurements, [m.key]: e.target.value })}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="p-6 bg-white/95 backdrop-blur-xl sticky bottom-0 border-t border-slate-100/50 z-30 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
        <button
          onClick={handleSaveProfile}
          disabled={loading}
          className="w-full h-[64px] bg-gradient-to-r from-primary to-blue-600 text-white rounded-[1.5rem] font-[900] text-base flex items-center justify-center gap-3 shadow-[0_12px_24px_-8px_rgba(96,122,251,0.5)] active:scale-[0.98] transition-all hover:brightness-105 disabled:opacity-50"
        >
          {loading ? 'Saving Profile...' : 'Generate 3D Avatar'}
          {!loading && <span className="material-symbols-outlined text-[20px]">auto_awesome</span>}
        </button>
      </div>

      <style>{`
        @keyframes scan-line {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        .animate-scan-line {
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.4), transparent);
          height: 50%;
          animation: scan-line 2s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default OnboardingScreen;
