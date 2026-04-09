import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Search, Lightbulb, ChevronRight, CheckCircle2, BookOpen, Leaf, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function GameBoard() {
  const { 
    questions, currentIndex, hintsUsed, useHint, 
    submitAnswer, isCorrect, nextQuestion, score 
  } = useGameStore();

  const currentHerb = questions[currentIndex];
  
  // Local states สำหรับฟอร์ม
  const [typedName, setTypedName] = useState('');
  const [selectedProp, setSelectedProp] = useState('');
  const [selectedPart, setSelectedPart] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAnswer(typedName, selectedProp, selectedPart);
  };

  const handleNext = () => {
    setTypedName('');
    setSelectedProp('');
    setSelectedPart('');
    nextQuestion();
  };

  if (!currentHerb) return null;

  return (
    <div className="max-w-2xl mx-auto w-full space-y-6 pb-10">
      {/* Header: Progress & Score */}
      <div className="flex justify-between items-end px-2">
        <div className="text-left">
          <p className="text-emerald-600 text-sm font-bold uppercase tracking-wider">Case #{currentIndex + 1}</p>
          <h2 className="text-2xl font-bold text-emerald-900 font-serif">
            {isCorrect ? 'คดีคลี่คลายแล้ว!' : 'กำลังสืบค้นข้อมูล...'}
          </h2>
        </div>
        <div className="bg-amber-100 px-4 py-1 rounded-full border border-amber-200">
          <span className="text-amber-700 font-bold">Score: {score}</span>
        </div>
      </div>

      {!isCorrect ? (
        <>
          {/* Detective Notebook / Hint Card */}
          <div className="bg-[#fdfcf0] border-2 border-emerald-100 rounded-3xl shadow-xl overflow-hidden">
            <div className="bg-emerald-600 px-6 py-3 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <Search size={18} />
                <span className="font-medium">เบาะแสจากพื้นที่</span>
              </div>
              <span className="text-xs bg-white/20 px-2 py-1 rounded">Level {hintsUsed}/3</span>
            </div>
            
            <div className="p-8 space-y-6">
              {/* Hint Level 1: Always Show */}
              <div className="flex gap-4">
                <div className="bg-emerald-100 h-8 w-8 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-emerald-700 font-bold text-sm">1</span>
                </div>
                <div>
                  <p className="text-emerald-600 text-xs font-bold uppercase mb-1">รสชาติ & กลิ่น</p>
                  <p className="text-emerald-900 text-lg leading-relaxed italic font-serif">"{currentHerb.hints.level1}"</p>
                </div>
              </div>

              {/* Hint Level 2 & 3: Conditional */}
              {hintsUsed >= 2 && (
                <div className="flex gap-4 animate-in fade-in slide-in-from-left-4">
                  <div className="bg-amber-100 h-8 w-8 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-amber-700 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <p className="text-amber-600 text-xs font-bold uppercase mb-1">ลักษณะเด่น</p>
                    <p className="text-emerald-900 text-lg">{currentHerb.hints.level2}</p>
                  </div>
                </div>
              )}

              {hintsUsed >= 3 && (
                <div className="flex gap-4 animate-in fade-in slide-in-from-left-4">
                  <div className="bg-red-100 h-8 w-8 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-red-700 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <p className="text-red-600 text-xs font-bold uppercase mb-1">อักษรนำ / คำใบ้พิเศษ</p>
                    <p className="text-emerald-900 text-lg font-bold border-b-2 border-dashed border-red-200 inline-block">
                      {currentHerb.hints.level3}
                    </p>
                  </div>
                </div>
              )}

              {/* Use Hint Button */}
              {hintsUsed < 3 && (
                <button 
                  onClick={useHint}
                  className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-emerald-200 rounded-xl text-emerald-600 hover:bg-emerald-50 transition-colors mt-4"
                >
                  <Lightbulb size={18} />
                  <span>ขอเบาะแสเพิ่ม (หักคะแนนบางส่วน)</span>
                </button>
              )}
            </div>
          </div>

          {/* Answer Form */}
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-lg border border-emerald-50 space-y-4">
            <div>
              <label className="block text-sm font-bold text-emerald-800 mb-2">1. ชื่อสมุนไพรนี้คืออะไร?</label>
              <input 
                required
                type="text"
                value={typedName}
                onChange={(e) => setTypedName(e.target.value)}
                placeholder="พิมพ์ชื่อสมุนไพร..."
                className="w-full p-3 rounded-xl border border-emerald-100 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-emerald-800 mb-2">2. สรรพคุณหลัก</label>
                <select 
                  required
                  value={selectedProp}
                  onChange={(e) => setSelectedProp(e.target.value)}
                  className="w-full p-3 rounded-xl border border-emerald-100 outline-none bg-white"
                >
                  <option value="">-- เลือกสรรพคุณ --</option>
                  <option value={currentHerb.properties}>{currentHerb.properties}</option>
                  <option value="แก้ปวดเมื่อย">แก้ปวดเมื่อย</option>
                  <option value="บำรุงหัวใจ">บำรุงหัวใจ</option>
                  <option value="แก้ท้องอืด ท้องเฟ้อ">แก้ท้องอืด ท้องเฟ้อ</option>
                  <option value="แก้ไข้ แก้เจ็บคอ">แก้ไข้ แก้เจ็บคอ</option>
                  <option value="แก้ช้ำใน ขับปัสสาวะ">แก้ช้ำใน ขับปัสสาวะ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-emerald-800 mb-2">3. ส่วนที่ใช้</label>
                <select 
                  required
                  value={selectedPart}
                  onChange={(e) => setSelectedPart(e.target.value)}
                  className="w-full p-3 rounded-xl border border-emerald-100 outline-none bg-white"
                >
                  <option value="">-- เลือกส่วนที่ใช้ --</option>
                  <option value="ใบ">ใบ</option>
                  <option value="ดอก">ดอก</option>
                  <option value="ราก">ราก</option>
                  <option value="เหง้า">เหง้า</option>
                  <option value="ผล">ผล</option>
                  <option value="วุ้นจากใบ">วุ้นจากใบ</option>
                  <option value={currentHerb.partUsed}>{currentHerb.partUsed}</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 shadow-md transition-all active:scale-95"
            >
              ส่งรายงานการสืบคดี
            </button>
            
            {isCorrect === false && (
              <p className="text-center text-red-500 font-bold animate-bounce">
                ❌ ข้อมูลยังไม่ถูกต้อง ลองตรวจสอบหลักฐานอีกครั้ง!
              </p>
            )}
          </form>
        </>
      ) : (
        /* Detailed Result Card when Correct */
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full"
        >
          <Card className="overflow-hidden border-2 border-green-200 shadow-2xl rounded-3xl">
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img 
                src={currentHerb.image} 
                alt={currentHerb.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Badge className="mb-2 bg-green-500 hover:bg-green-600 border-none">
                    {currentHerb.category}
                  </Badge>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold">{currentHerb.name}</h2>
                  <p className="text-lg italic opacity-90">{currentHerb.scientificName}</p>
                </motion.div>
              </div>
              <div className="absolute top-4 right-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                  className="bg-white/90 backdrop-blur p-3 rounded-full text-green-600 shadow-lg"
                >
                  <CheckCircle2 size={40} />
                </motion.div>
              </div>
            </div>

            <CardContent className="p-8 space-y-8 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold border-b border-emerald-100 pb-2">
                    <BookOpen size={20} />
                    <span>สรรพคุณทางยา</span>
                  </div>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {currentHerb.properties}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold border-b border-emerald-100 pb-2">
                    <Leaf size={20} />
                    <span>ส่วนที่ใช้ยา</span>
                  </div>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {currentHerb.partUsed}
                  </p>
                </div>
              </div>

              <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm uppercase tracking-widest text-emerald-600 font-bold">คะแนนปัจจุบัน</p>
                    <p className="text-4xl font-serif font-bold text-emerald-900">{score}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm uppercase tracking-widest text-emerald-600 font-bold">ความคืบหน้า</p>
                    <p className="text-4xl font-serif font-bold text-emerald-900">{currentIndex + 1}/{questions.length}</p>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardFooter className="p-8 pt-0 bg-white">
              <Button 
                onClick={handleNext} 
                className="w-full py-8 text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all bg-emerald-600 hover:bg-emerald-700"
              >
                {currentIndex + 1 === questions.length ? 'ดูสรุปผลคะแนน' : 'ทำคดีต่อไป'}
                <ArrowRight className="ml-2" />
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
