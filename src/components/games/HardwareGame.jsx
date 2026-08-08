import React, { useState } from 'react';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, CheckCircle2, ArrowLeft, Wrench } from 'lucide-react';

export default function HardwareGame({ onFinishGame, onBack }) {
  const [selectedPart, setSelectedPart] = useState(null);
  const [placedParts, setPlacedParts] = useState({});
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const parts = [
    { id: 'screen', name: 'Màn hình máy tính', icon: '🖥️', desc: 'Hiển thị hình ảnh và chữ viết' },
    { id: 'cpu', name: 'Thùng máy (CPU)', icon: '🎛️', desc: 'Bộ não xử lý mọi dữ liệu' },
    { id: 'keyboard', name: 'Bàn phím', icon: '⌨️', desc: 'Dùng để nhập chữ và số' },
    { id: 'mouse', name: 'Chuột máy tính', icon: '🖱️', desc: 'Điều khiển con trỏ trên màn hình' },
    { id: 'speaker', name: 'Loa máy tính', icon: '🔊', desc: 'Phát ra âm thanh, bài hát, lời giảng' }
  ];

  const handleSelectPart = (part) => {
    sound.playClick();
    setSelectedPart(part);
  };

  const handlePlacePart = (targetId) => {
    if (!selectedPart) return;

    if (selectedPart.id === targetId) {
      sound.playCorrect();
      const newPlaced = { ...placedParts, [targetId]: selectedPart };
      setPlacedParts(newPlaced);
      setScore((s) => s + 50);
      setSelectedPart(null);

      // Check all parts placed
      if (Object.keys(newPlaced).length === parts.length) {
        setIsCompleted(true);
        sound.playFanfare();
        confetti({ particleCount: 100, spread: 80 });
      }
    } else {
      sound.playWrong();
    }
  };

  const handleReset = () => {
    setPlacedParts({});
    setSelectedPart(null);
    setScore(0);
    setIsCompleted(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 glass-card rounded-3xl relative overflow-hidden shadow-xl border-4 border-emerald-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-emerald-200 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-full font-bold text-slate-700 transition"
        >
          <ArrowLeft className="w-5 h-5" /> Trở về
        </button>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-700 flex items-center justify-center gap-2">
            ⚙️ Thợ Xây Phần Cứng Máy Tính
          </h2>
          <p className="text-sm font-semibold text-slate-600">Chọn thiết bị phía dưới và lắp ghép đúng vị trí!</p>
        </div>
        <div className="bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-2xl text-center">
          <span className="text-xs font-bold text-emerald-800 uppercase block">Điểm hoàn thành</span>
          <span className="text-xl font-black text-emerald-600">{score}</span>
        </div>
      </div>

      {/* Sân ghép thiết bị bàn làm việc */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Khung Bàn làm việc (Slots) */}
        <div className="md:col-span-2 bg-slate-800 rounded-3xl p-6 border-4 border-slate-700 relative min-h-[360px] flex flex-col justify-between shadow-2xl">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest text-center mb-2">
            🖥️ BÀN HỌC MÁY TÍNH CỦA EM
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {parts.map((p) => {
              const isPlaced = placedParts[p.id];
              return (
                <div
                  key={p.id}
                  onClick={() => handlePlacePart(p.id)}
                  className={`h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-200 p-2 text-center select-none ${
                    isPlaced
                      ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-lg'
                      : selectedPart?.id === p.id
                      ? 'bg-amber-900/60 border-amber-400 animate-pulse'
                      : 'bg-slate-900/60 border-slate-600 hover:border-sky-400 text-slate-400'
                  }`}
                >
                  {isPlaced ? (
                    <>
                      <span className="text-4xl mb-1">{isPlaced.icon}</span>
                      <span className="text-xs font-black text-emerald-300">{isPlaced.name}</span>
                      <span className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Đã lắp đúng
                      </span>
                    </>
                  ) : (
                    <>
                      <Wrench className="w-6 h-6 mb-1 text-slate-500" />
                      <span className="text-xs font-bold">{p.name}</span>
                      <span className="text-[10px] text-slate-500 mt-1">Chạm để lắp vào đây</span>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-center text-xs font-semibold text-slate-400 border-t border-slate-700 pt-3">
            {selectedPart ? (
              <span className="text-amber-300 font-bold">
                👉 Đã chọn: {selectedPart.name}. Bây giờ hãy nhấp vào ô trống phù hợp trên bàn!
              </span>
            ) : (
              <span>Chọn 1 thiết bị ở danh sách bên phải trước, sau đó chạm vào vị trí ghép.</span>
            )}
          </div>
        </div>

        {/* Danh sách kho thiết bị cần ghép */}
        <div className="bg-emerald-50 rounded-3xl p-5 border-2 border-emerald-200 flex flex-col gap-3">
          <h3 className="text-sm font-extrabold text-emerald-900 uppercase tracking-wide border-b border-emerald-200 pb-2">
            📦 Kho Thiết Bị (Chọn để ghép)
          </h3>

          <div className="flex flex-col gap-2.5">
            {parts.map((p) => {
              const isPlaced = placedParts[p.id];
              const isSelected = selectedPart?.id === p.id;

              return (
                <button
                  key={p.id}
                  disabled={isPlaced}
                  onClick={() => handleSelectPart(p)}
                  className={`p-3 rounded-2xl border-2 text-left flex items-center gap-3 transition duration-150 ${
                    isPlaced
                      ? 'opacity-40 bg-slate-200 border-slate-300 cursor-not-allowed'
                      : isSelected
                      ? 'bg-amber-300 border-amber-500 text-amber-950 font-black shadow-md scale-105'
                      : 'bg-white border-emerald-200 hover:border-emerald-400 text-slate-700 font-bold hover:shadow'
                  }`}
                >
                  <span className="text-3xl">{p.icon}</span>
                  <div className="flex flex-col">
                    <span className="text-sm">{p.name}</span>
                    <span className="text-[11px] text-slate-500 font-medium">{p.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      {isCompleted && (
        <div className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl text-white text-center shadow-2xl animate-float">
          <div className="text-6xl mb-2">🎉</div>
          <h3 className="text-3xl font-black mb-1">Chúc Mừng Em Đã Trở Thành KTS Phần Cứng!</h3>
          <p className="text-emerald-100 font-medium mb-4">
            Em đã nhận biết và lắp ráp chính xác 5 thiết bị máy tính cơ bản.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-white text-emerald-800 font-bold rounded-2xl shadow hover:bg-emerald-50 transition flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Chơi Lại
            </button>
            {onFinishGame && (
              <button
                onClick={() => onFinishGame(score, 'hardware')}
                className="px-6 py-3 bg-amber-400 text-amber-950 font-extrabold rounded-2xl shadow hover:bg-amber-300 transition flex items-center gap-2"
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
