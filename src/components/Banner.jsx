import React from 'react';
import { Sparkles, Gamepad2, Trophy, Star } from 'lucide-react';

export default function Banner({ onExplore }) {
  return (
    <div className="relative rounded-3xl overflow-hidden mb-8 shadow-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-6 sm:p-10 border-4 border-white/40">
      {/* Background Floating Icons */}
      <div className="absolute top-4 left-6 text-4xl opacity-20 animate-float select-none">💻</div>
      <div className="absolute bottom-4 right-10 text-5xl opacity-20 animate-bounce-subtle select-none">🎮</div>
      <div className="absolute top-8 right-1/4 text-3xl opacity-25 animate-pulse-glow select-none">⭐</div>

      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-4 border border-white/30">
          <Sparkles className="w-4 h-4 text-yellow-300" /> Sân Chơi Tin Học Tương Tác Tiểu Học
        </div>

        <h1 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight mb-3 text-shadow">
          CÙNG EM HỌC TIN HỌC THẬT VUI! 🚀
        </h1>

        <p className="text-purple-100 text-base sm:text-lg font-semibold mb-6 leading-relaxed">
          Học tập chủ động qua các trò chơi luyện chuột, bong bóng gõ phím, nhận biết máy tính và thi đua tích điểm cùng bạn bè!
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={onExplore}
            className="px-7 py-3.5 bg-yellow-400 hover:bg-yellow-300 text-amber-950 font-black text-lg rounded-2xl shadow-xl transform hover:scale-105 transition flex items-center gap-2"
          >
            <Gamepad2 className="w-6 h-6" /> KHÁM PHÁ BÀI HỌC NGAY
          </button>
        </div>
      </div>
    </div>
  );
}
