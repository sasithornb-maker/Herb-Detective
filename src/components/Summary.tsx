import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { Award, RefreshCw, Star, Trophy, ClipboardCheck } from 'lucide-react';

export default function Summary() {
  const { score, questions, resetGame } = useGameStore();

  // คำนวณระดับนักสืบตามคะแนน
  const getRank = () => {
    const maxScore = questions.length * 100;
    if (score >= maxScore * 0.9) return { title: "ปรมาจารย์พฤกษา", color: "text-amber-600", icon: <Trophy /> };
    if (score >= maxScore * 0.7) return { title: "นักสืบชำนาญการ", color: "text-emerald-600", icon: <Award /> };
    if (score >= maxScore * 0.5) return { title: "นักสืบฝึกหัด", color: "text-blue-600", icon: <Star /> };
    return { title: "ผู้ช่วยนักสืบ", color: "text-slate-500", icon: <ClipboardCheck /> };
  };

  const rank = getRank();

  return (
    <div className="max-w-md mx-auto w-full text-center space-y-8 py-10 animate-in zoom-in duration-500">
      {/* Celebration Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-emerald-900 font-serif">ปิดคดีสำเร็จ!</h2>
        <p className="text-emerald-600 italic font-serif">คุณได้รวบรวมข้อมูลสมุนไพรครบถ้วนแล้ว</p>
      </div>

      {/* Score Card */}
      <div className="bg-white rounded-3xl shadow-xl border-2 border-emerald-100 p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Award size={100} />
        </div>
        
        <p className="text-sm font-bold text-emerald-800 uppercase tracking-widest mb-2">คะแนนรวมทั้งหมด</p>
        <div className="text-6xl font-black text-emerald-600 mb-4">{score}</div>
        
        <div className={`flex items-center justify-center gap-2 text-xl font-bold ${rank.color}`}>
          {rank.icon}
          <span>ระดับ: {rank.title}</span>
        </div>
      </div>

      {/* Learning Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
          <p className="text-xs text-emerald-600 font-bold uppercase">จำนวนคดี</p>
          <p className="text-2xl font-bold text-emerald-900">{questions.length} ชนิด</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
          <p className="text-xs text-amber-600 font-bold uppercase">ความแม่นยำ</p>
          <p className="text-2xl font-bold text-amber-900">
            {questions.length > 0 ? Math.round((score / (questions.length * 100)) * 100) : 0}%
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 pt-4">
        <button
          onClick={resetGame}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg active:scale-95"
        >
          <RefreshCw size={20} />
          เริ่มการสืบสวนใหม่
        </button>
        
        <p className="text-sm text-emerald-600/60 font-serif italic">
          คำแนะนำ: ลองเล่นอีกครั้งโดยใช้คำใบ้ให้น้อยลงเพื่อระดับที่สูงขึ้น!
        </p>
      </div>
    </div>
  );
}
