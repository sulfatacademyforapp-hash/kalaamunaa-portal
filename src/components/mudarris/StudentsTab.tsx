import { useState } from 'react';
import { Pencil, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { AppDatabase, Student } from '../../types';
import { Translations } from '../../i18n/translations';
import { generateId } from '../../utils/url';

interface StudentsTabProps {
  db: AppDatabase;
  onUpdateDb: (updater: (prev: AppDatabase) => AppDatabase) => void;
  onNotify: (msg: string) => void;
  t: Translations;
}

export function StudentsTab({ db, onUpdateDb, onNotify, t }: StudentsTabProps) {
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [classCode, setClassCode] = useState(db.courses[0]?.code || '');
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>(
    db.courses[0]?.id ? [db.courses[0].id] : []
  );
  const [bulkText, setBulkText] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setWhatsapp('');
    setEmail('');
    setClassCode(db.courses[0]?.code || '');
    setSelectedCourseIds(db.courses[0]?.id ? [db.courses[0].id] : []);
  };

  const toggleCourseSelection = (courseId: string) => {
    setSelectedCourseIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanCode = classCode.trim();
    if (!name.trim() || !cleanEmail || !cleanCode) return;

    const payload = {
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      email: cleanEmail,
      classCode: cleanCode,
      courseIds: selectedCourseIds,
    };

    if (editingId) {
      onUpdateDb((prev) => ({
        ...prev,
        students: prev.students.map((s) =>
          s.id === editingId ? { ...s, ...payload } : s
        ),
      }));
    } else {
      onUpdateDb((prev) => ({
        ...prev,
        students: [
          ...prev.students,
          {
            ...payload,
            id: generateId('stu'),
            enrolledAt: new Date().toISOString(),
          },
        ],
      }));
    }
    resetForm();
    onNotify(t.mudarris.common.saved);
  };

  const handleBulkAdd = () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const defaultCode = classCode.trim() || db.courses[0]?.code || 'KLM-01';
    const newStudents: Student[] = [];

    lines.forEach((line) => {
      const parts = line.split(',').map((p) => p.trim());
      if (parts.length >= 3) {
        const [pName, pWa, pEmail] = parts;
        if (pName && pEmail) {
          newStudents.push({
            id: generateId('stu'),
            name: pName,
            whatsapp: pWa || '',
            email: pEmail.toLowerCase(),
            classCode: defaultCode,
            courseIds: [...selectedCourseIds],
            enrolledAt: new Date().toISOString(),
          });
        }
      }
    });

    if (newStudents.length === 0) return;

    onUpdateDb((prev) => ({
      ...prev,
      students: [...prev.students, ...newStudents],
    }));
    setBulkText('');
    onNotify(`${newStudents.length} ${t.mudarris.studentsTab.quickBulkSuccess}`);
  };

  const handleEdit = (student: Student) => {
    setEditingId(student.id);
    setName(student.name);
    setWhatsapp(student.whatsapp);
    setEmail(student.email);
    setClassCode(student.classCode);
    setSelectedCourseIds(student.courseIds);
  };

  const handleDelete = (studentId: string) => {
    if (!window.confirm(t.mudarris.common.confirmDelete)) return;
    onUpdateDb((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== studentId),
    }));
    onNotify(t.mudarris.common.deleted);
  };

  const handleResetProgress = (studentEmail: string) => {
    if (!window.confirm(t.mudarris.studentsTab.resetProgressConfirm)) return;
    onUpdateDb((prev) => ({
      ...prev,
      progress: prev.progress.filter(
        (p) => p.studentEmail.toLowerCase() !== studentEmail.toLowerCase()
      ),
    }));
    onNotify(t.mudarris.common.saved);
  };

  const filtered = db.students.filter((s) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.classCode.toLowerCase().includes(q) ||
      s.whatsapp.toLowerCase().includes(q)
    );
  });

  const getStudentProgressSummary = (student: Student) => {
    const assignedLessons = db.lessons.filter((l) =>
      student.courseIds.includes(l.courseId)
    );
    if (assignedLessons.length === 0) return '—';
    let watched = 0;
    student.courseIds.forEach((cid) => {
      const rec = db.progress.find(
        (p) =>
          p.studentEmail.toLowerCase() === student.email.toLowerCase() &&
          p.courseId === cid
      );
      if (rec) {
        watched += rec.watchedLessonIds.filter((lid) =>
          assignedLessons.some((l) => l.id === lid)
        ).length;
      }
    });
    const pct = Math.round((watched / assignedLessons.length) * 100);
    return `${watched}/${assignedLessons.length} (${pct}%)`;
  };

  const inputClass =
    'w-full px-3 py-2 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]';
  const labelClass = 'block text-xs font-semibold text-[#111026] mb-1';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F025F]">{t.mudarris.studentsTab.title}</h2>
          <p className="text-sm text-[#525370] mt-0.5">{t.mudarris.studentsTab.subtitle}</p>
        </div>
        <div className="bg-white border border-[#E2E4F0] rounded-xl px-5 py-3 shrink-0">
          <p className="text-xs text-[#525370]">{t.mudarris.studentsTab.totalStudentsLabel}</p>
          <p className="text-2xl font-bold text-[#0F025F] tabular-nums leading-tight mt-0.5">
            {db.students.length}
          </p>
        </div>
      </div>

      {/* Add / Edit Single Student Form */}
      <form
        onSubmit={handleSaveStudent}
        className="bg-white border border-[#E2E4F0] rounded-xl p-6 space-y-4"
      >
        <h3 className="text-sm font-bold text-[#0F025F]">
          {editingId
            ? t.mudarris.studentsTab.editStudent
            : t.mudarris.studentsTab.addStudent}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className={labelClass}>{t.mudarris.studentsTab.name}</label>
            <input
              required
              placeholder="Ahmad Fauzi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.studentsTab.whatsapp}</label>
            <input
              placeholder="081234567890"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className={`${inputClass} tabular-nums`}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.studentsTab.email}</label>
            <input
              required
              type="email"
              placeholder="ahmad@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.mudarris.studentsTab.classCode}</label>
            <input
              required
              placeholder="KLM-NAHWU-01"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              className={`${inputClass} tabular-nums`}
            />
          </div>
        </div>

        <div>
          <p className={labelClass}>{t.mudarris.studentsTab.assignedCourses}</p>
          <div className="flex flex-wrap gap-3 mt-1.5">
            {db.courses.map((course) => (
              <label
                key={course.id}
                className="inline-flex items-center gap-2 text-xs text-[#111026] bg-[#F7F8FC] border border-[#E2E4F0] rounded-lg px-3 py-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCourseIds.includes(course.id)}
                  onChange={() => toggleCourseSelection(course.id)}
                  className="w-3.5 h-3.5 accent-[#0F025F]"
                />
                <span>{course.titleId}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>
              {editingId ? t.mudarris.common.save : t.mudarris.studentsTab.addStudent}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2.5 text-sm font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg cursor-pointer"
            >
              {t.mudarris.common.cancel}
            </button>
          )}
        </div>

        {/* Quick Bulk Paste: Nama, Nomor WhatsApp, Email */}
        <div className="pt-5 mt-5 border-t border-[#E2E4F0] space-y-2.5">
          <p className="text-xs font-bold text-[#0F025F]">
            {t.mudarris.studentsTab.quickBulkTitle}
          </p>
          <p className="text-xs text-[#525370]">{t.mudarris.studentsTab.quickBulkHint}</p>
          <textarea
            rows={3}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={t.mudarris.studentsTab.quickBulkPlaceholder}
            className={inputClass}
          />
          <button
            type="button"
            onClick={handleBulkAdd}
            className="px-4 py-2 text-xs font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9] cursor-pointer"
          >
            {t.mudarris.studentsTab.quickBulkBtn}
          </button>
        </div>
      </form>

      {/* Search & Students Table */}
      <div className="bg-white border border-[#E2E4F0] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[#E2E4F0] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#525370] shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.mudarris.studentsTab.searchPlaceholder}
            aria-label={t.mudarris.studentsTab.searchPlaceholder}
            className="w-full text-sm outline-none text-[#111026] placeholder:text-[#8E90AA]"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#525370]">
            {t.mudarris.studentsTab.noStudents}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7F8FC] border-b border-[#E2E4F0] text-xs font-semibold text-[#525370]">
                <tr>
                  <th className="px-4 py-3">{t.mudarris.studentsTab.name}</th>
                  <th className="px-4 py-3">{t.mudarris.studentsTab.whatsapp}</th>
                  <th className="px-4 py-3">{t.mudarris.studentsTab.email}</th>
                  <th className="px-4 py-3">{t.mudarris.studentsTab.classCode}</th>
                  <th className="px-4 py-3">{t.mudarris.studentsTab.progressCol}</th>
                  <th className="px-4 py-3 text-right">{t.mudarris.studentsTab.actionsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E4F0]">
                {filtered.map((student) => (
                  <tr key={student.id} className="hover:bg-[#F7F8FC]">
                    <td className="px-4 py-3.5 font-semibold text-[#111026] whitespace-nowrap">
                      {student.name}
                    </td>
                    <td className="px-4 py-3.5 text-[#525370] tabular-nums whitespace-nowrap">
                      {student.whatsapp || '—'}
                    </td>
                    <td className="px-4 py-3.5 text-[#525370] whitespace-nowrap">
                      {student.email}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#0F025F] tabular-nums whitespace-nowrap">
                      {student.classCode}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#525370] tabular-nums whitespace-nowrap">
                      {getStudentProgressSummary(student)}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleResetProgress(student.email)}
                          className="p-1.5 text-[#525370] hover:text-[#0F025F] border border-[#E2E4F0] rounded-lg cursor-pointer"
                          title={t.mudarris.studentsTab.resetProgress}
                          aria-label={t.mudarris.studentsTab.resetProgress}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEdit(student)}
                          className="p-1.5 text-[#525370] hover:text-[#0F025F] border border-[#E2E4F0] rounded-lg cursor-pointer"
                          aria-label={t.mudarris.common.edit}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(student.id)}
                          className="p-1.5 text-[#525370] hover:text-red-700 border border-[#E2E4F0] rounded-lg cursor-pointer"
                          aria-label={t.mudarris.common.delete}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
