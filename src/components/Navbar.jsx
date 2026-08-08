import React from 'react';
import { BookOpen, Gamepad2, Trophy, Users, HelpCircle, LogIn, LogOut, ShieldCheck, School, Star } from 'lucide-react';
import { sound } from '../utils/sound';

export default function Navbar({ activeTab, setActiveTab, currentUser, onOpenAuth, onLogout }) {
  const tabs = [
    { id: 'lessons', label: 'Bài Học & Luyện Tập', icon: BookOpen },
    { id: 'games', label: 'Kho Trò Chơi', icon: Gamepad2 },
    { id: 'leaderboard', label: 'Bảng Xếp Hạng', icon: Trophy },
  ];

  if (currentUser?.role === 'teacher') {
    tabs.push(
      { id: 'classes', label: 'Danh Sách Lớp', icon: School },
      { id: 'students', label: 'Danh Sách Học Sinh', icon: Users },
      { id: 'questions', label: 'Ngân Hàng Câu Hỏi', icon: HelpCircle }
    );
  }

  const handleTabClick = (tabId) => {
    sound.playClick();
    setActiveTab(tabId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-4 border-indigo-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-20">
        {/* Logo & Tên Website */}
        <div
          onClick={() => handleTabClick('lessons')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-400 to-pink-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-105 transition transform">
            💻
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-indigo-900 tracking-tight leading-none group-hover:text-indigo-600 transition">
              CÙNG EM HỌC TIN
            </h1>
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mt-0.5">
              🏫 Trường Tiểu Học Thùy Dương
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-indigo-700 hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* User Account / Auth Actions */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-2xl">
              <span className="text-2xl">{currentUser.user?.avatar || '👤'}</span>
              <div className="hidden sm:block text-left">
                <span className="text-xs font-black text-indigo-900 block leading-tight">
                  {currentUser.user?.fullName || currentUser.user?.name}
                </span>
                <span className="text-[10px] font-bold text-indigo-600 uppercase">
                  {currentUser.role === 'teacher' ? '👩‍🏫 Giáo viên' : `🎓 ${currentUser.user?.className || 'Học sinh'}`}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="ml-2 p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                title="Đăng xuất"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-amber-950 font-black text-sm rounded-2xl shadow-md hover:shadow-lg transition transform hover:scale-105 flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" /> ĐĂNG NHẬP
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sub-Navigation */}
      <div className="lg:hidden flex overflow-x-auto gap-2 px-4 py-2 border-t border-slate-200 bg-slate-50">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs shrink-0 flex items-center gap-1.5 ${
                isActive ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
