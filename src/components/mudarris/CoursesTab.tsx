import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { AppDatabase, Course, CourseLanguage, Currency, Lesson } from '../../types';
import { Translations } from '../../i18n/translations';
import { formatPrice, generateId } from '../../utils/url';
import { COURSE_IMG_FOUNDATION } from '../../data/seed';

interface CoursesTabProps {
  db: AppDatabase;
  onUpdateDb: (updater: (prev: AppDatabase) => AppDatabase) => void;
  onNotify: (msg: string) => void;
  t: Translations;
}

const emptyCourseForm = (): Omit<Course, 'id' | 'createdAt'> => ({
  code: '',
  titleId: '',
  titleEn: '',
  arabicTitle: '',
  mudarrisName: '',
  instructionLang: 'id',
  levelId: 'Pemula',
  levelEn: 'Beginner',
  currency: 'IDR',
  price: 350000,
  descriptionId: '',
  descriptionEn: '',
  outcomesId: [],
  outcomesEn: [],
  coverImage: COURSE_IMG_FOUNDATION,
  evaluationUrl: '',
  certificateUrl: '',
  isActive: true,
});

const emptyLessonForm = (courseId: string, order: number): Omit<Lesson, 'id'> => ({
  courseId,
  order,
  titleId: '',
  titleEn: '',
  descriptionId: '',
  descriptionEn: '',
  youtubeUrl: '',
  duration: '',
  quizUrl: '',
});

export function CoursesTab({ db, onUpdateDb, onNotify, t }: CoursesTabProps) {
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(
    db.courses[0]?.id || null
  );
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseForm, setCourseForm] = useState(emptyCourseForm());
  const [outcomesIdText, setOutcomesIdText] = useState('');
  const [outcomesEnText, setOutcomesEnText] = useState('');

  const [lessonFormCourseId, setLessonFormCourseId] = useState<string | null>(null);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [lessonForm, setLessonForm] = useState<Omit<Lesson, 'id'>>(emptyLessonForm('', 1));

  const openAddCourse = () => {
    setEditingCourseId(null);
    setCourseForm(emptyCourseForm());
    setOutcomesIdText('');
    setOutcomesEnText('');
    setShowCourseForm(true);
  };

  const openEditCourse = (course: Course) => {
    setEditingCourseId(course.id);
    setCourseForm({
      code: course.code,
      titleId: course.titleId,
      titleEn: course.titleEn,
      arabicTitle: course.arabicTitle,
      mudarrisName: course.mudarrisName || '',
      instructionLang: course.instructionLang,
      levelId: course.levelId,
      levelEn: course.levelEn,
      currency: course.currency === 'USD' ? 'USD' : 'IDR',
      price: course.price,
      descriptionId: course.descriptionId,
      descriptionEn: course.descriptionEn,
      outcomesId: course.outcomesId,
      outcomesEn: course.outcomesEn,
      coverImage: course.coverImage,
      evaluationUrl: course.evaluationUrl,
      certificateUrl: course.certificateUrl,
      isActive: course.isActive,
    });
    setOutcomesIdText(course.outcomesId.join('\n'));
    setOutcomesEnText(course.outcomesEn.join('\n'));
    setShowCourseForm(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const outcomesId = outcomesIdText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const outcomesEn = outcomesEnText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      ...courseForm,
      code: courseForm.code.trim(),
      titleId: courseForm.titleId.trim(),
      titleEn: courseForm.titleEn.trim() || courseForm.titleId.trim(),
      arabicTitle: courseForm.arabicTitle.trim(),
      mudarrisName: courseForm.mudarrisName.trim(),
      levelId: courseForm.levelId.trim(),
      levelEn: courseForm.levelEn.trim() || courseForm.levelId.trim(),
      descriptionId: courseForm.descriptionId.trim(),
      descriptionEn: courseForm.descriptionEn.trim() || courseForm.descriptionId.trim(),
      outcomesId,
      outcomesEn: outcomesEn.length > 0 ? outcomesEn : outcomesId,
      coverImage: courseForm.coverImage.trim(),
      evaluationUrl: courseForm.evaluationUrl.trim(),
      certificateUrl: courseForm.certificateUrl.trim(),
      currency: courseForm.currency === 'USD' ? ('USD' as Currency) : ('IDR' as Currency),
      price: Math.max(0, Number(courseForm.price) || 0),
    };

    if (editingCourseId) {
      onUpdateDb((prev) => ({
        ...prev,
        courses: prev.courses.map((c) =>
          c.id === editingCourseId ? { ...c, ...payload } : c
        ),
      }));
    } else {
      const newId = generateId('course');
      onUpdateDb((prev) => ({
        ...prev,
        courses: [
          ...prev.courses,
          {
            ...payload,
            id: newId,
            createdAt: new Date().toISOString(),
          },
        ],
      }));
      setExpandedCourseId(newId);
    }

    setShowCourseForm(false);
    setEditingCourseId(null);
    onNotify(t.mudarris.common.saved);
  };

  const handleDeleteCourse = (courseId: string) => {
    if (!window.confirm(t.mudarris.common.confirmDelete)) return;
    onUpdateDb((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
      lessons: prev.lessons.filter((l) => l.courseId !== courseId),
      students: prev.students.map((s) => ({
        ...s,
        courseIds: s.courseIds.filter((id) => id !== courseId),
      })),
      progress: prev.progress.filter((p) => p.courseId !== courseId),
    }));
    onNotify(t.mudarris.common.deleted);
  };

  const openAddLesson = (courseId: string) => {
    const existing = db.lessons.filter((l) => l.courseId === courseId);
    setEditingLessonId(null);
    setLessonFormCourseId(courseId);
    setLessonForm(emptyLessonForm(courseId, existing.length + 1));
  };

  const openEditLesson = (lesson: Lesson) => {
    setEditingLessonId(lesson.id);
    setLessonFormCourseId(lesson.courseId);
    setLessonForm({
      courseId: lesson.courseId,
      order: lesson.order,
      titleId: lesson.titleId,
      titleEn: lesson.titleEn,
      descriptionId: lesson.descriptionId,
      descriptionEn: lesson.descriptionEn,
      youtubeUrl: lesson.youtubeUrl,
      duration: lesson.duration,
      quizUrl: lesson.quizUrl,
    });
  };

  const handleSaveLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonFormCourseId) return;
    const payload = {
      ...lessonForm,
      courseId: lessonFormCourseId,
      titleId: lessonForm.titleId.trim(),
      titleEn: lessonForm.titleEn.trim() || lessonForm.titleId.trim(),
      descriptionId: lessonForm.descriptionId.trim(),
      descriptionEn: lessonForm.descriptionEn.trim() || lessonForm.descriptionId.trim(),
      youtubeUrl: lessonForm.youtubeUrl.trim(),
      duration: lessonForm.duration.trim(),
      quizUrl: lessonForm.quizUrl.trim(),
    };

    if (editingLessonId) {
      onUpdateDb((prev) => ({
        ...prev,
        lessons: prev.lessons.map((l) =>
          l.id === editingLessonId ? { ...l, ...payload } : l
        ),
      }));
    } else {
      onUpdateDb((prev) => ({
        ...prev,
        lessons: [...prev.lessons, { ...payload, id: generateId('les') }],
      }));
    }

    setLessonFormCourseId(null);
    setEditingLessonId(null);
    onNotify(t.mudarris.common.saved);
  };

  const handleDeleteLesson = (lessonId: string) => {
    if (!window.confirm(t.mudarris.common.confirmDelete)) return;
    onUpdateDb((prev) => ({
      ...prev,
      lessons: prev.lessons.filter((l) => l.id !== lessonId),
      progress: prev.progress.map((p) => ({
        ...p,
        watchedLessonIds: p.watchedLessonIds.filter((id) => id !== lessonId),
        completedQuizLessonIds: p.completedQuizLessonIds.filter((id) => id !== lessonId),
        lastLessonId: p.lastLessonId === lessonId ? '' : p.lastLessonId,
      })),
    }));
    onNotify(t.mudarris.common.deleted);
  };

  const handleMoveLesson = (courseId: string, lessonId: string, dir: -1 | 1) => {
    const courseLessons = db.lessons
      .filter((l) => l.courseId === courseId)
      .sort((a, b) => a.order - b.order);
    const idx = courseLessons.findIndex((l) => l.id === lessonId);
    const targetIdx = idx + dir;
    if (idx < 0 || targetIdx < 0 || targetIdx >= courseLessons.length) return;

    const reordered = [...courseLessons];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    const orderMap = new Map(reordered.map((l, i) => [l.id, i + 1]));

    onUpdateDb((prev) => ({
      ...prev,
      lessons: prev.lessons.map((l) =>
        orderMap.has(l.id) ? { ...l, order: orderMap.get(l.id)! } : l
      ),
    }));
  };

  const inputClass =
    'w-full px-3 py-2 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026]';
  const labelClass = 'block text-xs font-semibold text-[#111026] mb-1';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F025F]">{t.mudarris.coursesTab.title}</h2>
          <p className="text-sm text-[#525370] mt-0.5">{t.mudarris.coursesTab.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openAddCourse}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.mudarris.coursesTab.addCourse}</span>
        </button>
      </div>

      {/* Add / Edit Course Form */}
      {showCourseForm && (
        <form
          onSubmit={handleSaveCourse}
          className="bg-white border border-[#0F025F]/25 rounded-xl p-6 space-y-5"
        >
          <h3 className="text-base font-bold text-[#0F025F]">
            {editingCourseId
              ? t.mudarris.coursesTab.editCourse
              : t.mudarris.coursesTab.addCourse}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.courseTitleId}</label>
              <input
                required
                value={courseForm.titleId}
                onChange={(e) => setCourseForm({ ...courseForm, titleId: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.courseTitleEn}</label>
              <input
                value={courseForm.titleEn}
                onChange={(e) => setCourseForm({ ...courseForm, titleEn: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.arabicTitle}</label>
              <input
                dir="rtl"
                value={courseForm.arabicTitle}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, arabicTitle: e.target.value })
                }
                className={`${inputClass} font-arabic`}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.mudarrisName}</label>
              <input
                placeholder={t.mudarris.coursesTab.mudarrisNamePlaceholder}
                value={courseForm.mudarrisName}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, mudarrisName: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.courseCode}</label>
              <input
                required
                placeholder="KLM-AR-101"
                value={courseForm.code}
                onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.instructionLang}</label>
              <select
                value={courseForm.instructionLang}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    instructionLang: e.target.value as CourseLanguage,
                  })
                }
                className={inputClass}
              >
                <option value="id">{t.courses.langId}</option>
                <option value="en">{t.courses.langEn}</option>
                <option value="both">{t.courses.langBoth}</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{t.mudarris.coursesTab.levelId}</label>
                <input
                  value={courseForm.levelId}
                  onChange={(e) => setCourseForm({ ...courseForm, levelId: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.mudarris.coursesTab.levelEn}</label>
                <input
                  value={courseForm.levelEn}
                  onChange={(e) => setCourseForm({ ...courseForm, levelEn: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.currency}</label>
              <select
                value={courseForm.currency}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    currency: e.target.value as Currency,
                  })
                }
                className={inputClass}
              >
                <option value="IDR">{t.mudarris.coursesTab.currencyIdrOption}</option>
                <option value="USD">{t.mudarris.coursesTab.currencyUsdOption}</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>
                {t.mudarris.coursesTab.price} ({courseForm.currency})
              </label>
              <input
                type="number"
                required
                min={0}
                step={courseForm.currency === 'USD' ? '0.01' : '1'}
                value={courseForm.price}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, price: Number(e.target.value) })
                }
                className={`${inputClass} tabular-nums`}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.descId}</label>
              <textarea
                rows={3}
                value={courseForm.descriptionId}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, descriptionId: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.descEn}</label>
              <textarea
                rows={3}
                value={courseForm.descriptionEn}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, descriptionEn: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>
                {t.mudarris.coursesTab.outcomesId}{' '}
                <span className="font-normal text-[#525370]">
                  ({t.mudarris.coursesTab.outcomesHint})
                </span>
              </label>
              <textarea
                rows={3}
                value={outcomesIdText}
                onChange={(e) => setOutcomesIdText(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>
                {t.mudarris.coursesTab.outcomesEn}{' '}
                <span className="font-normal text-[#525370]">
                  ({t.mudarris.coursesTab.outcomesHint})
                </span>
              </label>
              <textarea
                rows={3}
                value={outcomesEnText}
                onChange={(e) => setOutcomesEnText(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.evaluationUrl}</label>
              <input
                type="url"
                placeholder="https://docs.google.com/forms/..."
                value={courseForm.evaluationUrl}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, evaluationUrl: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.mudarris.coursesTab.certificateUrl}</label>
              <input
                type="url"
                placeholder="https://docs.google.com/forms/..."
                value={courseForm.certificateUrl}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, certificateUrl: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>{t.mudarris.coursesTab.coverImage}</label>
              <input
                value={courseForm.coverImage}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, coverImage: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#111026] cursor-pointer">
            <input
              type="checkbox"
              checked={courseForm.isActive}
              onChange={(e) =>
                setCourseForm({ ...courseForm, isActive: e.target.checked })
              }
              className="w-4 h-4 accent-[#0F025F]"
            />
            <span>{t.mudarris.coursesTab.isActive}</span>
          </label>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] cursor-pointer"
            >
              {t.mudarris.common.save}
            </button>
            <button
              type="button"
              onClick={() => setShowCourseForm(false)}
              className="px-5 py-2.5 text-sm font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg hover:bg-[#F7F8FC] cursor-pointer"
            >
              {t.mudarris.common.cancel}
            </button>
          </div>
        </form>
      )}

      {/* Course Cards List with Expandable Lesson Manager */}
      <div className="space-y-4">
        {db.courses.map((course) => {
          const isExpanded = expandedCourseId === course.id;
          const lessons = db.lessons
            .filter((l) => l.courseId === course.id)
            .sort((a, b) => a.order - b.order);

          return (
            <div
              key={course.id}
              className="bg-white border border-[#E2E4F0] rounded-xl overflow-hidden"
            >
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#525370]">
                    <span className="font-semibold text-[#0F025F] tabular-nums">
                      {course.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {course.instructionLang === 'en'
                        ? t.courses.langEn
                        : course.instructionLang === 'both'
                        ? t.courses.langBoth
                        : t.courses.langId}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatPrice(
                        course.price,
                        course.currency === 'USD' ? 'USD' : 'IDR'
                      )}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        course.isActive ? 'text-emerald-700 font-medium' : 'text-[#8E90AA]'
                      }
                    >
                      {course.isActive
                        ? t.mudarris.common.active
                        : t.mudarris.common.hidden}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#111026] mt-1">
                    {course.titleId}
                  </h3>
                  <p className="text-xs text-[#525370] mt-0.5 tabular-nums">
                    {course.mudarrisName && (
                      <>
                        <span>
                          {t.courses.mudarrisLabel}: {course.mudarrisName}
                        </span>
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    {lessons.length} {t.courses.lessonsCount}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCourseId(isExpanded ? null : course.id)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9] cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>{t.mudarris.coursesTab.hideLessons}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>{t.mudarris.coursesTab.manageLessons}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditCourse(course)}
                    className="p-2 text-[#525370] hover:text-[#0F025F] border border-[#E2E4F0] rounded-lg cursor-pointer"
                    aria-label={t.mudarris.common.edit}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCourse(course.id)}
                    className="p-2 text-[#525370] hover:text-red-700 border border-[#E2E4F0] rounded-lg cursor-pointer"
                    aria-label={t.mudarris.common.delete}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-[#E2E4F0] bg-[#F7F8FC] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#0F025F]">
                      {t.ecourse.lessonsListTitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => openAddLesson(course.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.mudarris.coursesTab.addLesson}</span>
                    </button>
                  </div>

                  {lessonFormCourseId === course.id && (
                    <form
                      onSubmit={handleSaveLesson}
                      className="bg-white border border-[#C9CCE0] rounded-lg p-4 space-y-3"
                    >
                      <p className="text-xs font-bold text-[#0F025F]">
                        {editingLessonId
                          ? t.mudarris.coursesTab.editLesson
                          : t.mudarris.coursesTab.addLesson}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.lessonTitleId}
                          </label>
                          <input
                            required
                            value={lessonForm.titleId}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, titleId: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.lessonTitleEn}
                          </label>
                          <input
                            value={lessonForm.titleEn}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, titleEn: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.youtubeUrl}
                          </label>
                          <input
                            required
                            type="url"
                            placeholder="https://drive.google.com/file/d/.../view"
                            value={lessonForm.youtubeUrl}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, youtubeUrl: e.target.value })
                            }
                            className={inputClass}
                          />
                          <p className="text-[11px] text-[#525370] mt-1 leading-snug">
                            {t.mudarris.coursesTab.videoUrlHint}
                          </p>
                        </div>
                        <div>
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.duration}
                          </label>
                          <input
                            placeholder="15:30"
                            value={lessonForm.duration}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, duration: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.quizUrl}
                          </label>
                          <input
                            type="url"
                            placeholder="https://docs.google.com/forms/..."
                            value={lessonForm.quizUrl}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, quizUrl: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.lessonDescId}
                          </label>
                          <input
                            value={lessonForm.descriptionId}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, descriptionId: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>
                            {t.mudarris.coursesTab.lessonDescEn}
                          </label>
                          <input
                            value={lessonForm.descriptionEn}
                            onChange={(e) =>
                              setLessonForm({ ...lessonForm, descriptionEn: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="submit"
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#0F025F] rounded-lg cursor-pointer"
                        >
                          {t.mudarris.common.save}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLessonFormCourseId(null);
                            setEditingLessonId(null);
                          }}
                          className="px-4 py-2 text-xs font-semibold text-[#525370] border border-[#E2E4F0] rounded-lg cursor-pointer"
                        >
                          {t.mudarris.common.cancel}
                        </button>
                      </div>
                    </form>
                  )}

                  {lessons.length === 0 ? (
                    <p className="text-xs text-[#525370] py-4 text-center">
                      {t.mudarris.coursesTab.noLessons}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {lessons.map((lesson, idx) => (
                        <div
                          key={lesson.id}
                          className="bg-white border border-[#E2E4F0] rounded-lg px-4 py-3 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#111026] truncate">
                              <span className="text-[#B6862D] tabular-nums mr-2">
                                {idx + 1}.
                              </span>
                              {lesson.titleId}
                            </p>
                            <p className="text-xs text-[#525370] truncate mt-0.5">
                              {lesson.duration || '—'}
                              <span aria-hidden="true"> · </span>
                              <span>{lesson.youtubeUrl}</span>
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveLesson(course.id, lesson.id, -1)}
                              className="p-1.5 text-[#525370] hover:text-[#0F025F] disabled:opacity-30 cursor-pointer"
                              aria-label={t.mudarris.common.moveUp}
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === lessons.length - 1}
                              onClick={() => handleMoveLesson(course.id, lesson.id, 1)}
                              className="p-1.5 text-[#525370] hover:text-[#0F025F] disabled:opacity-30 cursor-pointer"
                              aria-label={t.mudarris.common.moveDown}
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditLesson(lesson)}
                              className="p-1.5 text-[#525370] hover:text-[#0F025F] cursor-pointer"
                              aria-label={t.mudarris.common.edit}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLesson(lesson.id)}
                              className="p-1.5 text-[#525370] hover:text-red-700 cursor-pointer"
                              aria-label={t.mudarris.common.delete}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
