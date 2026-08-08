import React, { useState } from 'react';
import { PlusCircle, Trash2, Edit3, HelpCircle, Check, BookOpen, AlertCircle } from 'lucide-react';
import { sound } from '../../utils/sound';

export default function QuestionManager({ questions, setQuestions }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    topic: 'Máy tính em làm quen',
    questionText: '',
    options: ['', '', '', ''],
    correctOption: 0,
    difficulty: 'easy'
  });

  const topics = [
    'Máy tính em làm quen',
    'Bàn phím & Chuột',
    'Internet an toàn',
    'Thuật toán & Lập trình'
  ];

  const handleOptionChange = (idx, value) => {
    const updated = [...formData.options];
    updated[idx] = value;
    setFormData({ ...formData, options: updated });
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    if (!formData.questionText.trim() || formData.options.some((opt) => !opt.trim())) {
      alert('Vui lòng nhập nội dung câu hỏi và đầy đủ 4 đáp án lựa chọn!');
      return;
    }

    sound.playCorrect();
    const newQuestion = {
      id: `q-${Date.now()}`,
      topic: formData.topic,
      questionText: formData.questionText.trim(),
      options: formData.options.map((o) => o.trim()),
      correctOption: Number(formData.correctOption),
      difficulty: formData.difficulty
    };

    setQuestions([newQuestion, ...questions]);
    setFormData({
      topic: 'Máy tính em làm quen',
      questionText: '',
      options: ['', '', '', ''],
      correctOption: 0,
      difficulty: 'easy'
    });
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa câu hỏi này khỏi Ngân hàng câu hỏi?')) {
      sound.playWrong();
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 shadow-xl border-2 border-purple-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-purple-100">
        <div>
          <h2 className="text-2xl font-extrabold text-purple-900 flex items-center gap-2">
            <HelpCircle className="w-7 h-7 text-purple-600" /> Ngân Hàng Câu Hỏi Trắc Nghiệm
          </h2>
          <p className="text-sm font-medium text-slate-500">Soạn thảo, quản lý câu hỏi trắc nghiệm Tin học cho học sinh</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow transition flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" /> Thêm Câu Hỏi Mới
        </button>
      </div>

      {/* Form Soạn Câu Hỏi Mới */}
      {isAdding && (
        <form onSubmit={handleCreateQuestion} className="bg-purple-50 p-6 rounded-3xl border border-purple-200 mb-6 flex flex-col gap-4 animate-fadeIn">
          <h3 className="text-lg font-extrabold text-purple-900">📝 Soạn Thảo Câu Hỏi Trắc Nghiệm Mới</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-purple-900 uppercase mb-1">Chủ Đề Bài Học</label>
              <select
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                className="w-full px-4 py-2.5 bg-white rounded-xl border border-purple-300 font-bold focus:ring-2 focus:ring-purple-500"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-purple-900 uppercase mb-1">Mức Độ Khó</label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full px-4 py-2.5 bg-white rounded-xl border border-purple-300 font-bold focus:ring-2 focus:ring-purple-500"
              >
                <option value="easy">Dễ (Học sinh lớp 3)</option>
                <option value="medium">Trung bình</option>
                <option value="hard">Thử thách (Khó)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-purple-900 uppercase mb-1">Nội Dung Câu Hỏi</label>
            <textarea
              rows={3}
              placeholder="Nhập nội dung câu hỏi trắc nghiệm..."
              value={formData.questionText}
              onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
              className="w-full px-4 py-3 bg-white rounded-xl border border-purple-300 font-semibold focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {formData.options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-purple-200">
                <input
                  type="radio"
                  name="correctOption"
                  checked={formData.correctOption === idx}
                  onChange={() => setFormData({ ...formData, correctOption: idx })}
                  className="w-5 h-5 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  title="Chọn đáp án đúng"
                />
                <span className="font-bold text-purple-800 text-sm">{String.fromCharCode(65 + idx)}:</span>
                <input
                  type="text"
                  placeholder={`Đáp án ${String.fromCharCode(65 + idx)}...`}
                  value={opt}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  className="flex-1 text-sm font-medium focus:outline-none"
                  required
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-purple-700 font-semibold italic flex items-center gap-1">
            <AlertCircle className="w-4 h-4 text-purple-600" /> Tích vào ô tròn bên trái để đánh dấu là ĐÁP ÁN ĐÚNG.
          </p>

          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={() => setIsAdding(false)} className="px-5 py-2.5 bg-slate-300 hover:bg-slate-400 text-slate-700 font-bold rounded-xl">
              Hủy
            </button>
            <button type="submit" className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow">
              Lưu Vào Ngân Hàng
            </button>
          </div>
        </form>
      )}

      {/* Danh sách Câu Hỏi Hiện Có */}
      <div className="flex flex-col gap-4">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white rounded-2xl p-5 border-2 border-purple-100 shadow-sm relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black px-3 py-1 bg-purple-100 text-purple-800 rounded-full">
                  Câu {index + 1}
                </span>
                <span className="text-xs font-bold px-3 py-1 bg-sky-100 text-sky-800 rounded-full">
                  {q.topic}
                </span>
              </div>
              <button onClick={() => handleDelete(q.id)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <h4 className="text-base font-extrabold text-slate-800 mb-3">{q.questionText}</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold">
              {q.options.map((opt, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl border flex items-center justify-between ${
                    idx === q.correctOption
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <span>
                    <strong>{String.fromCharCode(65 + idx)}:</strong> {opt}
                  </span>
                  {idx === q.correctOption && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
