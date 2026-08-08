import React, { useState } from 'react';
import { Trophy, Medal, Award, Flame, Filter, Star } from 'lucide-react';

export default function Leaderboard({ students, classes }) {
  const [filterClass, setFilterClass] = useState('all');

  const filtered = students.filter((s) => filterClass === 'all' || s.classId === filterClass);
  const sortedStudents = [...filtered].sort((a, b) => b.totalScore - a.totalScore);

  return (
    <div className="glass-card rounded-3xl p-6 shadow-xl border-4 border-amber-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-amber-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-amber-700 flex items-center gap-2">
            🏆 Bảng Xếp Hạng Thi Đua Tin Học
          </h2>
          <p className="text-sm font-semibold text-slate-600">Vinh danh các bạn học sinh có điểm số tích lũy cao nhất</p>
        </div>

        {/* Filter Lớp */}
        <div className="flex items-center gap-2 bg-amber-50 p-2 rounded-2xl border border-amber-200">
          <Filter className="w-4 h-4 text-amber-700" />
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="bg-transparent font-bold text-amber-900 text-sm focus:outline-none cursor-pointer"
          >
            <option value="all">Tàn trường ({students.length} học sinh)</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Top 3 Vinh Quang (Podium) */}
      {sortedStudents.length >= 3 && filterClass === 'all' && (
        <div className="grid grid-cols-3 gap-3 mb-8 items-end max-w-2xl mx-auto">
          {/* Hạng 2 (Bạc) */}
          <div className="bg-gradient-to-t from-slate-200 to-slate-100 rounded-3xl p-4 text-center border-2 border-slate-300 shadow-md transform hover:-translate-y-1 transition">
            <div className="text-3xl mb-1">{sortedStudents[1].avatar}</div>
            <div className="w-8 h-8 rounded-full bg-slate-300 text-slate-700 font-black text-sm flex items-center justify-center mx-auto mb-1">
              2
            </div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm block truncate">{sortedStudents[1].fullName}</span>
            <span className="text-[11px] font-bold text-slate-500 block">{sortedStudents[1].className}</span>
            <span className="text-base font-black text-slate-700 mt-2 block">{sortedStudents[1].totalScore} pts</span>
          </div>

          {/* Hạng 1 (Vàng) */}
          <div className="bg-gradient-to-t from-amber-300 via-amber-200 to-yellow-100 rounded-3xl p-5 text-center border-4 border-amber-400 shadow-xl transform -translate-y-3 hover:-translate-y-4 transition animate-pulse-glow">
            <div className="text-4xl mb-1 animate-bounce-subtle">{sortedStudents[0].avatar}</div>
            <div className="w-10 h-10 rounded-full bg-amber-400 text-amber-950 font-black text-lg flex items-center justify-center mx-auto mb-1 shadow">
              👑
            </div>
            <span className="font-black text-amber-950 text-sm sm:text-base block truncate">{sortedStudents[0].fullName}</span>
            <span className="text-xs font-bold text-amber-800 block">{sortedStudents[0].className}</span>
            <span className="text-xl font-black text-amber-700 mt-2 block">{sortedStudents[0].totalScore} pts</span>
          </div>

          {/* Hạng 3 (Đồng) */}
          <div className="bg-gradient-to-t from-amber-200 to-amber-100 rounded-3xl p-4 text-center border-2 border-amber-300 shadow-md transform hover:-translate-y-1 transition">
            <div className="text-3xl mb-1">{sortedStudents[2].avatar}</div>
            <div className="w-8 h-8 rounded-full bg-amber-300 text-amber-800 font-black text-sm flex items-center justify-center mx-auto mb-1">
              3
            </div>
            <span className="font-extrabold text-amber-900 text-xs sm:text-sm block truncate">{sortedStudents[2].fullName}</span>
            <span className="text-[11px] font-bold text-amber-700 block">{sortedStudents[2].className}</span>
            <span className="text-base font-black text-amber-800 mt-2 block">{sortedStudents[2].totalScore} pts</span>
          </div>
        </div>
      )}

      {/* Danh Sách Xếp Hạng Đầy Đủ */}
      <div className="flex flex-col gap-2.5">
        {sortedStudents.map((s, idx) => {
          let rankBadge = (
            <span className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center">
              #{idx + 1}
            </span>
          );

          if (idx === 0) rankBadge = <span className="text-2xl">🥇</span>;
          if (idx === 1) rankBadge = <span className="text-2xl">🥈</span>;
          if (idx === 2) rankBadge = <span className="text-2xl">🥉</span>;

          return (
            <div
              key={s.id}
              className={`p-4 rounded-2xl border-2 flex items-center justify-between transition ${
                idx === 0
                  ? 'bg-amber-50 border-amber-300 shadow-md'
                  : 'bg-white border-slate-100 hover:border-amber-200'
              }`}
            >
              <div className="flex items-center gap-3">
                {rankBadge}
                <span className="text-3xl p-1 bg-amber-100 rounded-2xl">{s.avatar}</span>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-base">{s.fullName}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-md">
                      {s.className}
                    </span>
                    <div className="flex gap-1">
                      {s.badges.map((bg, bIdx) => (
                        <span key={bIdx} className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md font-bold" title={bg}>
                          {bg}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xl font-black text-amber-600 block">{s.totalScore}</span>
                <span className="text-[11px] font-bold text-slate-400 uppercase">Điểm thưởng</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
