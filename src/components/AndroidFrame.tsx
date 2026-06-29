import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, RotateCcw, Smartphone, Monitor } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBackPress?: () => void;
}

export default function AndroidFrame({ children, activeTab, setActiveTab, onBackPress }: AndroidFrameProps) {
  const [time, setTime] = useState('');
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTime(`${hours}:${minutes} ${ampm}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleHomePress = () => {
    setActiveTab('discover');
  };

  if (!isMobileFrame) {
    return (
      <div id="full-web-layout" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col transition-all duration-300">
        {/* Toggle Bar at the very top */}
        <div id="view-toggle-bar-full" className="bg-white border-b border-rose-100 py-2 px-4 flex justify-between items-center text-xs text-rose-500 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Sweet Souls Matrimony - Native App Simulation Mode available</span>
          </div>
          <button 
            id="btn-switch-to-mobile"
            onClick={() => setIsMobileFrame(true)}
            className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 hover:bg-rose-100 rounded-full cursor-pointer transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            Switch to Android App Shell
          </button>
        </div>
        <div className="flex-1 w-full flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div id="android-simulation-wrapper" className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-950 to-slate-950 flex flex-col items-center justify-center py-6 px-4 select-none">
      {/* Upper Information / Toggle controller */}
      <div id="android-frame-controls" className="mb-4 text-center max-w-sm w-full">
        <h1 className="text-xl font-semibold text-white tracking-wide flex items-center justify-center gap-2">
          <span>💖 Sweet Souls Matrimony</span>
        </h1>
        <p className="text-xs text-rose-200 mt-1">Premium Android Matrimony Application Mockup</p>
        
        <div className="mt-3 flex justify-center gap-2">
          <button 
            id="btn-switch-to-web"
            onClick={() => setIsMobileFrame(false)}
            className="flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full text-xs transition-colors cursor-pointer"
          >
            <Monitor className="w-3.5 h-3.5 text-rose-300" />
            Full Screen Web View
          </button>
        </div>
      </div>

      {/* Main Simulated Phone Shell */}
      <div 
        id="android-device-frame" 
        className="relative w-full max-w-[400px] h-[780px] bg-slate-950 rounded-[48px] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-[6px] border-slate-800/90 flex flex-col overflow-hidden"
      >
        {/* Front Camera Notch */}
        <div id="android-camera-notch" className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-950"></div>
          </div>
          <div className="w-8 h-1 bg-slate-900 rounded-full ml-4"></div>
        </div>

        {/* Phone Content Screen */}
        <div id="android-screen-content" className="relative flex-1 bg-white rounded-[32px] overflow-hidden flex flex-col border border-slate-900 shadow-inner">
          
          {/* Simulated Android Status Bar */}
          <div id="android-status-bar" className="h-8 bg-white border-b border-rose-50/50 px-5 flex items-center justify-between text-[11px] font-semibold text-rose-950 select-none z-40">
            <span id="android-status-time" className="font-medium">{time}</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5 text-rose-700" />
              <span className="text-[10px] uppercase font-bold text-rose-700 tracking-wider">5G</span>
              <Wifi className="w-3.5 h-3.5 text-rose-700" />
              <div className="flex items-center gap-0.5 ml-0.5">
                <span className="text-[9px] font-bold">96%</span>
                <Battery className="w-4 h-4 text-rose-700" />
              </div>
            </div>
          </div>

          {/* Actual Child Views rendered here */}
          <div id="android-app-view-body" className="flex-1 overflow-hidden flex flex-col bg-slate-50">
            {children}
          </div>

          {/* Simulated Android Software Softkeys Navigation Bar */}
          <div id="android-softkeys" className="h-10 bg-slate-950 flex items-center justify-around px-8 border-t border-slate-900 z-40">
            {/* Back Button */}
            <button 
              id="android-back-key"
              onClick={onBackPress || (() => {})} 
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white active:scale-95 transition-transform"
              title="Back"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Home Button */}
            <button 
              id="android-home-key"
              onClick={handleHomePress} 
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white active:scale-95 transition-transform"
              title="Home"
            >
              <div className="w-4 h-4 rounded-full border-2 border-current"></div>
            </button>

            {/* Recent Apps Button */}
            <button 
              id="android-recent-key"
              onClick={() => {}} 
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white active:scale-95 transition-transform"
              title="Recent Apps"
            >
              <div className="w-3.5 h-3.5 border-2 border-current rounded-xs"></div>
            </button>
          </div>

        </div>

        {/* Bottom Curved Corner Bezel Shadow */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-40 h-1 bg-slate-800/80 rounded-full"></div>
      </div>
    </div>
  );
}
