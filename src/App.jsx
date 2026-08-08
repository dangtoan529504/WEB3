import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import LessonsView from './components/LessonsView';
import Leaderboard from './components/Leaderboard';
import AuthModal from './components/AuthModal';

import MouseGame from './components/games/MouseGame';
import TypingGame from './components/games/TypingGame';
import HardwareGame from './components/games/HardwareGame';
import QuizGame from './components/games/QuizGame';

import ClassManager from './components/teacher/ClassManager';
import StudentManager from './components/teacher/StudentManager';
import QuestionManager from './components/teacher/QuestionManager';

import {
  initialClasses,
  initialStudents,
  initialQuestions,
  initialLessons
} from './data/initialData';

import { Gamepad2, ArrowLeft, Trophy } from 'lucide-react';
import { sound } from './utils/sound';

export default function App() {
  const [classes, setClasses] = useState(initialClasses);
  const [students, setStudents] = useState(initialStudents);
  const [questions, setQuestions] = useState(initialQuestions);
  const [lessons, setLessons] = useState(initialLessons);

  const [currentUser, setCurrentUser] = useState(null); // { role: 'student'|'teacher', user: {} }
  const [activeTab, setActiveTab] = useState('lessons'); // 'lessons' | 'games' | 'leaderboard' | 'classes' | 'students' | 'questions'
  const [currentGame, setCurrentGame] = useState(null); // null | 'mouse' | 'typing' | 'hardware' | 'quiz'
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const handleStartGame = (gameType) => {
    sound.playClick();
    setCurrentGame(gameType);
  };

  const handleFinishGame = (score, gameType) => {
    sound.playFanfare();
    if (currentUser?.role === 'student' && currentUser.user?.id) {
      // Cộng điểm trực tiếp vào tài khoản học sinh
      setStudents((prev) =>
        prev.map((s) => {
          if (s.id === currentUser.user.id) {
            const newScore = s.totalScore + score;
            const newBadges = [...s.badges];
            if (score >= 100 && !newBadges.includes('⭐ Ngôi Sao Tin Học')) {
              newBadges.push('⭐ Ngôi Sao Tin Học');
            }
            return { ...s, totalScore: newScore, badges: newBadges };
          }
          return s;
        })
      );
      alert(`🎉 Xuất sắc! Em đã tích lũy thêm ${score} điểm vào tài khoản ${currentUser.user.fullName}!`);
    } else {
      alert(`🎉 Chúc mừng! Em đạt được ${score} điểm! Hãy đăng nhập để lưu điểm số vào bảng xếp hạng nhé.`);
    }
    setCurrentGame(null);
    setActiveTab('leaderboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Thanh Điều Hướng Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setCurrentGame(null);
          setActiveTab(tab);
        }}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => {
          sound.playWrong();
          setCurrentUser(null);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* Banner Giới Thiệu (Hiển thị khi ở trang Bài học) */}
        {activeTab === 'lessons' && !currentGame && (
          <Banner onExplore={() => setActiveTab('lessons')} />
        )}

        {/* Trò Chơi Tương Tác Đang Mở */}
        {currentGame ? (
          <div className="animate-fadeIn">
            {currentGame === 'mouse' && (
              <MouseGame onFinishGame={handleFinishGame} onBack={() => setCurrentGame(null)} />
            )}
            {currentGame === 'typing' && (
              <TypingGame onFinishGame={handleFinishGame} onBack={() => setCurrentGame(null)} />
            )}
            {currentGame === 'hardware' && (
              <HardwareGame onFinishGame={handleFinishGame} onBack={() => setCurrentGame(null)} />
            )}
            {currentGame === 'quiz' && (
              <QuizGame
                questions={questions}
                onFinishGame={handleFinishGame}
                onBack={() => setCurrentGame(null)}
              />
            )}
          </div>
        ) : (
          /* Render Nội Dung Theo Tab */
          <div>
            {activeTab === 'lessons' && (
              <LessonsView
                lessons={lessons}
                onStartGame={handleStartGame}
                onStartQuiz={() => handleStartGame('quiz')}
              />
            )}

            {activeTab === 'games' && (
              <div className="glass-card rounded-3xl p-6 border-4 border-amber-300 shadow-xl">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-black text-amber-700 flex items-center justify-center gap-2">
                    🎮 KHO TRÒ CHƠI TIN HỌC TƯƠNG TÁC
                  </h2>
                  <p className="text-sm font-semibold text-slate-600">
                    Chọn trò chơi bất kỳ bên dưới để rèn luyện kỹ năng và giải trí!
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Game 1 */}
                  <div
                    onClick={() => handleStartGame('mouse')}
                    className="bg-gradient-to-b from-amber-400 to-orange-500 rounded-3xl p-6 text-white text-center cursor-pointer shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-200 border-4 border-amber-200"
                  >
                    <div className="text-6xl mb-3 animate-bounce-subtle">🐝</div>
                    <h3 className="text-xl font-black mb-1">Ong Vàng Luyện Chuột</h3>
                    <p className="text-xs text-amber-100 font-medium mb-4">
                      Rê chuột, nhấp đơn và nhấp đúp để thu hoạch mật hoa.
                    </p>
                    <span className="px-4 py-2 bg-white text-amber-950 font-black text-xs rounded-full shadow">
                      CHƠI NGAY ➔
                    </span>
                  </div>

                  {/* Game 2 */}
                  <div
                    onClick={() => handleStartGame('typing')}
                    className="bg-gradient-to-b from-sky-400 to-indigo-600 rounded-3xl p-6 text-white text-center cursor-pointer shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-200 border-4 border-sky-200"
                  >
                    <div className="text-6xl mb-3 animate-bounce-subtle">🎈</div>
                    <h3 className="text-xl font-black mb-1">Bong Bóng Gõ Phím</h3>
                    <p className="text-xs text-sky-100 font-medium mb-4">
                      Gõ chính xác ký tự bàn phím để nổ bong bóng bay.
                    </p>
                    <span className="px-4 py-2 bg-white text-sky-950 font-black text-xs rounded-full shadow">
                      CHƠI NGAY ➔
                    </span>
                  </div>

                  {/* Game 3 */}
                  <div
                    onClick={() => handleStartGame('hardware')}
                    className="bg-gradient-to-b from-emerald-500 to-teal-600 rounded-3xl p-6 text-white text-center cursor-pointer shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-200 border-4 border-emerald-200"
                  >
                    <div className="text-6xl mb-3 animate-bounce-subtle">⚙️</div>
                    <h3 className="text-xl font-black mb-1">Thợ Xây Phần Cứng</h3>
                    <p className="text-xs text-emerald-100 font-medium mb-4">
                      Ghép nối 5 thiết bị máy tính cơ bản vào bàn làm việc.
                    </p>
                    <span className="px-4 py-2 bg-white text-emerald-950 font-black text-xs rounded-full shadow">
                      CHƠI NGAY ➔
                    </span>
                  </div>

                  {/* Game 4 */}
                  <div
                    onClick={() => handleStartGame('quiz')}
                    className="bg-gradient-to-b from-purple-500 to-pink-600 rounded-3xl p-6 text-white text-center cursor-pointer shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-200 border-4 border-purple-200"
                  >
                    <div className="text-6xl mb-3 animate-bounce-subtle">🐲</div>
                    <h3 className="text-xl font-black mb-1">Rồng Con Đố Vui</h3>
                    <p className="text-xs text-purple-100 font-medium mb-4">
                      Trắc nghiệm kiến thức Tin học vui nhộn có điểm thưởng.
                    </p>
                    <span className="px-4 py-2 bg-white text-purple-950 font-black text-xs rounded-full shadow">
                      CHƠI NGAY ➔
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <Leaderboard students={students} classes={classes} />
            )}

            {activeTab === 'classes' && currentUser?.role === 'teacher' && (
              <ClassManager classes={classes} setClasses={setClasses} students={students} />
            )}

            {activeTab === 'students' && currentUser?.role === 'teacher' && (
              <StudentManager students={students} setStudents={setStudents} classes={classes} />
            )}

            {activeTab === 'questions' && currentUser?.role === 'teacher' && (
              <QuestionManager questions={questions} setQuestions={setQuestions} />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs font-semibold mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Website Giáo Dục Tin Học "Cùng Em Học Tin" - Dành Cho Học Sinh Tiểu Học</span>
          <span className="text-slate-500">Phát triển bởi Siêu Agent Antigravity</span>
        </div>
      </footer>

      {/* Modal Auth */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(userObj) => {
          setCurrentUser(userObj);
          if (userObj.role === 'teacher') {
            setActiveTab('classes');
          }
        }}
        classes={classes}
        students={students}
      />
    </div>
  );
}
