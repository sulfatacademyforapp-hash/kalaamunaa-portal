export type Lang = 'id' | 'en';
export type Currency = 'IDR' | 'USD';
export type ActiveView = 'home' | 'ecourse' | 'mudarris';
export type CourseLanguage = 'id' | 'en' | 'both';
export type CheckoutClassType = 'id' | 'international';

export interface Lesson {
  id: string;
  courseId: string;
  order: number;
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
  youtubeUrl: string;
  duration: string;
  quizUrl: string;
}

export interface Course {
  id: string;
  code: string;
  titleId: string;
  titleEn: string;
  arabicTitle: string;
  mudarrisName: string;
  instructionLang: CourseLanguage;
  levelId: string;
  levelEn: string;
  currency: Currency;
  price: number;
  descriptionId: string;
  descriptionEn: string;
  outcomesId: string[];
  outcomesEn: string[];
  coverImage: string;
  evaluationUrl: string;
  certificateUrl: string;
  isActive: boolean;
  createdAt: string;
}

export interface SampleVideo {
  id: string;
  order: number;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  youtubeUrl: string;
  duration: string;
}

export interface Student {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  classCode: string;
  courseIds: string[];
  enrolledAt: string;
  notes?: string;
}

export interface StudentProgressRecord {
  studentEmail: string;
  courseId: string;
  watchedLessonIds: string[];
  completedQuizLessonIds: string[];
  evaluationDone: boolean;
  lastLessonId: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  roleId: string;
  roleEn: string;
  courseName: string;
  quoteId: string;
  quoteEn: string;
  location: string;
}

export interface SiteSettings {
  brandName: string;
  whatsappNumber: string;
  aboutHeadingId: string;
  aboutHeadingEn: string;
  aboutBodyId: string;
  aboutBodyEn: string;
  heroTaglineId: string;
  heroTaglineEn: string;
  heroDescriptionId: string;
  heroDescriptionEn: string;
  heroImageUrl: string;
  contactEmail: string;
  appsScriptUrl: string;
  highlight1TitleId: string;
  highlight1SubId: string;
  highlight1TitleEn: string;
  highlight1SubEn: string;
  highlight2TitleId: string;
  highlight2SubId: string;
  highlight2TitleEn: string;
  highlight2SubEn: string;
  highlight3TitleId: string;
  highlight3SubId: string;
  highlight3TitleEn: string;
  highlight3SubEn: string;
  highlight4TitleId: string;
  highlight4SubId: string;
  highlight4TitleEn: string;
  highlight4SubEn: string;
}

export interface AppDatabase {
  settings: SiteSettings;
  sampleVideos: SampleVideo[];
  courses: Course[];
  lessons: Lesson[];
  students: Student[];
  progress: StudentProgressRecord[];
  testimonials: Testimonial[];
  lastSyncedAt?: string;
}

export interface CartItem {
  courseId: string;
  quantity: number;
}
