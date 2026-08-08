import React, { useState } from 'react';
import { BookOpen, Play, CheckCircle2, ChevronRight, ChevronLeft, Gamepad2, HelpCircle } from 'lucide-react';
import { sound } from '../utils/sound';

export default function LessonsView({ lessons, onStartGame, onStartQuiz }) {
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]);
  const [slideIndex, setSlideIndex] = useState(0);

  const handleSelectLesson = (lesson) => {
    sound.playClick();
    setSelectedLesson(lesson);
    setSlideIndex(0);
  };

  const handleNextSlide = () => {
    sound.playClick();
    if (slideIndex + 1 < selectedLesson.slides.length) {
      setSlideIndex((prev) => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    sound.playClick();
    if (slideIndex > 0) {
      setSlideIndex((prev) => prev - 1);
    }
  };

  const currentSlide = selectedLesson.slides[slideIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cột Trái: Danh Sách Các Bài Học */}
      <div className="glass-card rounded-3xl p-5 border-2 border-indigo-200 flex flex-col gap-3">
        <h2 className="text-xl font-black text-indigo-900 flex items-center gap-2 border-b border-indigo-100 pb-3">
          <BookOpen className="w-6 h-6 text-indigo-600" /> Danh Sách Bài Học
        </h2>

        <div className="flex flex-col gap-3">
          {lessons.map((ls) => {
            const isSelected = selectedLesson.id === ls.id;
            return (
              <div
                key={ls.id}
                onClick={() => handleSelectLesson(ls)}
                className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 border-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-500 shadow-lg scale-[1.02]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 bg-white/20 rounded-2xl shrink-0">{ls.icon}</span>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base leading-snug">{ls.title}</h3>
                    <p className={`text-xs mt-1 line-clamp-2 ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>
                      {ls.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cột Phải (2/3): Màn Hình Hiển Thị Bài Giảng Điện Tử & Luyện Tập */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Màn Hình Slide Điện Tử */}
        <div className="glass-card rounded-3xl p-6 border-4 border-indigo-300 relative overflow-hidden shadow-xl flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between border-b border-indigo-100 pb-3 mb-4">
              <span className="text-xs font-black uppercase text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full">
                Màn Hình Bài Giảng Điện Tử
              </span>
              <span className="text-xs font-bold text-slate-500">
                Trang {slideIndex + 1} / {selectedLesson.slides.length}
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 my-4">
              <div className="text-7xl p-6 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl border border-indigo-200 shadow-inner animate-bounce-subtle shrink-0">
                {currentSlide.imageIcon || selectedLesson.icon}
              </div>
              <div>
                <h3 className="text-2xl font-black text-indigo-950 mb-3">{currentSlide.title}</h3>
                <p className="text-slate-700 font-semibold leading-relaxed whitespace-pre-line text-base">
                  {currentSlide.content}
                </p>
              </div>
            </div>
          </div>

          {/* Thanh Điều Hướng Slide */}
          <div className="flex items-center justify-between border-t border-indigo-100 pt-4 mt-4">
            <button
              disabled={slideIndex === 0}
              onClick={handlePrevSlide}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-30 disabled:cursor-not-allowed text-slate-700 font-bold rounded-xl flex items-center gap-1 transition text-sm"
            >
              <ChevronLeft className="w-4 h-4" /> Trang Trước
            </button>
            <button
              disabled={slideIndex + 1 === selectedLesson.slides.length}
              onClick={handleNextSlide}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold rounded-xl flex items-center gap-1 transition text-sm"
            >
              Trang Sau <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Khối Hoạt Động Tiếp Theo (Luyện Tập / Trắc Nghiệm) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-5 text-white shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-100 text-xs font-black uppercase tracking-wider mb-1">
                <Gamepad2 className="w-4 h-4" /> Luyện Tập Thực Hành
              </div>
              <h4 className="text-xl font-black mb-1">Trò Chơi Tương Tác</h4>
              <p className="text-amber-100 text-xs font-medium">Chơi game luyện kỹ năng gắn liền với bài học này.</p>
            </div>
            <button
              onClick={() => onStartGame(selectedLesson.gameType)}
              className="mt-4 px-5 py-3 bg-white text-amber-900 font-extrabold rounded-2xl shadow hover:bg-amber-50 transition flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" /> Vào Trò Chơi Ngay
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-5 text-white shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-purple-200 text-xs font-black uppercase tracking-wider mb-1">
                <HelpCircle className="w-4 h-4" /> Đánh Giá Kết Quả
              </div>
              <h4 className="text-xl font-black mb-1">Trắc Nghiệm Kiến Thức</h4>
              <p className="text-purple-200 text-xs font-medium">Trả lời các câu hỏi đố vui để nhận điểm thưởng.</p>
            </div>
            <button
              onClick={onStartQuiz}
              className="mt-4 px-5 py-3 bg-white text-purple-900 font-extrabold rounded-2xl shadow hover:bg-purple-50 transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" /> Trắc Nghiệm Tích Điểm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
