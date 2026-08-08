import React, { useState } from 'react';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, CheckCircle2, XCircle, ArrowLeft, Sparkles, HelpCircle } from 'lucide-react';

export default function QuizGame({ questions, onFinishGame, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [history, setHistory] = useState([]);

  const currentQ = questions && questions.length > 0 ? questions[currentIndex] : null;

  const handleSelectOption = (index) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQ.correctOption;

    if (isCorrect) {
      sound.playCorrect();
      setScore((s) => s + 50);
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    } else {
      sound.playWrong();
    }

    setHistory((prev) => [
      ...prev,
      {
        question: currentQ.questionText,
        selected: currentQ.options[index],
        correct: currentQ.options[currentQ.correctOption],
        isCorrect
      }
    ]);
  };

  const handleNextQuestion = () => {
    sound.playClick();
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsQuizCompleted(true);
      sound.playFanfare();
      confetti({ particleCount: 100, spread: 90 });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsAnswered(false);
    setIsQuizCompleted(false);
    setHistory([]);
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center glass-card rounded-3xl border-4 border-amber-300">
        <HelpCircle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-slate-800">Chưa Có Câu Hỏi Trắc Nghiệm</h3>
        <p className="text-slate-600 text-sm mt-2 mb-6">
          Giáo viên vui lòng vào phần Quản lý Ngân hàng câu hỏi để thêm câu hỏi đố vui nhé!
        </p>
        <button onClick={onBack} className="px-6 py-2.5 bg-amber-500 text-white font-bold rounded-xl">
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 glass-card rounded-3xl relative overflow-hidden shadow-xl border-4 border-purple-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-purple-200 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-full font-bold text-slate-700 transition"
        >
          <ArrowLeft className="w-5 h-5" /> Trở về
        </button>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-purple-700 flex items-center justify-center gap-2">
            🐲 Rồng Con Đố Vui Tin Học
          </h2>
          <p className="text-sm font-semibold text-slate-600">Thử thách kiến thức & tích điểm huy hiệu</p>
        </div>
        <div className="bg-purple-100 border border-purple-300 px-4 py-1.5 rounded-2xl text-center">
          <span className="text-xs font-bold text-purple-800 uppercase block">Tổng điểm</span>
          <span className="text-xl font-black text-purple-600">{score}</span>
        </div>
      </div>

      {!isQuizCompleted ? (
        <div className="flex flex-col gap-6">
          {/* Thanh Tiến Độ */}
          <div className="flex items-center justify-between text-xs font-bold text-purple-800 bg-purple-50 px-4 py-2 rounded-xl border border-purple-200">
            <span>
              Câu hỏi {currentIndex + 1} / {questions.length}
            </span>
            <span>Chủ đề: {currentQ.topic}</span>
          </div>

          {/* Khung Câu Hỏi */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="text-5xl absolute -right-2 -bottom-2 opacity-30 select-none">🐲</div>
            <span className="bg-purple-800/80 text-purple-200 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
              Mức độ: {currentQ.difficulty === 'easy' ? 'Dễ' : currentQ.difficulty === 'medium' ? 'Vừa' : 'Thử thách'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold leading-relaxed">{currentQ.questionText}</h3>
          </div>

          {/* 4 Đáp Án Lựa Chọn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctOption;

              let btnStyle =
                'bg-white border-purple-200 text-slate-700 hover:border-purple-400 hover:bg-purple-50';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-500 text-white border-emerald-600 font-extrabold shadow-lg';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-500 text-white border-rose-600 font-extrabold';
                } else {
                  btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-2xl border-2 text-left font-bold transition duration-200 flex items-start gap-3 text-base shadow-sm ${btnStyle}`}
                >
                  <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-800 text-sm font-black flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="mt-0.5">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Nút Câu tiếp theo */}
          {isAnswered && (
            <div className="flex justify-end mt-2 animate-bounce-subtle">
              <button
                onClick={handleNextQuestion}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-lg rounded-2xl shadow-lg transition flex items-center gap-2"
              >
                <span>Câu Tiếp Theo</span> <Sparkles className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Kết Quả Hoàn Thành Quiz */
        <div className="text-center p-8 bg-white/95 rounded-3xl shadow-2xl border-4 border-purple-400 max-w-lg mx-auto animate-float">
          <div className="text-6xl mb-3">🐲</div>
          <h3 className="text-3xl font-black text-purple-700 mb-1">Chúc Mừng Em Đã Hoàn Thành!</h3>
          <p className="text-slate-600 font-semibold mb-4">
            Tổng điểm trắc nghiệm của em là: <span className="text-purple-600 font-black text-3xl">{score}</span> điểm
          </p>

          <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 mb-6 text-left max-h-48 overflow-y-auto">
            <h4 className="text-xs font-bold text-purple-900 uppercase tracking-wider mb-2">Xem lại kết quả:</h4>
            {history.map((h, idx) => (
              <div key={idx} className="text-xs border-b border-purple-100 py-1.5 flex items-center justify-between">
                <span className="truncate max-w-[240px] font-semibold text-slate-700">
                  Câu {idx + 1}: {h.question}
                </span>
                {h.isCorrect ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Đúng (+50)
                  </span>
                ) : (
                  <span className="text-rose-600 font-bold flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Sai
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Thử Lại
            </button>
            {onFinishGame && (
              <button
                onClick={() => onFinishGame(score, 'quiz')}
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
              >
                <Trophy className="w-5 h-5" /> Lưu Điểm & Tích Huy Hiệu
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
