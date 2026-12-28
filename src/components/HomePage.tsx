import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Play,
  ShoppingBag,
} from 'lucide-react';
import {
  ActiveView,
  AppDatabase,
  Course,
  Lang,
} from '../types';
import { Translations } from '../i18n/translations';
import { HERO_IMAGE, KALAAMUNAA_LOGO } from '../data/seed';
import {
  formatPrice,
  getSafeHref,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  normalizeWhatsAppNumber,
  resolveDisplayImageUrl,
} from '../utils/url';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  db: AppDatabase;
  lang: Lang;
  onAddToCart: (course: Course) => void;
  onBuyNow: (course: Course) => void;
  onNavigate: (view: ActiveView, sectionId?: string) => void;
  t: Translations;
}

export function HomePage({
  db,
  lang,
  onAddToCart,
  onBuyNow,
  onNavigate,
  t,
}: HomePageProps) {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    db.sampleVideos[0]?.id || ''
  );
  const [langFilter, setLangFilter] = useState<'all' | 'id' | 'en'>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const sortedSamples = [...db.sampleVideos].sort((a, b) => a.order - b.order);
  const activeSample =
    sortedSamples.find((v) => v.id === selectedSampleId) || sortedSamples[0] || null;
  const activeEmbedUrl = activeSample ? getYouTubeEmbedUrl(activeSample.youtubeUrl) : null;

  const activeCourses = db.courses.filter((course) => {
    if (!course.isActive) return false;
    if (langFilter === 'all') return true;
    return course.instructionLang === langFilter || course.instructionLang === 'both';
  });

  const handleAddClick = (course: Course) => {
    onAddToCart(course);
    setJustAddedId(course.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === course.id ? null : curr));
    }, 1400);
  };

  const whatsappDirectHref = `https://wa.me/${normalizeWhatsAppNumber(
    db.settings.whatsappNumber
  )}`;

  const instructionText = (code: Course['instructionLang']) => {
    if (code === 'en') return t.courses.langEn;
    if (code === 'both') return t.courses.langBoth;
    return t.courses.langId;
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F7F8FC]">
      {/* 1. Hero Section — Royal Midnight Indigo (#0F025F) matching Kalaamunaa logo */}
      <section className="w-full bg-[#0F025F] text-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
              <p className="font-arabic text-xl sm:text-2xl text-[#DFBD77] mb-4 sm:mb-5" dir="rtl">
                {t.hero.arabicGreeting}
              </p>
              <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3.1rem] font-bold tracking-tight leading-[1.15] text-white max-w-xl break-words">
                {lang === 'en' ? db.settings.heroTaglineEn : db.settings.heroTaglineId}
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#D5D7EE] leading-relaxed max-w-xl">
                {lang === 'en' ? db.settings.heroDescriptionEn : db.settings.heroDescriptionId}
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'courses')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0F025F] bg-white rounded-lg hover:bg-[#ECEEF9] transition-colors cursor-pointer"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('ecourse')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {t.hero.ctaSecondary}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 relative">
              <div className="relative h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[420px] aspect-[4/3] lg:aspect-auto w-full rounded-xl overflow-hidden border border-white/15 bg-[#0A0140]">
                <SafeImage
                  src={resolveDisplayImageUrl(db.settings.heroImageUrl) || HERO_IMAGE}
                  alt="Kalaamunaa Arabic Study Space"
                  className="w-full h-full object-cover"
                  fallbackLabel="كلامنا"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0140]/85 via-[#0A0140]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 sm:gap-3.5 max-w-full bg-[#0F025F]/95 backdrop-blur-sm border border-white/20 rounded-xl p-2 pr-4 sm:p-2.5 sm:pr-5">
                    <img
                      src={KALAAMUNAA_LOGO}
                      alt="Kalaamunaa Logo"
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover bg-[#0F025F] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white leading-tight truncate">
                        Kalaamunaa
                      </p>
                      <p className="font-arabic text-xs text-[#DFBD77] mt-0.5 truncate" dir="rtl">
                        لتعليم اللغة العربية
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero */}
        <div className="border-t border-white/15 bg-[#0A0140]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="text-sm font-semibold text-white">
                {lang === 'en' ? db.settings.highlight1TitleEn : db.settings.highlight1TitleId}
              </p>
              <p className="text-xs text-[#BFC2E0] mt-1">
                {lang === 'en' ? db.settings.highlight1SubEn : db.settings.highlight1SubId}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {lang === 'en' ? db.settings.highlight2TitleEn : db.settings.highlight2TitleId}
              </p>
              <p className="text-xs text-[#BFC2E0] mt-1">
                {lang === 'en' ? db.settings.highlight2SubEn : db.settings.highlight2SubId}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {lang === 'en' ? db.settings.highlight3TitleEn : db.settings.highlight3TitleId}
              </p>
              <p className="text-xs text-[#BFC2E0] mt-1">
                {lang === 'en' ? db.settings.highlight3SubEn : db.settings.highlight3SubId}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {lang === 'en' ? db.settings.highlight4TitleEn : db.settings.highlight4TitleId}
              </p>
              <p className="text-xs text-[#BFC2E0] mt-1">
                {lang === 'en' ? db.settings.highlight4SubEn : db.settings.highlight4SubId}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section — Tentang Kursus */}
      <section id="about" className="scroll-mt-20 py-20 lg:py-24 bg-[#F7F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#B6862D] mb-3">
                {t.about.label}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#0F025F] leading-tight">
                {lang === 'en' ? db.settings.aboutHeadingEn : db.settings.aboutHeadingId}
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-[#525370] leading-relaxed">
                {lang === 'en' ? db.settings.aboutBodyEn : db.settings.aboutBodyId}
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E2E4F0] border-t border-b border-[#E2E4F0]">
              {t.about.steps.map((step) => (
                <div key={step.num} className="py-6 flex gap-5 sm:gap-7 items-start">
                  <span className="text-sm font-bold text-[#B6862D] tabular-nums shrink-0 pt-0.5">
                    {step.num}.
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#111026]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-[#525370] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sample Class Video Section — Video Model Kelas */}
      <section
        id="sample-class"
        className="scroll-mt-20 py-20 lg:py-24 bg-white border-t border-b border-[#E2E4F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#B6862D] mb-2.5">
              {t.sampleClass.label}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F025F]">
              {t.sampleClass.title}
            </h2>
            <p className="mt-3 text-[15px] text-[#525370] leading-relaxed">
              {t.sampleClass.subtitle}
            </p>
          </div>

          {sortedSamples.length === 0 ? (
            <div className="rounded-xl border border-[#E2E4F0] bg-[#F7F8FC] py-16 px-6 text-center text-sm text-[#525370]">
              {t.sampleClass.empty}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Active Video Player */}
              <div className="lg:col-span-8">
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#0A0140] border border-[#E2E4F0]">
                  {activeEmbedUrl ? (
                    <iframe
                      key={activeEmbedUrl}
                      src={activeEmbedUrl}
                      title={
                        activeSample
                          ? lang === 'en'
                            ? activeSample.titleEn
                            : activeSample.titleId
                          : 'Kalaamunaa Sample Class'
                      }
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center">
                      <Play className="w-10 h-10 text-[#DFBD77] mb-3" />
                      <p className="text-sm text-white/85">{t.sampleClass.noEmbed}</p>
                      {activeSample && getSafeHref(activeSample.youtubeUrl) && (
                        <a
                          href={getSafeHref(activeSample.youtubeUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white text-[#0F025F] rounded-lg"
                        >
                          {t.sampleClass.openYoutube}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {activeSample && (
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#525370]">
                        {t.sampleClass.nowPlaying}
                        {activeSample.duration && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="tabular-nums">{activeSample.duration}</span>
                          </>
                        )}
                      </p>
                      <h3 className="text-lg font-bold text-[#111026] mt-1">
                        {lang === 'en' ? activeSample.titleEn : activeSample.titleId}
                      </h3>
                      <p className="text-sm text-[#525370] mt-0.5">
                        {lang === 'en' ? activeSample.subtitleEn : activeSample.subtitleId}
                      </p>
                    </div>
                    {getSafeHref(activeSample.youtubeUrl) && (
                      <a
                        href={getSafeHref(activeSample.youtubeUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F025F] hover:underline whitespace-nowrap shrink-0"
                      >
                        {t.sampleClass.openYoutube}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Sample Video Selector List */}
              <div className="lg:col-span-4 space-y-3">
                {sortedSamples.map((video) => {
                  const isActive = activeSample?.id === video.id;
                  const thumb = getYouTubeThumbnailUrl(video.youtubeUrl);
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => setSelectedSampleId(video.id)}
                      className={`w-full text-left flex gap-3.5 p-3 rounded-xl border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F4F5FB] border-[#0F025F]'
                          : 'bg-white border-[#E2E4F0] hover:bg-[#F7F8FC]'
                      }`}
                    >
                      <div className="relative w-28 aspect-video rounded-lg overflow-hidden bg-[#0F025F] shrink-0">
                        <SafeImage
                          src={thumb || undefined}
                          alt={lang === 'en' ? video.titleEn : video.titleId}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                          <Play className="w-5 h-5 text-white fill-white" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-semibold leading-snug line-clamp-2 ${
                            isActive ? 'text-[#0F025F]' : 'text-[#111026]'
                          }`}
                        >
                          {lang === 'en' ? video.titleEn : video.titleId}
                        </p>
                        <p className="text-xs text-[#525370] mt-1 line-clamp-1">
                          {lang === 'en' ? video.subtitleEn : video.subtitleId}
                        </p>
                        {video.duration && (
                          <p className="text-xs text-[#525370] tabular-nums mt-1">
                            {video.duration}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Available Courses Section — Kursus Tersedia */}
      <section id="courses" className="scroll-mt-20 py-20 lg:py-24 bg-[#F7F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#B6862D] mb-2.5">
                {t.courses.label}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F025F]">
                {t.courses.title}
              </h2>
            </div>

            {/* Interactive Controls: Language Filter */}
            <div className="flex flex-wrap items-center gap-3 max-w-full">
              <div
                className="flex flex-wrap items-center gap-1 bg-white border border-[#E2E4F0] rounded-lg p-1 max-w-full"
                role="group"
                aria-label="Filter by language"
              >
                {(['all', 'id', 'en'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLangFilter(option)}
                    className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      langFilter === option
                        ? 'bg-[#0F025F] text-white'
                        : 'text-[#525370] hover:text-[#0F025F]'
                    }`}
                  >
                    {option === 'all'
                      ? t.courses.filterAll
                      : option === 'id'
                      ? t.courses.filterId
                      : t.courses.filterEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeCourses.length === 0 ? (
            <div className="rounded-xl border border-[#E2E4F0] bg-white py-16 px-6 text-center text-sm text-[#525370]">
              {t.courses.empty}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {activeCourses.map((course) => {
                const title = lang === 'en' ? course.titleEn : course.titleId;
                const desc = lang === 'en' ? course.descriptionEn : course.descriptionId;
                const outcomes = lang === 'en' ? course.outcomesEn : course.outcomesId;
                const level = lang === 'en' ? course.levelEn : course.levelId;
                const lessonCount = db.lessons.filter((l) => l.courseId === course.id).length;
                const courseCurrency = course.currency === 'USD' ? 'USD' : 'IDR';
                const isAdded = justAddedId === course.id;

                return (
                  <article
                    key={course.id}
                    className="bg-white border border-[#E2E4F0] rounded-xl overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F025F]">
                      <SafeImage
                        src={course.coverImage}
                        alt={title}
                        fallbackLabel={course.arabicTitle}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col">
                      {/* Clean unboxed metadata row */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#525370]">
                        <span className="text-[#0F025F] font-semibold">
                          {instructionText(course.instructionLang)}
                        </span>
                        {level && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{level}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {lessonCount} {t.courses.lessonsCount}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between gap-4">
                        <h3 className="text-xl font-bold text-[#111026] leading-snug">
                          {title}
                        </h3>
                      </div>
                      {course.arabicTitle && (
                        <p className="font-arabic text-base text-[#525370] mt-1" dir="rtl">
                          {course.arabicTitle}
                        </p>
                      )}
                      {course.mudarrisName && (
                        <p className="text-xs font-medium text-[#525370] mt-2">
                          <span>{t.courses.mudarrisLabel}: </span>
                          <span className="font-semibold text-[#0F025F]">
                            {course.mudarrisName}
                          </span>
                        </p>
                      )}

                      <p className="mt-3 text-sm text-[#525370] leading-relaxed">{desc}</p>

                      {outcomes.length > 0 && (
                        <div className="mt-5 pt-5 border-t border-[#E2E4F0]">
                          <p className="text-xs font-semibold text-[#111026] mb-2.5">
                            {t.courses.outcomesTitle}
                          </p>
                          <ul className="space-y-1.5">
                            {outcomes.map((outcome, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-[#525370] leading-snug"
                              >
                                <Check
                                  className="w-4 h-4 text-[#B6862D] shrink-0 mt-0.5"
                                  strokeWidth={2}
                                />
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Price & Purchase Actions */}
                      <div className="mt-auto pt-6">
                        <div className="pt-5 border-t border-[#E2E4F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <p className="text-2xl font-bold text-[#0F025F] tabular-nums leading-none">
                              {formatPrice(course.price, courseCurrency)}
                            </p>
                          </div>

                          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto">
                            <button
                              type="button"
                              onClick={() => handleAddClick(course)}
                              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                                isAdded
                                  ? 'bg-[#ECEEF9] text-[#0F025F] border-[#0F025F]'
                                  : 'bg-white text-[#0F025F] border-[#C9CCE0] hover:bg-[#F4F5FB]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5 shrink-0" />
                                  <span>{t.courses.addedToCart}</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                                  <span>{t.courses.addToCart}</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onBuyNow(course)}
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 text-xs font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
                            >
                              <span>{t.courses.buyNow}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. Student Testimonials — Testimoni Peserta */}
      <section
        id="testimonials"
        className="scroll-mt-20 py-20 lg:py-24 bg-white border-t border-[#E2E4F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#B6862D] mb-2.5">
              {t.testimonials.label}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F025F]">
              {t.testimonials.title}
            </h2>
            <p className="mt-3 text-[15px] text-[#525370] leading-relaxed">
              {t.testimonials.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {db.testimonials.map((item) => (
              <figure
                key={item.id}
                className="p-6 sm:p-8 rounded-xl bg-[#F7F8FC] border border-[#E2E4F0] flex flex-col justify-between"
              >
                <blockquote className="text-[15px] text-[#111026] leading-relaxed">
                  “{lang === 'en' ? item.quoteEn : item.quoteId}”
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-[#E2E4F0]">
                  <p className="text-sm font-bold text-[#0F025F]">{item.name}</p>
                  <p className="text-xs text-[#525370] mt-1">
                    {[
                      lang === 'en' ? item.roleEn : item.roleId,
                      item.location,
                      item.courseName,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. E-Course Portal CTA Band */}
      <section className="bg-[#0F025F] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.ctaBanner.title}
            </h2>
            <p className="mt-3 text-base text-[#D5D7EE] leading-relaxed">
              {t.ctaBanner.subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('ecourse')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0F025F] bg-white rounded-lg hover:bg-[#ECEEF9] transition-colors cursor-pointer"
            >
              <span>{t.ctaBanner.ecourseBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
            >
              {t.ctaBanner.whatsappBtn}
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Branded Footer */}
      <footer className="bg-[#0A0140] text-[#C8CBE6] border-t border-white/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={KALAAMUNAA_LOGO}
                  alt="Kalaamunaa"
                  className="w-11 h-11 rounded-lg object-cover bg-[#0F025F]"
                />
                <div>
                  <p className="text-lg font-bold text-white leading-tight">Kalaamunaa</p>
                  <p className="font-arabic text-sm text-[#DFBD77]" dir="rtl">
                    لتعليم اللغة العربية
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#BFC2E0] leading-relaxed max-w-sm">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-white mb-4">
                {t.footer.navigation}
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'about')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.about}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'sample-class')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.sampleClass}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'courses')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.courses}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('ecourse')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.ecourse}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('mudarris')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.mudarris}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-white mb-4">
                {t.footer.contact}
              </p>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-[#9FA3C9]">{t.footer.whatsappLabel}</p>
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline tabular-nums"
                  >
                    +{normalizeWhatsAppNumber(db.settings.whatsappNumber)}
                  </a>
                </div>
                {db.settings.contactEmail && (
                  <div>
                    <p className="text-xs text-[#9FA3C9]">{t.footer.emailLabel}</p>
                    <a
                      href={`mailto:${db.settings.contactEmail.trim()}`}
                      className="text-white hover:underline"
                    >
                      {db.settings.contactEmail.trim()}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9FA3C9]">
            <p>© {new Date().getFullYear()} Kalaamunaa. {t.footer.rights}</p>
            <p className="font-arabic text-sm text-[#DFBD77]" dir="rtl">
              كلامنا لتعليم اللغة العربية
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
