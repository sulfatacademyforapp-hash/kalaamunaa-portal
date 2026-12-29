import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  ExternalLink,
  FileText,
  Lock,
  LogOut,
  Play,
} from 'lucide-react';
import {
  AppDatabase,
  Course,
  Lang,
  Student,
  StudentProgressRecord,
} from '../types';
import { Translations } from '../i18n/translations';
import { KALAAMUNAA_LOGO } from '../data/seed';
import { getSafeHref, getVideoEmbedUrl } from '../utils/url';
import { verifyMudarrisCredentials } from '../utils/auth';

function getMaxUnlockedIndex(
  lessons: { id: string }[],
  watchedIds: string[],
  quizDoneIds: string[]
): number {
  if (lessons.length === 0) return -1;
  const firstIncomplete = lessons.findIndex(
    (l) => !watchedIds.includes(l.id) || !quizDoneIds.includes(l.id)
  );
  return firstIncomplete === -1 ? lessons.length - 1 : firstIncomplete;
}

interface ECoursePortalProps {
  db: AppDatabase;
  lang: Lang;
  onUpdateProgress: (record: StudentProgressRecord) => void;
  onMudarrisLogin: () => void;
  t: Translations;
}

export function ECoursePortal({
  db,
  lang,
  onUpdateProgress,
  onMudarrisLogin,
  t,
}: ECoursePortalProps) {
  const [emailInput, setEmailInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [checkingLogin, setCheckingLogin] = useState(false);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [showFinalPanel, setShowFinalPanel] = useState(false);

  const activeStudent: Student | null = useMemo(
    () => db.students.find((s) => s.id === activeStudentId) || null,
    [db.students, activeStudentId]
  );

  const enrolledCourses: Course[] = useMemo(() => {
    if (!activeStudent) return [];
    const byId = db.courses.filter((c) => activeStudent.courseIds.includes(c.id));
    if (byId.length > 0) return byId;
    // Fallback if class code matches a course directly
    return db.courses.filter(
      (c) => c.code.trim().toLowerCase() === activeStudent.classCode.trim().toLowerCase()
    );
  }, [activeStudent, db.courses]);

  const currentCourse =
    enrolledCourses.find((c) => c.id === selectedCourseId) || enrolledCourses[0] || null;

  const courseLessons = useMemo(() => {
    if (!currentCourse) return [];
    return db.lessons
      .filter((l) => l.courseId === currentCourse.id)
      .sort((a, b) => a.order - b.order);
  }, [currentCourse, db.lessons]);

  const currentProgress: StudentProgressRecord | null = useMemo(() => {
    if (!activeStudent || !currentCourse) return null;
    return (
      db.progress.find(
        (p) =>
          p.studentEmail.toLowerCase() === activeStudent.email.toLowerCase() &&
          p.courseId === currentCourse.id
      ) || {
        studentEmail: activeStudent.email.toLowerCase(),
        courseId: currentCourse.id,
        watchedLessonIds: [],
        completedQuizLessonIds: [],
        evaluationDone: false,
        lastLessonId: courseLessons[0]?.id || '',
        updatedAt: new Date().toISOString(),
      }
    );
  }, [activeStudent, currentCourse, db.progress, courseLessons]);

  const pickResumeLesson = (student: Student, course: Course) => {
    const lessons = db.lessons
      .filter((l) => l.courseId === course.id)
      .sort((a, b) => a.order - b.order);
    if (lessons.length === 0) return null;

    const prog = db.progress.find(
      (p) =>
        p.studentEmail.toLowerCase() === student.email.toLowerCase() &&
        p.courseId === course.id
    );
    const maxUnlocked = getMaxUnlockedIndex(
      lessons,
      prog?.watchedLessonIds || [],
      prog?.completedQuizLessonIds || []
    );

    if (prog?.lastLessonId) {
      const lastIdx = lessons.findIndex((l) => l.id === prog.lastLessonId);
      if (lastIdx >= 0 && lastIdx <= maxUnlocked) {
        return prog.lastLessonId;
      }
    }
    return maxUnlocked >= 0 ? lessons[maxUnlocked].id : lessons[0].id;
  };

  const maxUnlockedIndex = useMemo(
    () =>
      getMaxUnlockedIndex(
        courseLessons,
        currentProgress?.watchedLessonIds || [],
        currentProgress?.completedQuizLessonIds || []
      ),
    [courseLessons, currentProgress]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckingLogin(true);
    setLoginError('');

    try {
      const isMudarris = await verifyMudarrisCredentials(emailInput, codeInput);
      if (isMudarris) {
        setEmailInput('');
        setCodeInput('');
        setLoginError('');
        onMudarrisLogin();
        return;
      }

      const cleanEmail = emailInput.trim().toLowerCase();
      const cleanCode = codeInput.trim().toLowerCase();

      const matched = db.students.find(
        (s) =>
          s.email.trim().toLowerCase() === cleanEmail &&
          s.classCode.trim().toLowerCase() === cleanCode
      );

      if (!matched) {
        setLoginError(t.ecourse.loginError);
        return;
      }

      setLoginError('');
      setActiveStudentId(matched.id);
      setShowFinalPanel(false);

      const assigned = db.courses.filter(
        (c) =>
          matched.courseIds.includes(c.id) ||
          c.code.trim().toLowerCase() === matched.classCode.trim().toLowerCase()
      );
      if (assigned.length > 0) {
        setSelectedCourseId(assigned[0].id);
        setSelectedLessonId(pickResumeLesson(matched, assigned[0]));
      } else {
        setSelectedCourseId(null);
        setSelectedLessonId(null);
      }
    } finally {
      setCheckingLogin(false);
    }
  };

  const handleSelectCourse = (course: Course) => {
    if (!activeStudent) return;
    setSelectedCourseId(course.id);
    setSelectedLessonId(pickResumeLesson(activeStudent, course));
    setShowFinalPanel(false);
  };

  const handleSelectLesson = (lessonId: string) => {
    const targetIdx = courseLessons.findIndex((l) => l.id === lessonId);
    if (targetIdx < 0 || targetIdx > maxUnlockedIndex) return;
    setSelectedLessonId(lessonId);
    setShowFinalPanel(false);
    if (currentProgress) {
      onUpdateProgress({
        ...currentProgress,
        lastLessonId: lessonId,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const handleToggleWatched = (lessonId: string) => {
    if (!currentProgress) return;
    const idx = courseLessons.findIndex((l) => l.id === lessonId);
    if (idx < 0 || idx > maxUnlockedIndex) return;

    const isAlreadyWatched = currentProgress.watchedLessonIds.includes(lessonId);
    const updatedWatched = isAlreadyWatched
      ? currentProgress.watchedLessonIds.filter((id) => id !== lessonId)
      : [...currentProgress.watchedLessonIds, lessonId];

    // If unmarking watched, also remove quiz completion and final evaluation to keep sequence consistent
    const updatedQuizzes = isAlreadyWatched
      ? currentProgress.completedQuizLessonIds.filter((id) => id !== lessonId)
      : currentProgress.completedQuizLessonIds;
    const updatedEvaluation = isAlreadyWatched ? false : currentProgress.evaluationDone;

    // Keep lastLessonId on this lesson until BOTH video and quiz are done; clamp if unmarking
    const newMaxUnlocked = getMaxUnlockedIndex(courseLessons, updatedWatched, updatedQuizzes);
    const currentLastIdx = courseLessons.findIndex(
      (l) => l.id === currentProgress.lastLessonId
    );
    const nextLast =
      isAlreadyWatched || currentLastIdx < 0 || currentLastIdx > newMaxUnlocked
        ? courseLessons[Math.min(idx, Math.max(0, newMaxUnlocked))]?.id || lessonId
        : lessonId;

    if (isAlreadyWatched) {
      setShowFinalPanel(false);
      if (selectedLessonId) {
        const selIdx = courseLessons.findIndex((l) => l.id === selectedLessonId);
        if (selIdx > newMaxUnlocked && newMaxUnlocked >= 0) {
          setSelectedLessonId(courseLessons[newMaxUnlocked].id);
        }
      }
    }

    onUpdateProgress({
      ...currentProgress,
      watchedLessonIds: updatedWatched,
      completedQuizLessonIds: updatedQuizzes,
      evaluationDone: updatedEvaluation,
      lastLessonId: nextLast,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleQuizDone = (lessonId: string) => {
    if (!currentProgress) return;
    const idx = courseLessons.findIndex((l) => l.id === lessonId);
    if (idx < 0 || idx > maxUnlockedIndex) return;
    if (!currentProgress.watchedLessonIds.includes(lessonId)) return;

    const isDone = currentProgress.completedQuizLessonIds.includes(lessonId);
    const updatedQuizzes = isDone
      ? currentProgress.completedQuizLessonIds.filter((id) => id !== lessonId)
      : [...currentProgress.completedQuizLessonIds, lessonId];
    const updatedEvaluation = isDone ? false : currentProgress.evaluationDone;

    const newMaxUnlocked = getMaxUnlockedIndex(
      courseLessons,
      currentProgress.watchedLessonIds,
      updatedQuizzes
    );

    let nextLast = lessonId;
    if (!isDone && idx + 1 < courseLessons.length && idx + 1 <= newMaxUnlocked) {
      nextLast = courseLessons[idx + 1].id;
    } else if (isDone && newMaxUnlocked >= 0) {
      nextLast = courseLessons[Math.min(idx, newMaxUnlocked)].id;
      setShowFinalPanel(false);
      if (selectedLessonId) {
        const selIdx = courseLessons.findIndex((l) => l.id === selectedLessonId);
        if (selIdx > newMaxUnlocked) {
          setSelectedLessonId(courseLessons[newMaxUnlocked].id);
        }
      }
    }

    onUpdateProgress({
      ...currentProgress,
      completedQuizLessonIds: updatedQuizzes,
      evaluationDone: updatedEvaluation,
      lastLessonId: nextLast,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleEvaluation = () => {
    if (!currentProgress) return;
    const readyForEval =
      courseLessons.length > 0 &&
      courseLessons.every((l) => currentProgress.watchedLessonIds.includes(l.id)) &&
      courseLessons.every((l) => currentProgress.completedQuizLessonIds.includes(l.id));
    if (!readyForEval && !currentProgress.evaluationDone) return;
    onUpdateProgress({
      ...currentProgress,
      evaluationDone: !currentProgress.evaluationDone,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleLogout = () => {
    setActiveStudentId(null);
    setSelectedCourseId(null);
    setSelectedLessonId(null);
    setShowFinalPanel(false);
    setLoginError('');
  };

  // --- LOGIN VIEW ---
  if (!activeStudent) {
    return (
      <section className="min-h-[calc(100vh-4rem)] bg-[#F7F8FC] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-[#E2E4F0] rounded-2xl p-7 sm:p-9">
          <div className="flex items-center gap-3.5 mb-7">
            <img
              src={KALAAMUNAA_LOGO}
              alt="Kalaamunaa"
              className="w-12 h-12 rounded-xl object-cover bg-[#0F025F] shrink-0"
            />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B6862D]">
                {t.ecourse.badge}
              </p>
              <h1 className="text-xl font-bold text-[#0F025F] leading-tight">
                {t.ecourse.loginTitle}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#525370] leading-relaxed mb-6">
            {t.ecourse.loginSubtitle}
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="ecourse-email"
                className="block text-xs font-semibold text-[#111026] mb-1.5"
              >
                {t.ecourse.emailLabel}
              </label>
              <input
                id="ecourse-email"
                type="text"
                autoComplete="username"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t.ecourse.emailPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026] placeholder:text-[#8E90AA]"
              />
            </div>

            <div>
              <label
                htmlFor="ecourse-code"
                className="block text-xs font-semibold text-[#111026] mb-1.5"
              >
                {t.ecourse.classCodeLabel}
              </label>
              <input
                id="ecourse-code"
                type="text"
                autoComplete="off"
                required
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder={t.ecourse.classCodePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-[#C9CCE0] rounded-lg bg-white text-[#111026] placeholder:text-[#8E90AA] tabular-nums"
              />
            </div>

            {loginError && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={checkingLogin}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {t.ecourse.enterBtn}
            </button>
          </form>

          <p className="mt-5 text-xs text-[#525370] leading-relaxed">
            {t.ecourse.loginHelper}
          </p>
        </div>
      </section>
    );
  }

  // --- AUTHENTICATED CLASSROOM VIEW ---
  const watchedIds = currentProgress?.watchedLessonIds || [];
  const quizDoneIds = currentProgress?.completedQuizLessonIds || [];

  const rawSelectedIndex = courseLessons.findIndex((l) => l.id === selectedLessonId);
  const activeLessonIndex =
    courseLessons.length === 0
      ? -1
      : rawSelectedIndex >= 0 && rawSelectedIndex <= maxUnlockedIndex
      ? rawSelectedIndex
      : Math.max(0, maxUnlockedIndex);
  const activeLesson =
    activeLessonIndex >= 0 ? courseLessons[activeLessonIndex] || null : null;
  const embedUrl = activeLesson ? getVideoEmbedUrl(activeLesson.youtubeUrl) : null;

  const totalSteps = courseLessons.length * 2 + 1; // watch + quiz per lesson + evaluation
  const completedSteps =
    courseLessons.filter((l) => watchedIds.includes(l.id)).length +
    courseLessons.filter((l) => quizDoneIds.includes(l.id)).length +
    (currentProgress?.evaluationDone ? 1 : 0);
  const progressPct =
    courseLessons.length === 0
      ? 0
      : Math.min(100, Math.round((completedSteps / Math.max(1, totalSteps)) * 100));

  const allLessonsWatched =
    courseLessons.length > 0 &&
    courseLessons.every((l) => watchedIds.includes(l.id));
  const allQuizzesDone =
    courseLessons.length > 0 &&
    courseLessons.every((l) => quizDoneIds.includes(l.id));
  const finalUnlocked = allLessonsWatched && allQuizzesDone;
  const certificateUnlocked =
    finalUnlocked && !!currentProgress?.evaluationDone;
  const effectiveShowFinalPanel = showFinalPanel && finalUnlocked;

  const isCurrentWatched = activeLesson ? watchedIds.includes(activeLesson.id) : false;
  const isCurrentQuizDone = activeLesson ? quizDoneIds.includes(activeLesson.id) : false;
  const canGoNextLesson =
    isCurrentWatched &&
    isCurrentQuizDone &&
    activeLessonIndex + 1 <= maxUnlockedIndex &&
    activeLessonIndex < courseLessons.length - 1;

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full overflow-x-clip bg-[#F7F8FC]">
      {/* Student Top Bar */}
      <div className="bg-[#0F025F] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#DFBD77] break-words">
              {t.ecourse.welcomeBack}{' '}
              <span className="font-semibold text-white">{activeStudent.name}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{activeStudent.classCode}</span>
            </p>
            <h1 className="text-xl sm:text-2xl font-bold mt-1 break-words">
              {currentCourse
                ? lang === 'en'
                  ? currentCourse.titleEn
                  : currentCourse.titleId
                : t.ecourse.badge}
            </h1>
            {currentCourse?.mudarrisName && (
              <p className="text-xs text-[#C8CBE6] mt-1">
                {t.courses.mudarrisLabel}:{' '}
                <span className="text-white font-medium">
                  {currentCourse.mudarrisName}
                </span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-[#C8CBE6]">{t.ecourse.progressLabel}</p>
              <p className="text-sm font-bold text-white tabular-nums">{progressPct}%</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.ecourse.logout}</span>
            </button>
          </div>
        </div>

        {/* Multi-course selector if enrolled in multiple */}
        {enrolledCourses.length > 1 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#C8CBE6] mr-1">{t.ecourse.yourCourses}:</span>
            {enrolledCourses.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectCourse(c)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  currentCourse?.id === c.id
                    ? 'bg-white text-[#0F025F] border-white'
                    : 'bg-transparent text-white border-white/25 hover:bg-white/10'
                }`}
              >
                {lang === 'en' ? c.titleEn : c.titleId}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Classroom Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!currentCourse ? (
          <div className="bg-white border border-[#E2E4F0] rounded-xl p-12 text-center text-sm text-[#525370]">
            {t.ecourse.noCoursesAssigned}
          </div>
        ) : courseLessons.length === 0 ? (
          <div className="bg-white border border-[#E2E4F0] rounded-xl p-12 text-center text-sm text-[#525370]">
            {t.ecourse.noLessonsYet}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left / Main Stage: Video Player + Controls OR Final Certificate Panel */}
            <div className="lg:col-span-8 min-w-0 space-y-6">
              {!effectiveShowFinalPanel && activeLesson ? (
                <>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#0A0140] border border-[#E2E4F0]">
                    {embedUrl ? (
                      <iframe
                        key={embedUrl}
                        src={embedUrl}
                        title={lang === 'en' ? activeLesson.titleEn : activeLesson.titleId}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center">
                        <Play className="w-10 h-10 text-[#DFBD77] mb-3" />
                        <p className="text-sm">{t.sampleClass.noEmbed}</p>
                        {getSafeHref(activeLesson.youtubeUrl) && (
                          <a
                            href={getSafeHref(activeLesson.youtubeUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white text-[#0F025F] rounded-lg"
                          >
                            {t.sampleClass.openVideo}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Lesson Details & Actions */}
                  <div className="bg-white border border-[#E2E4F0] rounded-xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525370]">
                      <span className="tabular-nums font-medium">
                        {t.ecourse.lessonOf} {activeLessonIndex + 1} / {courseLessons.length}
                        {activeLesson.duration && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{activeLesson.duration}</span>
                          </>
                        )}
                      </span>
                      <span>{t.ecourse.syncNote}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#111026] mt-2">
                      {lang === 'en' ? activeLesson.titleEn : activeLesson.titleId}
                    </h2>
                    <p className="mt-2 text-sm sm:text-[15px] text-[#525370] leading-relaxed">
                      {lang === 'en'
                        ? activeLesson.descriptionEn
                        : activeLesson.descriptionId}
                    </p>

                    {/* Primary Learning Actions: Mark Watched + Quiz Google Form */}
                    <div className="mt-6 pt-6 border-t border-[#E2E4F0] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleWatched(activeLesson.id)}
                        className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border transition-colors cursor-pointer min-h-[44px] ${
                          isCurrentWatched
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-[#0F025F] text-white border-[#0F025F] hover:bg-[#180878]'
                        }`}
                      >
                        {isCurrentWatched ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 shrink-0" />
                        )}
                        <span>
                          {isCurrentWatched
                            ? t.ecourse.watchedBadge
                            : t.ecourse.markWatched}
                        </span>
                      </button>

                      {isCurrentWatched ? (
                        <>
                          {getSafeHref(activeLesson.quizUrl) && (
                            <a
                              href={getSafeHref(activeLesson.quizUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9] transition-colors min-h-[44px]"
                            >
                              <FileText className="w-4 h-4 shrink-0" />
                              <span>{t.ecourse.openQuiz}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleQuizDone(activeLesson.id)}
                            className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer min-h-[44px] ${
                              isCurrentQuizDone
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : 'bg-white text-[#525370] border-[#E2E4F0] hover:text-[#0F025F]'
                            }`}
                          >
                            {isCurrentQuizDone ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 shrink-0" />
                            )}
                            <span>
                              {isCurrentQuizDone
                                ? t.ecourse.quizDoneBadge
                                : t.ecourse.markQuizDone}
                            </span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#8E90AA] bg-[#ECEDF5] border border-[#E2E4F0] rounded-lg cursor-not-allowed min-h-[44px]"
                        >
                          <Lock className="w-4 h-4 shrink-0" />
                          <span>{t.ecourse.openQuiz}</span>
                        </button>
                      )}
                    </div>

                    {!isCurrentWatched ? (
                      <p className="mt-3 text-xs text-[#525370]">
                        {t.ecourse.quizLockedHint}
                      </p>
                    ) : !isCurrentQuizDone ? (
                      <p className="mt-3 text-xs text-[#525370]">
                        {activeLessonIndex < courseLessons.length - 1
                          ? t.ecourse.nextLessonLockedHint
                          : t.ecourse.evalLockedHint}
                      </p>
                    ) : null}

                    {/* Prev / Next Navigation */}
                    <div className="mt-6 pt-5 border-t border-[#E2E4F0] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        disabled={activeLessonIndex <= 0}
                        onClick={() =>
                          activeLessonIndex > 0 &&
                          handleSelectLesson(courseLessons[activeLessonIndex - 1].id)
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F025F] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>{t.ecourse.prevLesson}</span>
                      </button>

                      {activeLessonIndex < courseLessons.length - 1 ? (
                        <button
                          type="button"
                          disabled={!canGoNextLesson}
                          onClick={() =>
                            canGoNextLesson &&
                            handleSelectLesson(courseLessons[activeLessonIndex + 1].id)
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F025F] disabled:text-[#8E90AA] disabled:cursor-not-allowed cursor-pointer"
                        >
                          {!canGoNextLesson && <Lock className="w-3.5 h-3.5" />}
                          <span>{t.ecourse.nextLesson}</span>
                          {canGoNextLesson && <ChevronRight className="w-4 h-4" />}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!finalUnlocked}
                          onClick={() => finalUnlocked && setShowFinalPanel(true)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F025F] disabled:text-[#8E90AA] disabled:cursor-not-allowed cursor-pointer"
                        >
                          {!finalUnlocked && <Lock className="w-3.5 h-3.5" />}
                          <span>{t.ecourse.finalSectionTitle}</span>
                          {finalUnlocked && <ChevronRight className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                /* Final Evaluation & Certificate Panel */
                <div className="bg-white border border-[#E2E4F0] rounded-xl p-7 sm:p-9">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0F025F] text-[#DFBD77] flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-[#0F025F]">
                        {t.ecourse.finalSectionTitle}
                      </h2>
                      <p className="mt-2 text-sm sm:text-[15px] text-[#525370] leading-relaxed">
                        {t.ecourse.finalSectionSub}
                      </p>
                    </div>
                  </div>

                  {/* Checklist Summary */}
                  <div className="mt-7 divide-y divide-[#E2E4F0] border-t border-b border-[#E2E4F0]">
                    <div className="py-4 flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[#111026]">
                        {t.ecourse.lessonsListTitle} ({t.ecourse.statusWatched})
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums">
                        {allLessonsWatched ? (
                          <span className="inline-flex items-center gap-1 text-emerald-800">
                            <CheckCircle2 className="w-4 h-4" />
                            {watchedIds.filter((id) =>
                              courseLessons.some((l) => l.id === id)
                            ).length}
                            /{courseLessons.length}
                          </span>
                        ) : (
                          <span className="text-[#525370]">
                            {watchedIds.filter((id) =>
                              courseLessons.some((l) => l.id === id)
                            ).length}
                            /{courseLessons.length}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="py-4 flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[#111026]">
                        {t.ecourse.statusQuizDone}
                      </span>
                      <span className="text-xs font-semibold tabular-nums">
                        {allQuizzesDone ? (
                          <span className="inline-flex items-center gap-1 text-emerald-800">
                            <CheckCircle2 className="w-4 h-4" />
                            {quizDoneIds.filter((id) =>
                              courseLessons.some((l) => l.id === id)
                            ).length}
                            /{courseLessons.length}
                          </span>
                        ) : (
                          <span className="text-[#525370]">
                            {quizDoneIds.filter((id) =>
                              courseLessons.some((l) => l.id === id)
                            ).length}
                            /{courseLessons.length}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="py-4 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-sm font-medium text-[#111026]">
                          {t.ecourse.openEvaluation}
                        </span>
                        {!(allLessonsWatched && allQuizzesDone) && (
                          <p className="text-xs text-[#525370] mt-1">
                            {t.ecourse.evalLockedHint}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {allLessonsWatched && allQuizzesDone ? (
                          <>
                            {getSafeHref(currentCourse.evaluationUrl) && (
                              <a
                                href={getSafeHref(currentCourse.evaluationUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F025F] bg-[#F4F5FB] border border-[#C9CCE0] rounded-lg hover:bg-[#ECEEF9]"
                              >
                                {t.ecourse.openEvaluation}
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={handleToggleEvaluation}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                                currentProgress?.evaluationDone
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                  : 'bg-white text-[#525370] border-[#E2E4F0] hover:text-[#0F025F]'
                              }`}
                            >
                              {currentProgress?.evaluationDone ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <Circle className="w-3.5 h-3.5" />
                              )}
                              <span>
                                {currentProgress?.evaluationDone
                                  ? t.ecourse.evaluationDone
                                  : t.ecourse.markEvaluationDone}
                              </span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#8E90AA] bg-[#ECEDF5] border border-[#E2E4F0] rounded-lg cursor-not-allowed"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>{t.ecourse.openEvaluation}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Certificate Request Button */}
                  <div className="mt-7">
                    <p
                      className={`text-sm mb-4 ${
                        certificateUnlocked ? 'text-emerald-800 font-medium' : 'text-[#525370]'
                      }`}
                    >
                      {certificateUnlocked
                        ? t.ecourse.certUnlockedHint
                        : t.ecourse.certLockedHint}
                    </p>

                    {certificateUnlocked && getSafeHref(currentCourse.certificateUrl) ? (
                      <a
                        href={getSafeHref(currentCourse.certificateUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors"
                      >
                        <Award className="w-4 h-4 text-[#DFBD77]" />
                        <span>{t.ecourse.applyCertificate}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#8E90AA] bg-[#ECEDF5] border border-[#E2E4F0] rounded-lg cursor-not-allowed"
                      >
                        <Lock className="w-4 h-4" />
                        <span>{t.ecourse.applyCertificate}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Progress Bar & Curriculum List */}
            <aside className="lg:col-span-4 bg-white border border-[#E2E4F0] rounded-xl overflow-hidden">
              <div className="p-5 border-b border-[#E2E4F0]">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#111026]">
                    {t.ecourse.lessonsListTitle}
                  </span>
                  <span className="font-bold text-[#0F025F] tabular-nums">
                    {progressPct}%
                  </span>
                </div>
                <div className="h-2 bg-[#ECEEF9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F025F] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-xs text-[#525370] mt-2 tabular-nums">
                  {watchedIds.filter((id) => courseLessons.some((l) => l.id === id)).length}
                  /{courseLessons.length} {t.ecourse.statusWatched}
                  <span aria-hidden="true"> · </span>
                  {quizDoneIds.filter((id) => courseLessons.some((l) => l.id === id)).length}
                  /{courseLessons.length} {t.ecourse.statusQuizDone}
                </p>
              </div>

              <div className="divide-y divide-[#E2E4F0] max-h-[520px] overflow-y-auto">
                {courseLessons.map((lesson, idx) => {
                  const isUnlocked = idx <= maxUnlockedIndex;
                  const isActive = !effectiveShowFinalPanel && activeLesson?.id === lesson.id;
                  const watched = watchedIds.includes(lesson.id);
                  const quizDone = quizDoneIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => isUnlocked && handleSelectLesson(lesson.id)}
                      className={`w-full text-left px-5 py-4 flex items-start gap-3 transition-colors ${
                        !isUnlocked
                          ? 'bg-[#F7F8FC]/60 opacity-65 cursor-not-allowed'
                          : isActive
                          ? 'bg-[#F4F5FB] cursor-pointer'
                          : 'hover:bg-[#F7F8FC] cursor-pointer'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {!isUnlocked ? (
                          <Lock className="w-4 h-4 text-[#8E90AA]" />
                        ) : watched && quizDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold tabular-nums ${
                              isActive
                                ? 'bg-[#0F025F] text-white'
                                : 'bg-[#ECEEF9] text-[#525370]'
                            }`}
                          >
                            {idx + 1}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            !isUnlocked
                              ? 'text-[#6E708B]'
                              : isActive
                              ? 'text-[#0F025F]'
                              : 'text-[#111026]'
                          }`}
                        >
                          {lang === 'en' ? lesson.titleEn : lesson.titleId}
                        </p>
                        <p className="text-xs text-[#525370] mt-1">
                          {!isUnlocked ? (
                            <span className="text-[#8E90AA] font-medium">
                              {t.ecourse.statusLocked}
                            </span>
                          ) : (
                            <>
                              <span className={watched ? 'text-emerald-700 font-medium' : ''}>
                                {watched ? t.ecourse.statusWatched : t.ecourse.statusPending}
                              </span>
                              <span aria-hidden="true"> · </span>
                              <span className={quizDone ? 'text-emerald-700 font-medium' : ''}>
                                {quizDone
                                  ? t.ecourse.statusQuizDone
                                  : lang === 'en'
                                  ? 'Quiz'
                                  : 'Kuis'}
                              </span>
                            </>
                          )}
                          {lesson.duration && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="tabular-nums">{lesson.duration}</span>
                            </>
                          )}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {/* Final Evaluation & Certificate Entry */}
                <button
                  type="button"
                  disabled={!finalUnlocked}
                  onClick={() => finalUnlocked && setShowFinalPanel(true)}
                  className={`w-full text-left px-5 py-4 flex items-start gap-3 transition-colors ${
                    !finalUnlocked
                      ? 'bg-[#F7F8FC]/60 opacity-65 cursor-not-allowed'
                      : effectiveShowFinalPanel
                      ? 'bg-[#F4F5FB] cursor-pointer'
                      : 'hover:bg-[#F7F8FC] cursor-pointer'
                  }`}
                >
                  {!finalUnlocked ? (
                    <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[#8E90AA]" />
                  ) : (
                    <Award
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        certificateUnlocked ? 'text-emerald-700' : 'text-[#B6862D]'
                      }`}
                    />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        !finalUnlocked
                          ? 'text-[#6E708B]'
                          : effectiveShowFinalPanel
                          ? 'text-[#0F025F]'
                          : 'text-[#111026]'
                      }`}
                    >
                      {t.ecourse.finalSectionTitle}
                    </p>
                    <p className="text-xs text-[#525370] mt-0.5">
                      {!finalUnlocked
                        ? t.ecourse.statusLocked
                        : certificateUnlocked
                        ? t.ecourse.applyCertificate
                        : `${t.ecourse.openEvaluation} & ${t.ecourse.applyCertificate}`}
                    </p>
                  </div>
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
