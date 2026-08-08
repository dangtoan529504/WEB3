import React, { useState, useEffect } from 'react';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, Sparkles, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function MouseGame({ onFinishGame, onBack }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'ended'
  const [target, setTarget] = useState(null);
  const [combo, setCombo] = useState(0);

  // Thao tác yêu cầu ngẫu nhiên: 'click' (Nhấp đơn), 'double' (Nhấp đúp), 'hover' (Di chuột qua)
  const actionTypes = [
    { type: 'click', label: 'Rê chuột nhấp 1 lần!', color: 'bg-amber-400 text-amber-950', icon: '🐝' },
    { type: 'double', label: 'Nhấp ĐÚP 2 lần nhanh!', color: 'bg-rose-400 text-rose-950', icon: '🌺' },
    { type: 'hover', label: 'Chỉ cần rơ chuột chạm vào!', color: 'bg-sky-400 text-sky-950', icon: '🍯' }
  ];

  const spawnTarget = () => {
    const randomAction = actionTypes[Math.floor(Math.random() * actionTypes.length)];
    const posX = Math.floor(Math.random() * 75) + 10; // 10% - 85%
    const posY = Math.floor(Math.random() * 65) + 15; // 15% - 80%

    setTarget({
      id: Date.now(),
      action: randomAction,
      x: posX,
      y: posY,
      size: Math.floor(Math.random() * 20) + 70 // 70px - 90px
    });
  };

  const startGame = () => {
    sound.init();
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setGameState('playing');
    spawnTarget();
  };

  useEffect(() => {
    let timer;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (gameState === 'playing' && timeLeft === 0) {
      setGameState('ended');
      sound.playFanfare();
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const handleTargetClick = (e, isDoubleClick = false) => {
    if (gameState !== 'playing' || !target) return;

    if (target.action.type === 'double' && !isDoubleClick) return;
    if (target.action.type === 'click' && isDoubleClick) return;

    // Thỏa mãn điều kiện
    sound.playClick();
    const points = target.action.type === 'double' ? 20 : 10;
    setScore((prev) => prev + points + combo * 2);
    setCombo((prev) => prev + 1);
    spawnTarget();
  };

  const handleTargetHover = () => {
    if (gameState === 'playing' && target && target.action.type === 'hover') {
      sound.playPop();
      setScore((prev) => prev + 10 + combo * 2);
      setCombo((prev) => prev + 1);
      spawnTarget();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 glass-card rounded-3xl relative overflow-hidden shadow-xl border-4 border-amber-300">
      {/* Header Game */}
      <div className="flex items-center justify-between mb-4 border-b border-amber-200 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-full font-bold text-slate-700 transition"
        >
          <ArrowLeft className="w-5 h-5" /> Trở về
        </button>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-700 flex items-center justify-center gap-2">
            🐝 Ong Vàng Luyện Chuột
          </h2>
          <p className="text-sm font-semibold text-slate-600">Thực hành Rê chuột, Nhấp 1 lần & Nhấp đúp</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-amber-100 border border-amber-300 px-4 py-1.5 rounded-2xl text-center">
            <span className="text-xs font-bold text-amber-800 uppercase block">Thời gian</span>
            <span className="text-xl font-black text-amber-600">{timeLeft}s</span>
          </div>
          <div className="bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-2xl text-center">
            <span className="text-xs font-bold text-emerald-800 uppercase block">Điểm số</span>
            <span className="text-xl font-black text-emerald-600">{score}</span>
          </div>
        </div>
      </div>

      {/* Sân chơi Game Container */}
      <div className="relative w-full h-[400px] bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-100 rounded-2xl border-2 border-dashed border-amber-300 overflow-hidden shadow-inner flex flex-col justify-center items-center">
        {gameState === 'idle' && (
          <div className="text-center p-6 max-w-md">
            <div className="text-6xl mb-4 animate-bounce-subtle">🐝</div>
            <h3 className="text-2xl font-bold text-amber-900 mb-2">Sẵn Sàng Bắt Mật Cùng Ong Vàng?</h3>
            <p className="text-slate-600 mb-6 font-medium">
              Quan sát kỹ yêu cầu xuất hiện trên màn hình: nhấp chuột trái, nhấp đúp nhanh 2 lần hoặc rê chuột qua đối tượng!
            </p>
            <button
              onClick={startGame}
              className="px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-extrabold text-xl rounded-full shadow-lg transform hover:scale-105 transition duration-200 flex items-center justify-center gap-3 mx-auto"
            >
              <Sparkles className="w-6 h-6" /> BẮT ĐẦU CHƠI NGAY
            </button>
          </div>
        )}

        {gameState === 'playing' && target && (
          <div
            key={target.id}
            onClick={(e) => handleTargetClick(e, false)}
            onDoubleClick={(e) => handleTargetClick(e, true)}
            onMouseEnter={handleTargetHover}
            style={{
              left: `${target.x}%`,
              top: `${target.y}%`,
              width: `${target.size}px`,
              height: `${target.size}px`
            }}
            className={`absolute cursor-pointer rounded-2xl shadow-xl border-4 border-white flex flex-col items-center justify-center transform hover:scale-110 active:scale-95 transition-all duration-150 select-none animate-bounce-subtle ${target.action.color}`}
          >
            <span className="text-3xl sm:text-4xl">{target.action.icon}</span>
            <span className="text-[10px] sm:text-xs font-black text-center px-1 leading-tight mt-1">
              {target.action.label}
            </span>
          </div>
        )}

        {gameState === 'ended' && (
          <div className="text-center p-8 bg-white/95 rounded-3xl shadow-2xl border-4 border-amber-400 max-w-lg animate-float">
            <div className="text-6xl mb-3">🏆</div>
            <h3 className="text-3xl font-black text-amber-600 mb-1">Xuất Sắc! Hoàn Thành Bài Luyện</h3>
            <p className="text-slate-600 font-semibold mb-4">
              Em đã đạt được <span className="text-amber-600 font-black text-2xl">{score}</span> điểm luyện chuột!
            </p>

            <div className="flex items-center justify-center gap-2 mb-6 bg-amber-50 py-2 px-4 rounded-xl border border-amber-200">
              <CheckCircle2 className="w-5 h-5 text-amber-600" />
              <span className="font-bold text-amber-800">Thao tác chuột của em rất linh hoạt!</span>
            </div>

            <div className="flex justify-center gap-4">
              <button
                onClick={startGame}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
              >
                <RefreshCw className="w-5 h-5" /> Chơi Lại
              </button>
              {onFinishGame && (
                <button
                  onClick={() => onFinishGame(score, 'mouse')}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
                >
                  <Trophy className="w-5 h-5" /> Lưu Điểm & Nhận Cúp
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Chú thích hướng dẫn */}
      <div className="mt-4 flex flex-wrap justify-around text-xs font-bold text-slate-600 bg-amber-50/80 p-3 rounded-2xl border border-amber-200">
        <span className="flex items-center gap-1.5">🐝 Nhấp 1 lần = +10 điểm</span>
        <span className="flex items-center gap-1.5">🌺 Nhấp đúp (Double-click) = +20 điểm</span>
        <span className="flex items-center gap-1.5">🍯 Rê chuột qua (Hover) = +10 điểm</span>
      </div>
    </div>
  );
}
