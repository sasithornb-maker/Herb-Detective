import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { Search, Leaf, BookOpen, Play } from 'lucide-react';

export default function StartScreen() {
  const startGame = useGameStore((state) => state.startGame);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      {/* Icon Group */}
      <div className="relative mb-8">
        <div className="bg-emerald-100 p-6 rounded-full">
          <Leaf className="w-16 h-16 text-emerald-600" />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-amber-100 p-3 rounded-full shadow-md">
          <Search className="w-8 h-8 text-amber-600" />
        </div>
      </div>

      {/* Hero Text */}
      <h1 className="text-4xl font-bold text-emerald-900 mb-4 font-serif">
        Herb Detective
      </h1>
      <p className="text-lg text-emerald-700 mb-8 max-w-md font-serif italic">
        สวมบทนักสืบพฤกษศาสตร์ ไขปริศนาสมุนไพรไทย 
        จากคำใบ้และลักษณะเด่น พร้อมสะสมคะแนนความเป็นมืออาชีพ!
      </p>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 w-full max-w-2xl">
        <div className="bg-white/50 p-4 rounded-xl border border-emerald-100 backdrop-blur-sm">
          <BookOpen className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-emerald-800">10 สมุนไพรปริศนา</p>
        </div>
        <div className="bg-white/50 p-4 rounded-xl border border-emerald-100 backdrop-blur-sm">
          <Search className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-emerald-800">คำใบ้ 3 ระดับ</p>
        </div>
        <div className="bg-white/50 p-4 rounded-xl border border-emerald-100 backdrop-blur-sm">
          <Leaf className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-emerald-800">เรียนรู้สรรพคุณจริง</p>
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={startGame}
        className="group relative flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-full text-xl font-bold transition-all shadow-lg hover:shadow-emerald-200 active:scale-95"
      >
        <Play className="fill-current" />
        เริ่มการสืบสวน
      </button>

      <p className="mt-6 text-sm text-emerald-600/60 font-serif italic">
        *เหมาะสำหรับนักศึกษาและผู้สนใจสมุนไพรไทย
      </p>
    </div>
  );
}
