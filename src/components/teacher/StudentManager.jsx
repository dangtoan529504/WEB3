import React, { useState } from 'react';
import { UserPlus, Trash2, Edit3, Award, Users, Search, Check, X } from 'lucide-react';
import { sound } from '../../utils/sound';

export default function StudentManager({ students, setStudents, classes }) {
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    classId: classes[0]?.id || '',
    avatar: '👦'
  });

  const avatars = ['👦', '👧', '🧑‍🎓', '🦁', '🐱', '🤖', '🚀', '⭐'];
  const badgeOptions = [
    '🥇 Thần Đồng Gõ Phím',
    '🐝 Bậc Thầy Luyện Chuột',
    '⚙️ KTS Phần Cứng',
    '⭐ Rồng Con Thông Thái'
  ];

  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim()) return;

    sound.playCorrect();
    const cls = classes.find((c) => c.id === formData.classId);
    const newStudent = {
      id: `stu-${Date.now()}`,
      fullName: formData.fullName.trim(),
      classId: formData.classId,
      className: cls ? cls.name : 'Lớp chưa xếp',
      totalScore: 0,
      avatar: formData.avatar,
      badges: []
    };

    setStudents([newStudent, ...students]);
    setFormData({ fullName: '', classId: classes[0]?.id || '', avatar: '👦' });
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa học sinh này khỏi hệ thống?')) {
      sound.playWrong();
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const toggleBadge = (studentId, badge) => {
    sound.playClick();
    setStudents(
      students.map((s) => {
        if (s.id === studentId) {
          const hasBadge = s.badges.includes(badge);
          const newBadges = hasBadge ? s.badges.filter((b) => b !== badge) : [...s.badges, badge];
          return { ...s, badges: newBadges };
        }
        return s;
      })
    );
  };

  const filteredStudents = students.filter((s) => {
    const matchesClass = selectedClass === 'all' || s.classId === selectedClass;
    const matchesQuery = s.fullName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesQuery;
  });

  return (
    <div className="glass-card rounded-3xl p-6 shadow-xl border-2 border-emerald-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-emerald-100">
        <div>
          <h2 className="text-2xl font-extrabold text-emerald-900 flex items-center gap-2">
            <Users className="w-7 h-7 text-emerald-600" /> Quản Lý Danh Sách Học Sinh
          </h2>
          <p className="text-sm font-medium text-slate-500">Quản lý tài khoản học sinh, cộng điểm & cấp huy hiệu thi đua</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
        >
          <UserPlus className="w-5 h-5" /> Thêm Học Sinh
        </button>
      </div>

      {/* Lọc & Tìm Kiếm */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên học sinh..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-2xl border border-emerald-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="w-full sm:w-56">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full px-4 py-2.5 bg-white rounded-2xl border border-emerald-200 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Tất cả lớp học ({students.length})</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Form Thêm Học Sinh */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 mb-6 flex flex-wrap gap-4 items-end animate-fadeIn">
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">Họ và Tên Học Sinh</label>
            <input
              type="text"
              placeholder="Nhập họ tên đầy đủ..."
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-2 bg-white rounded-xl border border-emerald-300 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <div className="w-48">
            <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">Lớp Học</label>
            <select
              value={formData.classId}
              onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
              className="w-full px-3 py-2 bg-white rounded-xl border border-emerald-300 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="w-36">
            <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">Biểu Tượng Avatar</label>
            <select
              value={formData.avatar}
              onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
              className="w-full px-3 py-2 bg-white rounded-xl border border-emerald-300 font-bold text-xl"
            >
              {avatars.map((a) => (
                <option key={a} value={a}>
                  {a} Avatar
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow">
              Lưu Học Sinh
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2.5 bg-slate-300 hover:bg-slate-400 text-slate-700 font-bold rounded-xl">
              Hủy
            </button>
          </div>
        </form>
      )}

      {/* Bảng Danh Sách Học Sinh */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-emerald-50/80 text-emerald-900 text-xs font-extrabold uppercase tracking-wider border-b border-emerald-200">
              <th className="p-4">Học Sinh</th>
              <th className="p-4">Lớp</th>
              <th className="p-4">Điểm Tích Lũy</th>
              <th className="p-4">Huy Hiệu Thi Đua</th>
              <th className="p-4 text-center">Thao Tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm font-semibold">
            {filteredStudents.map((stu) => (
              <tr key={stu.id} className="hover:bg-slate-50 transition">
                <td className="p-4 flex items-center gap-3">
                  <span className="text-2xl bg-amber-100 p-2 rounded-2xl">{stu.avatar}</span>
                  <div>
                    <span className="font-extrabold text-slate-800 block">{stu.fullName}</span>
                    <span className="text-[11px] text-slate-400">ID: {stu.id}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full">
                    {stu.className}
                  </span>
                </td>
                <td className="p-4 font-black text-emerald-600 text-base">{stu.totalScore} pts</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {badgeOptions.map((bg) => {
                      const active = stu.badges.includes(bg);
                      return (
                        <button
                          key={bg}
                          onClick={() => toggleBadge(stu.id, bg)}
                          className={`text-[11px] px-2 py-0.5 rounded-lg border font-bold transition ${
                            active
                              ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-sm'
                              : 'bg-slate-100 text-slate-400 border-slate-200 hover:border-amber-300'
                          }`}
                        >
                          {bg}
                        </button>
                      );
                    })}
                  </div>
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => handleDelete(stu.id)}
                    className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition"
                    title="Xóa học sinh"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
