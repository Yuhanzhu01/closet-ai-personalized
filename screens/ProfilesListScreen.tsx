
import React from 'react';
import { MOCK_PROFILES } from '../constants.tsx';

interface Props {
  onBack: () => void;
  onAddProfile: () => void;
  onContinue?: () => void; 
}

const ProfilesListScreen: React.FC<Props> = ({ onBack, onAddProfile, onContinue }) => {
  const isPremium = false; // Mocking premium status

  return (
    <div className="flex-1 flex flex-col bg-background-light overflow-y-auto no-scrollbar relative min-h-screen">
      {/* Decorative top background */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>

      <header className="flex items-center justify-between px-6 py-6 sticky top-0 z-20 bg-background-light/80 backdrop-blur-xl border-b border-slate-100/50">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:shadow-md transition-all active:scale-90">
          <span className="material-symbols-outlined text-slate-800 text-[20px]">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-[900] tracking-tight text-slate-900">Profiles</h1>
        <button className="size-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:shadow-md transition-all">
          <span className="material-symbols-outlined text-slate-800 text-[22px]">settings</span>
        </button>
      </header>

      <main className="px-6 space-y-6 pt-6 pb-48 z-10">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[10px] font-[900] text-slate-400 uppercase tracking-[0.2em]">Active Members</h2>
          <span className="text-[9px] font-[800] text-primary bg-primary/10 px-2 py-0.5 rounded-full">{MOCK_PROFILES.length} Profiles</span>
        </div>
        
        <div className="space-y-4">
          {MOCK_PROFILES.map(profile => (
            <div key={profile.id} className="group relative flex items-center justify-between p-4 bg-white rounded-3xl shadow-soft border-2 border-transparent hover:border-primary/20 transition-all cursor-pointer">
              {profile.isDefault && (
                <div className="absolute -top-2 -right-1">
                  <span className="bg-primary text-white text-[8px] font-[900] px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-primary/30">Main</span>
                </div>
              )}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="size-16 rounded-2xl overflow-hidden bg-slate-50 border-2 border-slate-50 shadow-inner group-hover:scale-105 transition-transform duration-300">
                    <img src={profile.avatarUrl} className="w-full h-full object-cover" alt={profile.name} />
                  </div>
                  {profile.isDefault && (
                    <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5 border-2 border-white shadow-sm">
                      <span className="material-symbols-outlined text-white text-[10px] font-bold">check</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-base font-[800] text-slate-900">{profile.name}</h3>
                  <p className="text-slate-400 text-[11px] font-bold mt-0.5 tracking-tight">
                    {profile.heightCm} cm • {profile.weightKg} kg
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[9px] font-[800] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md uppercase tracking-tighter">{profile.heightFt}</span>
                    <span className="text-[9px] font-[800] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md uppercase tracking-tighter">{profile.weightLbs}</span>
                  </div>
                </div>
              </div>
              <button className="size-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-300 group-hover:text-primary group-hover:bg-primary/5 transition-all">
                <span className="material-symbols-outlined">edit</span>
              </button>
            </div>
          ))}

          {/* Locked Premium Add Profile Button */}
          <div className="relative group">
            <button 
              onClick={() => isPremium ? onAddProfile() : null}
              className={`w-full h-20 border-2 border-dashed rounded-3xl flex items-center justify-center gap-4 transition-all duration-300 ${isPremium ? 'border-primary/40 text-primary hover:bg-primary/5' : 'border-slate-200 bg-slate-50/50 grayscale pointer-events-none opacity-60'}`}
            >
              <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">{isPremium ? 'person_add' : 'lock'}</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-sm font-[800]">Create New Profile</span>
                {!isPremium && <span className="text-[10px] font-bold text-primary flex items-center gap-1 uppercase tracking-widest mt-0.5">Premium Only</span>}
              </div>
            </button>
            {!isPremium && (
              <div className="absolute top-4 right-4">
                <span className="material-symbols-outlined text-amber-500 text-[18px]">workspace_premium</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center p-8 border border-slate-200/50 rounded-[2.5rem] bg-white/40 text-center backdrop-blur-sm">
          <div className="bg-primary/10 p-4 rounded-[1.5rem] mb-4">
            <span className="material-symbols-outlined text-primary text-3xl">family_star</span>
          </div>
          <h4 className="text-slate-900 font-[800] mb-2">Household Sharing</h4>
          <p className="text-[11px] text-slate-500 font-medium px-4 leading-relaxed">
            Create profiles for family members to find their perfect fit. <br/>
            <button className="text-primary font-[800] mt-2 underline">Unlock Premium</button>
          </p>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light via-background-light to-transparent pt-12 z-30">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          {onContinue && (
            <button onClick={onContinue} className="w-full h-[64px] bg-primary text-white rounded-[1.5rem] font-[900] text-base flex items-center justify-center gap-3 shadow-[0_12px_24px_-8px_rgba(96,122,251,0.5)] active:scale-[0.98] transition-all hover:brightness-105">
              Confirm & Continue
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilesListScreen;
