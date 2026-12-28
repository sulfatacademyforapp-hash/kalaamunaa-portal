import { AppDatabase } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_arabic_study_1798214202440.jpg';
export const COURSE_IMG_FOUNDATION = '/src/assets/images/course_foundation_arabic_1798214202453.jpg';
export const COURSE_IMG_SPEAKING = '/src/assets/images/course_muhadatsah_speaking_1798214201855.jpg';
export const COURSE_IMG_QURANIC = '/src/assets/images/course_quranic_arabic_1798214204406.jpg';
export const COURSE_IMG_ACADEMIC = '/src/assets/images/course_academic_arabic_1798214203709.jpg';
export const KALAAMUNAA_LOGO = '/assets/aistudio/________1__df1ff61e.png';
export const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyPYVYOYci7kz9hZyzRDp-_8q5AS1e8T0WOBIupyY8bYcNU1tbl1ioaAzkDQJrWNp8/exec';

export const INITIAL_SEED_DATA: AppDatabase = {
  settings: {
    brandName: 'Kalaamunaa',
    whatsappNumber: '6282311776535',
    contactEmail: 'admin@kalaamunaa.id',
    heroTaglineId: 'Belajar Bahasa Arab Lebih Terarah, Nyaman, dan Terukur.',
    heroTaglineEn: 'Structured, Clear, and Practical Online Arabic Learning.',
    heroDescriptionId:
      'Kalaamunaa adalah platform kursus bahasa Arab online dengan bimbingan video sistematis, kuis terarah, dan pelacakan progres belajar per akun untuk penutur Indonesia maupun internasional.',
    heroDescriptionEn:
      'Kalaamunaa is an online Arabic language academy featuring structured video lessons, guided quizzes, and per-account progress tracking for Indonesian and international learners.',
    heroImageUrl: HERO_IMAGE,
    aboutHeadingId: 'Metode belajar yang ramah pemula dan tetap mendalam',
    aboutHeadingEn: 'Beginner-friendly pedagogy with lasting grammatical depth',
    aboutBodyId:
      'Dirancang oleh pengajar berpengalaman agar Anda bisa memahami struktur bahasa Arab tanpa merasa terbebani. Setiap materi berlanjut langkah demi langkah dari pengenalan pola kalimat hingga percakapan dan pembacaan teks Arab.',
    aboutBodyEn:
      'Designed by experienced instructors so you grasp Arabic structure without feeling overwhelmed. Every module builds step by step from sentence foundations to fluent speaking and authentic text reading.',
    appsScriptUrl: DEFAULT_APPS_SCRIPT_URL,
    highlight1TitleId: 'Video Terstruktur',
    highlight1SubId: 'Belajar bertahap sesuai urutan',
    highlight1TitleEn: 'Structured Video Lessons',
    highlight1SubEn: 'Follow lessons step by step',
    highlight2TitleId: '2 Bahasa Pengantar',
    highlight2SubId: 'Tersedia Indonesia & English',
    highlight2TitleEn: 'Bilingual Instruction',
    highlight2SubEn: 'Taught in Indonesian & English',
    highlight3TitleId: 'Histori Tersimpan',
    highlight3SubId: 'Lanjutkan kapan saja tanpa ulang',
    highlight3TitleEn: 'Saved Progress',
    highlight3SubEn: 'Resume right where you left off',
    highlight4TitleId: 'Sertifikat Kursus',
    highlight4SubId: 'Setelah kuis & evaluasi akhir',
    highlight4TitleEn: 'Completion Certificate',
    highlight4SubEn: 'After quizzes & final evaluation',
  },
  sampleVideos: [
    {
      id: 'sample-1',
      order: 1,
      titleId: 'Model Kelas: Cara Cepat Memahami Isim, Fiil, dan Huruf',
      titleEn: 'Sample Class: Understanding Ism, Fiil, and Harf Clearly',
      subtitleId: 'Pengantar Bahasa Indonesia · Dasar Nahwu',
      subtitleEn: 'Taught in Indonesian · Nahwu Foundation',
      youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      duration: '14:25',
    },
    {
      id: 'sample-2',
      order: 2,
      titleId: 'Model Kelas: Percakapan Harian Arab Fusha dari Nol',
      titleEn: 'Sample Class: Everyday Modern Standard Arabic Dialogue',
      subtitleId: 'Pengantar English · Muhadatsah Praktis',
      subtitleEn: 'Taught in English · Practical Speaking',
      youtubeUrl: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
      duration: '11:40',
    },
    {
      id: 'sample-3',
      order: 3,
      titleId: 'Model Kelas: Membedah Pola Kalimat Al-Qur’an',
      titleEn: 'Sample Class: Analyzing Sentence Patterns in Quranic Arabic',
      subtitleId: 'Pengantar Indonesia · Baca Teks Klasik',
      subtitleEn: 'Taught in Indonesian · Classical Reading',
      youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      duration: '16:10',
    },
  ],
  courses: [
    {
      id: 'course-nahwu-dasar',
      code: 'KLM-NAHWU-01',
      titleId: 'Nahwu & Sharaf Dasar dari Nol',
      titleEn: 'Foundational Arabic Grammar (Nahwu & Sharaf)',
      arabicTitle: 'النحو والصرف الأساسي',
      mudarrisName: 'Ustadz Ahmad Al-Farisi',
      instructionLang: 'id',
      levelId: 'Pemula',
      levelEn: 'Beginner',
      currency: 'IDR',
      price: 349000,
      descriptionId:
        'Kelas terstruktur bagi pemula yang ingin memahami kaidah bahasa Arab secara logis, ringan, dan mudah dipraktikkan dalam membaca teks Arab berharakat maupun gundul tahap awal.',
      descriptionEn:
        'A structured beginner track introducing core Arabic grammar rules logically so you can start reading vocalized and introductory unvocalized Arabic texts with confidence.',
      outcomesId: [
        'Membedakan isim, fiil, dan huruf dalam kalimat nyata',
        'Memahami i’rab dasar (rafa’, nashab, jarr) tanpa hafalan rumit',
        'Mampu membentuk kalimat sederhana jumlah ismiyyah dan fi’liyyah',
        'Mengenal pola perubahan kata kerja dasar (tashrif)',
      ],
      outcomesEn: [
        'Distinguish nouns, verbs, and particles in real Arabic sentences',
        'Apply core case endings (rafa, nasb, jarr) logically',
        'Construct accurate nominal and verbal sentences',
        'Recognize foundational verb conjugation patterns',
      ],
      coverImage: COURSE_IMG_FOUNDATION,
      evaluationUrl: 'https://docs.google.com/forms/',
      certificateUrl: 'https://docs.google.com/forms/',
      isActive: true,
      createdAt: '2026-01-10T08:00:00.000Z',
    },
    {
      id: 'course-muhadatsah-en',
      code: 'KLM-SPEAK-02',
      titleId: 'Everyday Arabic Conversation (Muhadatsah)',
      titleEn: 'Everyday Arabic Conversation (Muhadatsah)',
      arabicTitle: 'المحادثة اليومية الفصيحة',
      mudarrisName: 'Ustadz Yusuf Rahman',
      instructionLang: 'en',
      levelId: 'Pemula – Menengah',
      levelEn: 'Beginner – Intermediate',
      currency: 'USD',
      price: 30,
      descriptionId:
        'Kursus percakapan praktis berbahasa Arab Fusha dengan pengantar Bahasa Inggris. Fokus pada pelafalan tepat, kosakata harian, dan dialog aktif untuk situasi nyata.',
      descriptionEn:
        'A practical Modern Standard Arabic speaking course taught in English. Focuses on natural pronunciation, daily vocabulary, and active dialogue for real-life situations.',
      outcomesId: [
        'Memperkenalkan diri, keluarga, dan aktivitas harian secara lancar',
        'Menguasai 300+ kosakata fungsional untuk komunikasi sehari-hari',
        'Melatih pengucapan huruf hijaiyah dan intonasi alami',
        'Percaya diri bertanya, berbelanja, dan berdialog saat bepergian',
      ],
      outcomesEn: [
        'Introduce yourself, family, and daily routines naturally',
        'Master 300+ high-frequency functional Arabic words',
        'Sharpen letter articulation and authentic sentence intonation',
        'Navigate travel, shopping, and everyday conversations confidently',
      ],
      coverImage: COURSE_IMG_SPEAKING,
      evaluationUrl: 'https://docs.google.com/forms/',
      certificateUrl: 'https://docs.google.com/forms/',
      isActive: true,
      createdAt: '2026-01-12T08:00:00.000Z',
    },
    {
      id: 'course-quranic',
      code: 'KLM-QURAN-03',
      titleId: 'Bahasa Arab Al-Qur’an & Tadabbur Teks',
      titleEn: 'Quranic Arabic Reading & Comprehension',
      arabicTitle: 'فهم لغة القرآن الكريم',
      mudarrisName: 'Ustadzah Maryam Hidayah',
      instructionLang: 'id',
      levelId: 'Dasar – Menengah',
      levelEn: 'Elementary – Intermediate',
      currency: 'IDR',
      price: 399000,
      descriptionId:
        'Membantu peserta mengenali kosakata paling sering muncul di dalam Al-Qur’an serta memahami struktur ayat agar bacaan terasa lebih hidup dan bermakna.',
      descriptionEn:
        'Helps learners recognize the most frequent Quranic vocabulary and grammatical structures so every verse becomes clearer and more meaningful.',
      outcomesId: [
        'Mengenali akar kata dan pola kata yang dominan dalam Al-Qur’an',
        'Memahami fungsi dhamir, huruf jarr, dan struktur ayat pendek',
        'Mampu menelusuri makna dasar ayat secara mandiri dengan kamus',
        'Membiasakan tadabbur bahasa dari surat-surat pilihan Juz Amma',
      ],
      outcomesEn: [
        'Identify recurring Arabic roots and patterns across the Quran',
        'Understand pronouns, prepositions, and core verse structures',
        'Look up and analyze basic meanings independently',
        'Build practical comprehension through selected short surahs',
      ],
      coverImage: COURSE_IMG_QURANIC,
      evaluationUrl: 'https://docs.google.com/forms/',
      certificateUrl: 'https://docs.google.com/forms/',
      isActive: true,
      createdAt: '2026-01-15T08:00:00.000Z',
    },
    {
      id: 'course-academic-en',
      code: 'KLM-READ-04',
      titleId: 'Arabic Kitab & Academic Writing Intensive',
      titleEn: 'Arabic Kitab & Academic Writing Intensive',
      arabicTitle: 'قراءة النصوص والكتابة الأكاديمية',
      mudarrisName: 'Ustadz Dr. Salman Hakim',
      instructionLang: 'en',
      levelId: 'Menengah',
      levelEn: 'Intermediate',
      currency: 'USD',
      price: 39,
      descriptionId:
        'Program intensif membaca teks Arab tanpa harakat (kitab dan artikel modern) sekaligus menulis paragraf terstruktur dalam Bahasa Inggris sebagai bahasa pengantar.',
      descriptionEn:
        'An intensive program delivered in English covering unvocalized Arabic reading comprehension and structured academic paragraph writing.',
      outcomesId: [
        'Menganalisis teks Arab non-harakat secara bertahap dan akurat',
        'Menyusun paragraf deskriptif dan argumentatif dalam Bahasa Arab',
        'Memperkaya gaya bahasa melalui uslub klasik dan modern',
        'Siap melanjutkan ke pembacaan literatur akademik berbahasa Arab',
      ],
      outcomesEn: [
        'Analyze unvocalized Arabic passages systematically',
        'Compose structured descriptive and argumentative paragraphs',
        'Expand fluency across classical and modern Arabic expressions',
        'Prepare for independent study of Arabic academic literature',
      ],
      coverImage: COURSE_IMG_ACADEMIC,
      evaluationUrl: 'https://docs.google.com/forms/',
      certificateUrl: 'https://docs.google.com/forms/',
      isActive: true,
      createdAt: '2026-01-18T08:00:00.000Z',
    },
  ],
  lessons: [
    // Course 1: Nahwu & Sharaf Dasar
    {
      id: 'les-nahwu-1',
      courseId: 'course-nahwu-dasar',
      order: 1,
      titleId: 'Pengenalan 3 Unsur Kata: Isim, Fiil, dan Huruf',
      titleEn: 'The Three Word Types: Ism, Fiil, and Harf',
      descriptionId:
        'Pelajari peta besar bahasa Arab dimulai dari pembagian jenis kata yang paling mendasar beserta contoh praktis.',
      descriptionEn:
        'Learn the foundation of Arabic grammar starting from the three fundamental parts of speech with clear examples.',
      youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      duration: '15:10',
      quizUrl: 'https://docs.google.com/forms/',
    },
    {
      id: 'les-nahwu-2',
      courseId: 'course-nahwu-dasar',
      order: 2,
      titleId: 'Jumlah Ismiyyah: Mubtada dan Khabar',
      titleEn: 'Nominal Sentences: Subject and Predicate',
      descriptionId:
        'Cara menyusun kalimat berita yang diawali kata benda dan aturan kesesuaian antara mubtada dan khabar.',
      descriptionEn:
        'How to construct nominal sentences properly with agreement rules between mubtada and khabar.',
      youtubeUrl: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
      duration: '18:35',
      quizUrl: 'https://docs.google.com/forms/',
    },
    {
      id: 'les-nahwu-3',
      courseId: 'course-nahwu-dasar',
      order: 3,
      titleId: 'Jumlah Fi’liyyah: Fiil, Fa’il, dan Maf’ul Bih',
      titleEn: 'Verbal Sentences: Verb, Doer, and Object',
      descriptionId:
        'Memahami struktur kalimat kerja beserta tanda harakat akhir yang benar untuk subjek dan objek.',
      descriptionEn:
        'Master verbal sentence word order and the proper vowel endings for subjects and direct objects.',
      youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      duration: '20:05',
      quizUrl: 'https://docs.google.com/forms/',
    },
    // Course 2: Muhadatsah
    {
      id: 'les-speak-1',
      courseId: 'course-muhadatsah-en',
      order: 1,
      titleId: 'Greetings & Self Introduction (Ta’aruf)',
      titleEn: 'Greetings & Self Introduction (Ta’aruf)',
      descriptionId: 'Frasa sapaan resmi dan cara memperkenalkan nama, asal, dan profesi.',
      descriptionEn: 'Natural greetings and how to introduce your name, origin, and occupation.',
      youtubeUrl: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
      duration: '12:50',
      quizUrl: 'https://docs.google.com/forms/',
    },
    {
      id: 'les-speak-2',
      courseId: 'course-muhadatsah-en',
      order: 2,
      titleId: 'Daily Routine & Telling Time',
      titleEn: 'Daily Routine & Telling Time',
      descriptionId: 'Berbicara tentang jadwal harian, waktu, dan kegiatan di rumah maupun kampus.',
      descriptionEn: 'Speak clearly about your daily schedule, telling time, and routine activities.',
      youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      duration: '16:40',
      quizUrl: 'https://docs.google.com/forms/',
    },
    // Course 3: Quranic Arabic
    {
      id: 'les-quran-1',
      courseId: 'course-quranic',
      order: 1,
      titleId: 'Mengenal Huruf Jarr & Dhamir dalam Ayat Pendek',
      titleEn: 'Prepositions & Pronouns in Short Surahs',
      descriptionId: 'Identifikasi kata tugas yang paling sering muncul dalam surat Al-Fatihah dan Juz Amma.',
      descriptionEn: 'Spot the most frequent prepositions and attached pronouns across short surahs.',
      youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      duration: '17:20',
      quizUrl: 'https://docs.google.com/forms/',
    },
    {
      id: 'les-quran-2',
      courseId: 'course-quranic',
      order: 2,
      titleId: 'Akar Kata Tiga Huruf & Makna Turunannya',
      titleEn: 'Three-Letter Roots & Derived Meanings',
      descriptionId: 'Cara cepat menebak hubungan makna antar kata menggunakan pola akar tiga huruf.',
      descriptionEn: 'Quickly connect related word meanings through Arabic triliteral root patterns.',
      youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      duration: '19:00',
      quizUrl: 'https://docs.google.com/forms/',
    },
    // Course 4: Academic Writing
    {
      id: 'les-acad-1',
      courseId: 'course-academic-en',
      order: 1,
      titleId: 'Decoding Unvocalized Arabic Clauses',
      titleEn: 'Decoding Unvocalized Arabic Clauses',
      descriptionId: 'Strategi mengenali subjek, predikat, dan keterangan tanpa bantuan harakat.',
      descriptionEn: 'Practical strategies to read subjects, predicates, and modifiers without diacritics.',
      youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      duration: '21:15',
      quizUrl: 'https://docs.google.com/forms/',
    },
  ],
  students: [
    {
      id: 'stu-demo-1',
      name: 'Muhammad Raihan',
      whatsapp: '6281234567890',
      email: 'peserta@kalaamunaa.id',
      classCode: 'KLM-NAHWU-01',
      courseIds: ['course-nahwu-dasar'],
      enrolledAt: '2026-02-01T08:00:00.000Z',
      notes: 'Akun contoh untuk pratinjau Portal E-Course',
    },
  ],
  progress: [
    {
      studentEmail: 'peserta@kalaamunaa.id',
      courseId: 'course-nahwu-dasar',
      watchedLessonIds: ['les-nahwu-1'],
      completedQuizLessonIds: ['les-nahwu-1'],
      evaluationDone: false,
      lastLessonId: 'les-nahwu-2',
      updatedAt: '2026-02-05T10:00:00.000Z',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      name: 'Aisyah Nurul Hidayah',
      roleId: 'Mahasiswi Pendidikan Agama',
      roleEn: 'Islamic Education Student',
      courseName: 'Nahwu & Sharaf Dasar dari Nol',
      location: 'Yogyakarta',
      quoteId:
        'Sebelumnya saya sering bingung setiap membuka kitab nahwu karena terlalu banyak istilah. Di Kalaamunaa penjelasannya sangat runtut, dan fitur lanjut belajar membuat saya konsisten meski kuliah padat.',
      quoteEn:
        'Grammar books always overwhelmed me with terminology. Kalaamunaa breaks every rule down step by step, and resuming right where I stopped helped me stay consistent during a busy semester.',
    },
    {
      id: 'test-2',
      name: 'Daniel Rahman',
      roleId: 'Software Engineer',
      roleEn: 'Software Engineer',
      courseName: 'Everyday Arabic Conversation (Muhadatsah)',
      location: 'Kuala Lumpur',
      quoteId:
        'Sangat terbantu dengan kelas berbahasa pengantar Inggris yang tetap menjaga ketepatan Arabic Fusha. Setelah 4 minggu mengikuti video dan kuis, saya jauh lebih percaya diri menyapa dan berdialog.',
      quoteEn:
        'Having an English-instructed class that stays faithful to Modern Standard Arabic made a huge difference. Within four weeks of lessons and quizzes, my speaking confidence jumped noticeably.',
    },
    {
      id: 'test-3',
      name: 'Fathimah Az-Zahra',
      roleId: 'Guru Tahfizh',
      roleEn: 'Quran Teacher',
      courseName: 'Bahasa Arab Al-Qur’an & Tadabbur Teks',
      location: 'Bandung',
      quoteId:
        'Struktur video pendek namun padat sangat mudah diputar ulang. Kuis Google Form setelah tiap pelajaran langsung menguji apakah saya benar-benar paham pola ayat yang baru dibahas.',
      quoteEn:
        'The focused lesson videos are easy to revisit anytime. Taking the Google Form quiz right after each lesson immediately confirmed whether I truly understood the verse patterns.',
    },
    {
      id: 'test-4',
      name: 'Umar Faruq Santoso',
      roleId: 'Peneliti Sejarah',
      roleEn: 'History Researcher',
      courseName: 'Arabic Kitab & Academic Writing Intensive',
      location: 'Jakarta',
      quoteId:
        'Latihan analisis teks tanpa harakat disampaikan dengan sangat tenang dan jelas. Alur dari video, kuis, evaluasi akhir sampai pengajuan sertifikat tertata rapi dan nyaman digunakan.',
      quoteEn:
        'Unvocalized text analysis is taught with remarkable clarity and patience. Moving from video lessons to quizzes, final evaluation, and certificate submission felt completely seamless.',
    },
  ],
};
