"use client";

import StartScreen from './components/StartScreen';
import GameBoard from './components/GameBoard';
import Summary from './components/Summary';
import { useGameStore } from './store/useGameStore';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  const currentStep = useGameStore((state) => state.currentStep);

  return (
    <main className="min-h-screen bg-[#f7f9f2] text-slate-900 font-sans py-8 px-4 relative overflow-hidden">
      <Toaster position="top-center" />
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[32rem] h-[32rem] bg-amber-100 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {currentStep === 'START' && <StartScreen />}
        {currentStep === 'PLAYING' && <GameBoard />}
        {currentStep === 'SUMMARY' && <Summary />}
      </div>
    </main>
  );
}
