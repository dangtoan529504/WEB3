import React, { useState, useEffect } from 'react';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCw, Sparkles, Keyboard, ArrowLeft } from 'lucide-react';

export default function TypingGame({ onFinishGame, onBack }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState('idle');
  const [balloons, setBalloons] = useState([]);

  const charPool = [
    'A', 'S', 'D', 'F', 'J', 'K', 'L', 'F', 'J',
    'TIN HỌC', 'MÁY TÍNH', 'CHUỘT', 'BÀN PHÍM', 'MÀN HÌNH'
  ];

  const balloonColors = [
    'from-pink-400 to-rose-500',
    'from-amber-400 to-yellow-500',
    'from-emerald-400 to-teal-500',
    'from-sky-400 to-blue-500',
    'from-purple-400 to-indigo-500'
  ];

  const spawnBalloon = () => {
    const text = charPool[Math.floor(Math.random() * charPool.length)];
    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    const left = Math.floor(Math.random() * 75) + 10; // 10% - 85%

    const newBalloon = {
      id: Date.now() + Math.random(),
      text,
      color,
      left,
      bottom: -10, // Start below container
      speed: Math.random() * 1.5 + 1.2 // Float speed
    };

    setBalloons((prev) => [...prev.slice(-7), newBalloon]);
  };

  const startGame = () => {
    sound.init();
    setScore(0);
    setTimeLeft(30);
    setBalloons([]);
    setGameState('playing');
  };

  // Timer & Balloon Spawner
  useEffect(() => {
    let gameTimer;
    let spawnTimer;
    let floatInterval;

    if (gameState === 'playing') {
      gameTimer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameState('ended');
            sound.playFanfare();
            confetti({ particleCount: 80, spread: 70 });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      spawnTimer = setInterval(() => {
        spawnBalloon();
      }, 1500);

      // Move balloons upward
      floatInterval = setInterval(() => {
        setBalloons((prev) =>
          prev
            .map((b) => ({ ...b, bottom: b.bottom + b.speed }))
            .filter((b) => b.bottom < 110) // Remove balloons floating off top
        );
      }, 50);
    }

    return () => {
      clearInterval(gameTimer);
      clearInterval(spawnTimer);
      clearInterval(floatInterval);
    };
  }, [gameState]);

  // Key Press Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing') return;

      const pressedKey = e.key.toUpperCase();

      // Check matching balloon
      setBalloons((prev) => {
        const matchIndex = prev.findIndex(
          (b) => b.text === pressedKey || b.text.startsWith(pressedKey)
        );

        if (matchIndex !== -1) {
          sound.playPop();
          setScore((s) => s + (prev[matchIndex].text.length > 1 ? 25 : 10));
          return prev.filter((_, idx) => idx !== matchIndex);
        } else {
          sound.playWrong();
          return prev;
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  const handleBalloonClick = (id, text) => {
    if (gameState !== 'playing') return;
    sound.playPop();
    setScore((s) => s + (text.length > 1 ? 25 : 10));
    setBalloons((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 glass-card rounded-3xl relative overflow-hidden shadow-xl border-4 border-sky-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-sky-200 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-full font-bold text-slate-700 transition"
        >
          <ArrowLeft className="w-5 h-5" /> Trở về
        </button>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-700 flex items-center justify-center gap-2">
            🎈 Bong Bóng Gõ Phím
          </h2>
          <p className="text-sm font-semibold text-slate-600">Gõ đúng ký tự trên bàn phím để nổ bóng bay!</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-sky-100 border border-sky-300 px-4 py-1.5 rounded-2xl text-center">
            <span className="text-xs font-bold text-sky-800 uppercase block">Thời gian</span>
            <span className="text-xl font-black text-sky-600">{timeLeft}s</span>
          </div>
          <div className="bg-emerald-100 border border-emerald-300 px-4 py-1.5 rounded-2xl text-center">
            <span className="text-xs font-bold text-emerald-800 uppercase block">Điểm số</span>
            <span className="text-xl font-black text-emerald-600">{score}</span>
          </div>
        </div>
      </div>

      {/* Sân chơi Game */}
      <div className="relative w-full h-[420px] bg-gradient-to-b from-indigo-900 via-sky-800 to-indigo-950 rounded-2xl border-2 border-dashed border-sky-300 overflow-hidden shadow-inner flex flex-col justify-center items-center">
        {gameState === 'idle' && (
          <div className="text-center p-6 max-w-md z-10">
            <div className="text-6xl mb-4 animate-bounce-subtle">🎈</div>
            <h3 className="text-2xl font-bold text-white mb-2">Thách Thức Gõ Phím Nhanh Tay!</h3>
            <p className="text-sky-200 mb-6 font-medium">
              Nhìn chữ xuất hiện trên các quả bóng bay và gõ phím tương ứng trên bàn phím máy tính để ghi điểm.
            </p>
            <button
              onClick={startGame}
              className="px-8 py-4 bg-gradient-to-r from-sky-400 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 text-white font-extrabold text-xl rounded-full shadow-lg transform hover:scale-105 transition duration-200 flex items-center justify-center gap-3 mx-auto"
            >
              <Keyboard className="w-6 h-6" /> BẮT ĐẦU CHƠI NGAY
            </button>
          </div>
        )}

        {gameState === 'playing' &&
          balloons.map((b) => (
            <div
              key={b.id}
              onClick={() => handleBalloonClick(b.id, b.text)}
              style={{ left: `${b.left}%`, bottom: `${b.bottom}%` }}
              className={`absolute cursor-pointer bg-gradient-to-t ${b.color} text-white font-black text-lg px-4 py-3 rounded-full shadow-2xl border-2 border-white/80 flex flex-col items-center justify-center transition-transform hover:scale-110 active:scale-90 select-none animate-pulse-glow`}
            >
              <span>{b.text}</span>
              <div className="w-1.5 h-3 bg-white/60 rounded-full mt-1"></div>
            </div>
          ))}

        {gameState === 'ended' && (
          <div className="text-center p-8 bg-white/95 rounded-3xl shadow-2xl border-4 border-sky-400 max-w-lg z-20 animate-float">
            <div className="text-6xl mb-3">🥇</div>
            <h3 className="text-3xl font-black text-sky-700 mb-1">Thành Công Rực Rỡ!</h3>
            <p className="text-slate-600 font-semibold mb-4">
              Em đã đạt được <span className="text-sky-600 font-black text-2xl">{score}</span> điểm gõ phím!
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={startGame}
                className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
              >
                <RefreshCw className="w-5 h-5" /> Chơi Lại
              </button>
              {onFinishGame && (
                <button
                  onClick={() => onFinishGame(score, 'typing')}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
                >
                  <Trophy className="w-5 h-5" /> Lưu Điểm & Nhận Cúp
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 text-center text-xs font-bold text-slate-600 bg-sky-50 p-2.5 rounded-2xl border border-sky-200">
        💡 Mẹo: Dùng 10 ngón tay đặt ở hàng phím cơ sở (phím F và J) để gõ chuẩn xác nhất!
      </div>
    </div>
  );
}
