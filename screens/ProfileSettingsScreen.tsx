import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

interface Props {
  onBack: () => void;
  onNavigateProfiles: () => void;
  onNavigateScan: () => void;
  onLogout: () => void;
}

const ProfileSettingsScreen: React.FC<Props> = ({ onBack, onNavigateProfiles, onNavigateScan, onLogout }) => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // Fetch basic profile
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (error) throw error;
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative overflow-y-auto no-scrollbar pb-24">
      <header className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-slate-50/80 backdrop-blur-md z-20">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-100">
          <span className="material-symbols-outlined text-slate-600">arrow_back_ios_new</span>
        </button>
        <h2 className="text-sm font-[950] tracking-widest uppercase text-slate-400">Settings</h2>
        <div className="size-10"></div>
      </header>

      <main className="px-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center text-center">
          <div className="size-24 rounded-full bg-slate-100 mb-4 overflow-hidden border-4 border-white shadow-lg">
            <img src={profile?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuAcvL6OJRPkbLZQkeuNS_z3xrs_rJFTbf1MSlkFvKSho0Zk7fKd7I0qaMsq4TlBBGAdSAZbECzyYOEfngK4gkd4x_DeVw3PctbcY0feni01ACHO6SFB92VsyfMq6toDHnMeoAcZ1p6JhNAqrWKIEON1zLO6lpTHk-O8lCmOvddXdD2EZcdPHbb3NRJtSQGwXrWGzmR3DFx8W08LYoVmFJiO9bhiAHhLyk1lGaS4wpEFQ20-NPA_zoUB-rAGADt1h2WgPn68eR0b8t4"} className="w-full h-full object-cover" alt="Profile" />
          </div>
          <h1 className="text-xl font-[950] text-slate-900 mb-1">{profile?.full_name || 'Fashionista'}</h1>
          <p className="text-xs font-bold text-slate-400 mb-4">{profile?.email || 'user@example.com'}</p>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-[950] uppercase tracking-wider">Premium Member</span>
          </div>
        </div>

        {/* Settings Groups */}
        <div className="space-y-4">
          <h3 className="text-xs font-[950] text-slate-400 uppercase tracking-widest pl-2">My Data</h3>
          <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
            <button
              onClick={onNavigateScan}
              className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors border-b border-slate-50"
            >
              <div className="size-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <span className="material-symbols-outlined">accessibility_new</span>
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-sm font-[950] text-slate-900">Body Measurements</h4>
                <p className="text-[10px] font-bold text-slate-400">Re-scan or edit details</p>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
            <button className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
              <div className="size-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <span className="material-symbols-outlined">checkroom</span>
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-sm font-[950] text-slate-900">Style Preferences</h4>
                <p className="text-[10px] font-bold text-slate-400">Manage favorite brands</p>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-[950] text-slate-400 uppercase tracking-widest pl-2">Account</h3>
          <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
            <button className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors border-b border-slate-50">
              <div className="size-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                <span className="material-symbols-outlined">shopping_bag</span>
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-sm font-[950] text-slate-900">Orders</h4>
                <p className="text-[10px] font-bold text-slate-400">Track & return</p>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </button>
            <button
              onClick={handleSignOut}
              className="w-full p-4 flex items-center gap-4 hover:bg-red-50 transition-colors group"
            >
              <div className="size-10 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                <span className="material-symbols-outlined">logout</span>
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-sm font-[950] text-slate-900 group-hover:text-red-600">Sign Out</h4>
                <p className="text-[10px] font-bold text-slate-400 group-hover:text-red-400">Log out of your account</p>
              </div>
            </button>
          </div>
        </div>

        <p className="text-center text-[10px] font-bold text-slate-300 py-4">Version 2.0.1 • V-Dress Inc.</p>
      </main>
    </div>
  );
};

export default ProfileSettingsScreen;
