import React, { useState } from 'react';
import { Plus, Trash2, Edit3, School, Users, Check, X } from 'lucide-react';
import { sound } from '../../utils/sound';

export default function ClassManager({ classes, setClasses, students }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', grade: 3, schoolYear: '2025-2026' });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    sound.playCorrect();
    const newClass = {
      id: `class-${Date.now()}`,
      name: formData.name.trim(),
      grade: Number(formData.grade),
      studentCount: 0,
      schoolYear: formData.schoolYear
    };

    setClasses([newClass, ...classes]);
    setFormData({ name: '', grade: 3, schoolYear: '2025-2026' });
    setIsAdding(false);
  };

  const handleEdit = (cls) => {
    setEditingId(cls.id);
    setFormData({ name: cls.name, grade: cls.grade, schoolYear: cls.schoolYear });
  };

  const handleSaveEdit = (id) => {
    sound.playClick();
    setClasses(
      classes.map((c) =>
        c.id === id
          ? { ...c, name: formData.name, grade: Number(formData.grade), schoolYear: formData.schoolYear }
          : c
      )
    );
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lớp học này? Tất cả học sinh thuộc lớp cũng sẽ bị xóa.')) {
      sound.playWrong();
      setClasses(classes.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 shadow-xl border-2 border-indigo-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-indigo-100">
        <div>
          <h2 className="text-2xl font-extrabold text-indigo-900 flex items-center gap-2">
            <School className="w-7 h-7 text-indigo-600" /> Quản Lý Danh Sách Lớp Học
          </h2>
          <p className="text-sm font-medium text-slate-500">Tạo mới, chỉnh sửa và quản lý các lớp học trong trường</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Thêm Lớp Mới
        </button>
      </div>

      {/* Form Thêm Lớp Mới */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-indigo-50 p-5 rounded-2xl border border-indigo-200 mb-6 flex flex-wrap gap-4 items-end animate-fadeIn">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-1">Tên Lớp Học</label>
            <input
              type="text"
              placeholder="Ví dụ: Lớp 3C, Lớp 5A..."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 bg-white rounded-xl border border-indigo-300 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="w-32">
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-1">Khối Lớp</label>
            <select
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              className="w-full px-3 py-2 bg-white rounded-xl border border-indigo-300 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value={3}>Khối 3</option>
              <option value={4}>Khối 4</option>
              <option value={5}>Khối 5</option>
            </select>
          </div>
          <div className="w-40">
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-1">Năm Học</label>
            <input
              type="text"
              value={formData.schoolYear}
              onChange={(e) => setFormData({ ...formData, schoolYear: e.target.value })}
              className="w-full px-3 py-2 bg-white rounded-xl border border-indigo-300 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow">
              Lưu Lớp
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2.5 bg-slate-300 hover:bg-slate-400 text-slate-700 font-bold rounded-xl">
              Hủy
            </button>
          </div>
        </form>
      )}

      {/* Danh sách Lớp */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((cls) => {
          const count = students.filter((s) => s.classId === cls.id).length;
          const isEditing = editingId === cls.id;

          return (
            <div key={cls.id} className="bg-white rounded-2xl p-5 border-2 border-indigo-100 shadow-sm hover:shadow-md transition">
              {isEditing ? (
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-3 py-1.5 border border-indigo-300 rounded-lg font-bold"
                  />
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleSaveEdit(cls.id)} className="p-2 bg-emerald-500 text-white rounded-lg">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => setEditingId(null)} className="p-2 bg-slate-300 text-slate-700 rounded-lg">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full">
                      Khối {cls.grade}
                    </span>
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(cls)} className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-indigo-50">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cls.id)} className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-rose-50">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-800 mb-1">{cls.name}</h3>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mt-3 pt-3 border-t border-slate-100">
                    <span className="flex items-center gap-1 text-indigo-600">
                      <Users className="w-4 h-4" /> {count} Học sinh
                    </span>
                    <span>Năm học: {cls.schoolYear}</span>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
