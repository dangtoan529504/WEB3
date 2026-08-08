import React, { useState } from 'react';
import { X, UserCheck, ShieldCheck, LogIn, Lock, GraduationCap, School } from 'lucide-react';
import { sound } from '../utils/sound';

export default function AuthModal({ isOpen, onClose, onLoginSuccess, classes, students }) {
  const [role, setRole] = useState('student'); // 'student' | 'teacher'
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || '');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [pin, setPin] = useState('');

  const [teacherEmail, setTeacherEmail] = useState('giaovien@school.edu.vn');
  const [teacherPassword, setTeacherPassword] = useState('123456');

  if (!isOpen) return null;

  const filteredStudents = students.filter((s) => s.classId === selectedClassId);

  const handleStudentLogin = (e) => {
    e.preventDefault();
    const student = students.find((s) => s.id === selectedStudentId);

    if (!student) {
      alert('Vui lòng chọn học sinh!');
      return;
    }

    sound.playCorrect();
    onLoginSuccess({
      role: 'student',
      user: student
    });
    onClose();
  };

  const handleTeacherLogin = (e) => {
    e.preventDefault();
    sound.playCorrect();
    onLoginSuccess({
      role: 'teacher',
      user: {
        id: 't-1',
        fullName: 'Cô Nguyễn Thị Hoa (Giáo Viên Tin Học)',
        email: teacherEmail,
        avatar: '👩‍🏫'
      }
    });
    onClose();
  };

  const handleGoogleLogin = () => {
    sound.playCorrect();
    onLoginSuccess({
      role: 'teacher',
      user: {
        id: 't-google',
        fullName: 'Thầy Lê Văn Thành (Google Workspace)',
        email: 'le.van.thanh@gmail.com',
        avatar: '👨‍🏫'
      }
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="glass-card bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-indigo-200 relative overflow-hidden">
        {/* Nút Đóng */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Modal */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-2 text-indigo-600 shadow-inner">
            🔐
          </div>
          <h3 className="text-2xl font-black text-slate-800">Đăng Nhập Hệ Thống</h3>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Chọn vai trò truy cập để học tập hoặc quản lý
          </p>
        </div>

        {/* Tab Switch Role */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-6">
          <button
            onClick={() => {
              sound.playClick();
              setRole('student');
            }}
            className={`flex-1 py-2.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition ${
              role === 'student'
                ? 'bg-white text-indigo-700 shadow-md'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Học Sinh
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setRole('teacher');
            }}
            className={`flex-1 py-2.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition ${
              role === 'teacher'
                ? 'bg-white text-indigo-700 shadow-md'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Giáo Viên
          </button>
        </div>

        {/* Form Học Sinh */}
        {role === 'student' ? (
          <form onSubmit={handleStudentLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                1. Chọn Lớp Học
              </label>
              <select
                value={selectedClassId}
                onChange={(e) => {
                  setSelectedClassId(e.target.value);
                  setSelectedStudentId('');
                }}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.schoolYear})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                2. Chọn Tên Em Trong Lớp
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">-- Bấm để chọn tên em --</option>
                {filteredStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.avatar} {s.fullName} ({s.totalScore} pts)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                3. Mã PIN Đăng Nhập (Tùy chọn)
              </label>
              <input
                type="password"
                maxLength={4}
                placeholder="Ví dụ: 1234"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500 text-center tracking-widest text-lg"
              />
            </div>

            <button
              type="submit"
              className="mt-2 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" /> ĐĂNG NHẬP VÀO HỌC
            </button>
          </form>
        ) : (
          /* Form Giáo Viên */
          <div className="flex flex-col gap-4">
            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-2xl font-bold text-slate-700 shadow-sm transition flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              Đăng Nhập Với Google (Email Trường)
            </button>

            <div className="flex items-center gap-2 my-1">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-[11px] font-bold text-slate-400 uppercase">Hoặc Email</span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            <form onSubmit={handleTeacherLogin} className="flex flex-col gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Email Giáo Viên
                </label>
                <input
                  type="email"
                  value={teacherEmail}
                  onChange={(e) => setTeacherEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold text-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Mật Khẩu
                </label>
                <input
                  type="password"
                  value={teacherPassword}
                  onChange={(e) => setTeacherPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 font-bold text-slate-800"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-2 py-3 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-base rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-5 h-5" /> ĐĂNG NHẬP GIÁO VIÊN
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
