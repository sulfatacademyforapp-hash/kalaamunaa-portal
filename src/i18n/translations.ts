import { Lang } from '../types';

export interface Translations {
  nav: {
    about: string;
    sampleClass: string;
    courses: string;
    testimonials: string;
    ecourse: string;
    mudarris: string;
    cart: string;
  };
  hero: {
    ctaPrimary: string;
    ctaSecondary: string;
    arabicGreeting: string;
    statsLessons: string;
    statsTracks: string;
    statsFlexible: string;
    statsCertificate: string;
    statsLessonsSub: string;
    statsTracksSub: string;
    statsFlexibleSub: string;
    statsCertificateSub: string;
  };
  about: {
    label: string;
    steps: { num: string; title: string; desc: string }[];
  };
  sampleClass: {
    label: string;
    title: string;
    subtitle: string;
    nowPlaying: string;
    empty: string;
    noEmbed: string;
    openYoutube: string;
    openVideo: string;
  };
  courses: {
    label: string;
    title: string;
    subtitle: string;
    mudarrisLabel: string;
    filterAll: string;
    filterId: string;
    filterEn: string;
    langId: string;
    langEn: string;
    langBoth: string;
    outcomesTitle: string;
    lessonsCount: string;
    addToCart: string;
    addedToCart: string;
    buyNow: string;
    currencyLabel: string;
    empty: string;
  };
  testimonials: {
    label: string;
    title: string;
    subtitle: string;
  };
  ctaBanner: {
    title: string;
    subtitle: string;
    ecourseBtn: string;
    whatsappBtn: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    contact: string;
    whatsappLabel: string;
    emailLabel: string;
    rights: string;
  };
  cart: {
    title: string;
    empty: string;
    emptySub: string;
    browseCourses: string;
    total: string;
    messagePreview: string;
    checkoutWhatsapp: string;
    copyMessage: string;
    copied: string;
    remove: string;
    clearCart: string;
    close: string;
    selectClassLabel: string;
    classIdOption: string;
    classIdDesc: string;
    classIntlOption: string;
    classIntlDesc: string;
    selectClassHint: string;
    buyNowTitle: string;
  };
  ecourse: {
    badge: string;
    loginTitle: string;
    loginSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    classCodeLabel: string;
    classCodePlaceholder: string;
    enterBtn: string;
    loginError: string;
    loginHelper: string;
    welcomeBack: string;
    logout: string;
    yourCourses: string;
    resumeBanner: string;
    progressLabel: string;
    lessonOf: string;
    completedCount: string;
    markWatched: string;
    watchedBadge: string;
    openQuiz: string;
    markQuizDone: string;
    quizDoneBadge: string;
    quizLockedHint: string;
    nextLessonLockedHint: string;
    evalLockedHint: string;
    nextLesson: string;
    prevLesson: string;
    finalSectionTitle: string;
    finalSectionSub: string;
    openEvaluation: string;
    markEvaluationDone: string;
    evaluationDone: string;
    applyCertificate: string;
    certLockedHint: string;
    certUnlockedHint: string;
    lessonsListTitle: string;
    statusWatched: string;
    statusQuizDone: string;
    statusPending: string;
    statusLocked: string;
    noCoursesAssigned: string;
    noLessonsYet: string;
    syncNote: string;
  };
  mudarris: {
    loginTitle: string;
    loginSubtitle: string;
    usernameLabel: string;
    passwordLabel: string;
    loginBtn: string;
    loginError: string;
    backHome: string;
    headerTitle: string;
    headerSubtitle: string;
    logout: string;
    syncStatusLocal: string;
    syncStatusConnected: string;
    syncNowBtn: string;
    tabs: {
      courses: string;
      samples: string;
      students: string;
      content: string;
      database: string;
    };
    common: {
      save: string;
      cancel: string;
      add: string;
      edit: string;
      delete: string;
      confirmDelete: string;
      saved: string;
      deleted: string;
      moveUp: string;
      moveDown: string;
      optional: string;
      active: string;
      hidden: string;
    };
    coursesTab: {
      title: string;
      subtitle: string;
      addCourse: string;
      editCourse: string;
      courseTitleId: string;
      courseTitleEn: string;
      arabicTitle: string;
      mudarrisName: string;
      mudarrisNamePlaceholder: string;
      courseCode: string;
      instructionLang: string;
      levelId: string;
      levelEn: string;
      currency: string;
      price: string;
      currencyIdrOption: string;
      currencyUsdOption: string;
      descId: string;
      descEn: string;
      outcomesId: string;
      outcomesEn: string;
      outcomesHint: string;
      coverImage: string;
      evaluationUrl: string;
      certificateUrl: string;
      isActive: string;
      manageLessons: string;
      hideLessons: string;
      addLesson: string;
      editLesson: string;
      lessonTitleId: string;
      lessonTitleEn: string;
      lessonDescId: string;
      lessonDescEn: string;
      youtubeUrl: string;
      videoUrlHint: string;
      duration: string;
      quizUrl: string;
      noLessons: string;
    };
    samplesTab: {
      title: string;
      subtitle: string;
      addSample: string;
      editSample: string;
      titleId: string;
      titleEn: string;
      subtitleId: string;
      subtitleEn: string;
      youtubeUrl: string;
      duration: string;
      empty: string;
    };
    studentsTab: {
      title: string;
      subtitle: string;
      addStudent: string;
      editStudent: string;
      quickBulkTitle: string;
      quickBulkHint: string;
      quickBulkPlaceholder: string;
      quickBulkBtn: string;
      quickBulkSuccess: string;
      name: string;
      whatsapp: string;
      email: string;
      classCode: string;
      assignedCourses: string;
      progressCol: string;
      actionsCol: string;
      searchPlaceholder: string;
      noStudents: string;
      totalStudentsLabel: string;
      resetProgress: string;
      resetProgressConfirm: string;
    };
    contentTab: {
      title: string;
      subtitle: string;
      siteInfo: string;
      whatsappNumber: string;
      contactEmail: string;
      heroTaglineId: string;
      heroTaglineEn: string;
      heroDescId: string;
      heroDescEn: string;
      heroImageTitle: string;
      heroImageSubtitle: string;
      heroImageUrlLabel: string;
      heroImageUrlPlaceholder: string;
      heroImageUploadBtn: string;
      heroImageResetBtn: string;
      heroImageSpecLabel: string;
      heroImageSpecText: string;
      heroImageUploadHint: string;
      heroImageUploadSuccess: string;
      heroImageUploadError: string;
      aboutHeadingId: string;
      aboutHeadingEn: string;
      aboutBodyId: string;
      aboutBodyEn: string;
      highlightsTitle: string;
      highlightsSubtitle: string;
      highlightColumn: string;
      highlightTitleId: string;
      highlightSubId: string;
      highlightTitleEn: string;
      highlightSubEn: string;
      testimonialsTitle: string;
      addTestimonial: string;
      editTestimonial: string;
      tName: string;
      tRoleId: string;
      tRoleEn: string;
      tCourse: string;
      tLocation: string;
      tQuoteId: string;
      tQuoteEn: string;
    };
    databaseTab: {
      title: string;
      subtitle: string;
      scriptUrlLabel: string;
      scriptUrlPlaceholder: string;
      saveUrlBtn: string;
      pullBtn: string;
      pushBtn: string;
      testOk: string;
      testFail: string;
      lastSynced: string;
      notConnected: string;
      resetLocalBtn: string;
      resetLocalConfirm: string;
      guideTitle: string;
      guideSteps: string[];
      codeTitle: string;
      copyCode: string;
      copiedCode: string;
      downloadCode: string;
    };
  };
}

export const translations: Record<Lang, Translations> = {
  id: {
    nav: {
      about: 'Tentang',
      sampleClass: 'Model Kelas',
      courses: 'Kursus',
      testimonials: 'Testimoni',
      ecourse: 'E-Course',
      mudarris: 'Mudarris',
      cart: 'Keranjang',
    },
    hero: {
      ctaPrimary: 'Lihat Kursus Tersedia',
      ctaSecondary: 'Masuk Portal E-Course',
      arabicGreeting: 'أَهْلًا وَسَهْلًا فِي كَلَامِنَا',
      statsLessons: 'Video Terstruktur',
      statsTracks: '2 Bahasa Pengantar',
      statsFlexible: 'Histori Tersimpan',
      statsCertificate: 'Sertifikat Kursus',
      statsLessonsSub: 'Belajar bertahap sesuai urutan',
      statsTracksSub: 'Tersedia Indonesia & English',
      statsFlexibleSub: 'Lanjutkan kapan saja tanpa ulang',
      statsCertificateSub: 'Setelah kuis & evaluasi akhir',
    },
    about: {
      label: 'Tentang Kursus',
      steps: [
        {
          num: '01',
          title: 'Materi Sistematis Berbasis Video',
          desc: 'Setiap paket kursus disusun berurutan mulai dari konsep dasar hingga penerapan praktis agar peserta tidak bingung menentukan langkah belajar.',
        },
        {
          num: '02',
          title: 'Dua Bahasa Pengantar',
          desc: 'Peserta dapat memilih kelas yang dijelaskan dalam Bahasa Indonesia atau Bahasa Inggris sesuai kenyamanan masing-masing.',
        },
        {
          num: '03',
          title: 'Kuis & Evaluasi Terarah',
          desc: 'Setelah menyelesaikan satu video pelajaran, peserta langsung mengerjakan kuis latihan untuk memperkuat pemahaman sebelum naik ke materi berikutnya.',
        },
        {
          num: '04',
          title: 'Progres Tersimpan Otomatis',
          desc: 'Masuk kembali menggunakan email dan kode kelas yang terdaftar untuk langsung melanjutkan dari pelajaran terakhir yang belum selesai.',
        },
      ],
    },
    sampleClass: {
      label: 'Video Model Kelas',
      title: 'Lihat cara mengajar di Kalaamunaa',
      subtitle:
        'Tonton cuplikan kelas langsung di bawah ini untuk merasakan penyampaian materi dari Mudarris sebelum mendaftar.',
      nowPlaying: 'Sedang diputar',
      empty: 'Video model kelas belum ditambahkan oleh Mudarris.',
      noEmbed: 'Tautan video ini belum dapat diputar langsung di halaman.',
      openYoutube: 'Buka di YouTube',
      openVideo: 'Buka Video',
    },
    courses: {
      label: 'Kursus Tersedia',
      title: 'Pilih paket kursus yang sesuai tujuan belajar Anda',
      subtitle: '',
      mudarrisLabel: 'Mudarris',
      filterAll: 'Semua Bahasa',
      filterId: 'Bahasa Indonesia',
      filterEn: 'English',
      langId: 'Bahasa Indonesia',
      langEn: 'English',
      langBoth: 'Indonesia & English',
      outcomesTitle: 'Capaian kursus',
      lessonsCount: 'video materi',
      addToCart: 'Tambah ke Keranjang',
      addedToCart: 'Ditambahkan',
      buyNow: 'Beli Langsung',
      currencyLabel: 'Mata uang',
      empty: 'Belum ada kursus yang dibuka pada kategori ini.',
    },
    testimonials: {
      label: 'Testimoni Peserta',
      title: 'Cerita belajar dari para peserta Kalaamunaa',
      subtitle:
        'Pengalaman nyata peserta yang mengikuti pembelajaran bahasa Arab secara terarah bersama Kalaamunaa.',
    },
    ctaBanner: {
      title: 'Sudah terdaftar sebagai peserta?',
      subtitle:
        'Buka Portal E-Course menggunakan email dan kode kelas yang diberikan Mudarris untuk melanjutkan pelajaran terakhir Anda.',
      ecourseBtn: 'Buka Portal E-Course',
      whatsappBtn: 'Tanya via WhatsApp',
    },
    footer: {
      tagline: 'Kursus bahasa Arab online terstruktur untuk penutur Indonesia dan internasional.',
      navigation: 'Navigasi',
      contact: 'Kontak',
      whatsappLabel: 'WhatsApp Pendaftaran',
      emailLabel: 'Email',
      rights: 'Hak cipta dilindungi.',
    },
    cart: {
      title: 'Keranjang Kursus',
      empty: 'Keranjang Anda masih kosong',
      emptySub: 'Pilih paket kursus yang ingin dipelajari untuk memulai pemesanan melalui WhatsApp.',
      browseCourses: 'Lihat Kursus',
      total: 'Total',
      messagePreview: 'Pesan otomatis ke WhatsApp Mudarris',
      checkoutWhatsapp: 'Pesan via WhatsApp',
      copyMessage: 'Salin Pesan',
      copied: 'Pesan disalin',
      remove: 'Hapus',
      clearCart: 'Kosongkan',
      close: 'Tutup',
      selectClassLabel: 'Pilih jenis kelas sebelum mengirim pesan',
      classIdOption: 'Kelas Berbahasa Indonesia',
      classIdDesc: 'Pesan pembelian akan dikirim dalam Bahasa Indonesia',
      classIntlOption: 'International Class',
      classIntlDesc: 'Order message will be sent in English',
      selectClassHint: 'Pilih Kelas Berbahasa Indonesia atau International Class terlebih dahulu untuk mengaktifkan tombol pesan WhatsApp.',
      buyNowTitle: 'Konfirmasi Pembelian Kursus',
    },
    ecourse: {
      badge: 'Portal E-Course',
      loginTitle: 'Masuk ke Ruang Belajar Anda',
      loginSubtitle:
        'Masukkan email dan kode kelas yang telah didaftarkan oleh Mudarris Kalaamunaa untuk membuka kursus Anda.',
      emailLabel: 'Email Terdaftar',
      emailPlaceholder: 'nama@email.com',
      classCodeLabel: 'Kode Kelas',
      classCodePlaceholder: 'Contoh: KLM-AR-101',
      enterBtn: 'Buka Kursus',
      loginError: 'Email atau kode kelas tidak ditemukan. Pastikan data sesuai pendaftaran dari Mudarris.',
      loginHelper:
        'Belum punya akses? Silakan beli paket kursus di halaman utama atau hubungi Mudarris melalui WhatsApp.',
      welcomeBack: 'Assalamualaikum,',
      logout: 'Keluar',
      yourCourses: 'Kursus Anda',
      resumeBanner: 'Melanjutkan dari materi terakhir Anda',
      progressLabel: 'Progres Kursus',
      lessonOf: 'Pelajaran',
      completedCount: 'selesai',
      markWatched: 'Sudah Menonton',
      watchedBadge: 'Sudah Ditonton',
      openQuiz: 'Kerjakan Kuis (Google Form)',
      markQuizDone: 'Tandai Kuis Selesai',
      quizDoneBadge: 'Kuis Selesai',
      quizLockedHint: 'Tonton video dan klik "Sudah Menonton" terlebih dahulu untuk membuka kuis.',
      nextLessonLockedHint: 'Tonton video materi dan selesaikan kuis latihan terlebih dahulu untuk membuka pelajaran berikutnya.',
      evalLockedHint: 'Selesaikan seluruh video dan kuis terlebih dahulu untuk membuka evaluasi akhir.',
      nextLesson: 'Materi Berikutnya',
      prevLesson: 'Materi Sebelumnya',
      finalSectionTitle: 'Evaluasi Akhir & Sertifikat',
      finalSectionSub:
        'Setelah menyelesaikan seluruh video dan kuis, isi evaluasi akhir lalu ajukan pembuatan sertifikat kursus Anda.',
      openEvaluation: 'Isi Evaluasi Akhir',
      markEvaluationDone: 'Tandai Evaluasi Selesai',
      evaluationDone: 'Evaluasi Selesai',
      applyCertificate: 'Ajukan Sertifikat Kursus',
      certLockedHint: 'Selesaikan semua video, kuis, dan evaluasi akhir untuk membuka tombol pengajuan sertifikat.',
      certUnlockedHint: 'Selamat! Seluruh tahapan kursus selesai. Silakan ajukan sertifikat Anda melalui formulir resmi.',
      lessonsListTitle: 'Daftar Materi',
      statusWatched: 'Ditonton',
      statusQuizDone: 'Kuis Selesai',
      statusPending: 'Belum',
      statusLocked: 'Terkunci',
      noCoursesAssigned: 'Belum ada kursus yang ditugaskan ke akun ini. Hubungi Mudarris.',
      noLessonsYet: 'Mudarris belum menambahkan video materi untuk kursus ini.',
      syncNote: 'Histori belajar tersimpan otomatis untuk akun Anda.',
    },
    mudarris: {
      loginTitle: 'Portal Mudarris',
      loginSubtitle: '',
      usernameLabel: 'Username',
      passwordLabel: 'Password',
      loginBtn: 'Masuk Dasbor',
      loginError: 'Username atau password tidak sesuai.',
      backHome: 'Kembali ke Beranda',
      headerTitle: 'Dasbor Mudarris Kalaamunaa',
      headerSubtitle: 'Kelola seluruh konten kursus, peserta, dan penyimpanan Google Sheets dari satu tempat.',
      logout: 'Keluar',
      syncStatusLocal: 'Tersimpan di perangkat ini (lokal)',
      syncStatusConnected: 'Terhubung ke Google Sheets',
      syncNowBtn: 'Sinkronkan',
      tabs: {
        courses: 'Kursus & Materi',
        samples: 'Video Model Kelas',
        students: 'Peserta',
        content: 'Halaman & Testimoni',
        database: 'Google Sheets',
      },
      common: {
        save: 'Simpan',
        cancel: 'Batal',
        add: 'Tambah',
        edit: 'Ubah',
        delete: 'Hapus',
        confirmDelete: 'Yakin ingin menghapus data ini?',
        saved: 'Perubahan tersimpan.',
        deleted: 'Data dihapus.',
        moveUp: 'Naikkan',
        moveDown: 'Turunkan',
        optional: 'opsional',
        active: 'Tampil',
        hidden: 'Disembunyikan',
      },
      coursesTab: {
        title: 'Daftar Kursus & Kurikulum',
        subtitle: 'Tambah kursus baru atau kelola video pelajaran, tautan kuis, evaluasi akhir, dan sertifikat di dalamnya.',
        addCourse: 'Tambah Kursus',
        editCourse: 'Ubah Kursus',
        courseTitleId: 'Nama Kursus (Indonesia)',
        courseTitleEn: 'Course Name (English)',
        arabicTitle: 'Judul Arab',
        mudarrisName: 'Nama Mudarris',
        mudarrisNamePlaceholder: 'Contoh: Ustadz Ahmad Al-Farisi',
        courseCode: 'Kode Kelas Default',
        instructionLang: 'Bahasa Pengantar',
        levelId: 'Tingkat (Indonesia)',
        levelEn: 'Level (English)',
        currency: 'Mata Uang Kursus',
        price: 'Harga Kursus',
        currencyIdrOption: 'Rupiah (IDR)',
        currencyUsdOption: 'Dolar (USD)',
        descId: 'Deskripsi (Indonesia)',
        descEn: 'Description (English)',
        outcomesId: 'Capaian Kursus (Indonesia)',
        outcomesEn: 'Course Outcomes (English)',
        outcomesHint: 'Tulis satu capaian per baris.',
        coverImage: 'URL Gambar Sampul',
        evaluationUrl: 'Link Google Form Evaluasi Akhir',
        certificateUrl: 'Link Google Form Pengajuan Sertifikat',
        isActive: 'Tampilkan kursus di halaman utama',
        manageLessons: 'Kelola Video & Kuis',
        hideLessons: 'Tutup Materi',
        addLesson: 'Tambah Video',
        editLesson: 'Ubah Video',
        lessonTitleId: 'Judul Video (Indonesia)',
        lessonTitleEn: 'Video Title (English)',
        lessonDescId: 'Ringkasan (Indonesia)',
        lessonDescEn: 'Summary (English)',
        youtubeUrl: 'Link Video (Google Drive / YouTube)',
        videoUrlHint: 'Untuk Google Drive, pastikan akses berbagi disetel ke "Siapa saja yang memiliki link" (Viewer).',
        duration: 'Durasi (mis. 18:20)',
        quizUrl: 'Link Google Form Kuis',
        noLessons: 'Belum ada video pelajaran. Klik Tambah Video untuk memulai.',
      },
      samplesTab: {
        title: 'Video Model Kelas',
        subtitle: 'Video YouTube di sini tampil langsung di halaman utama dan dapat ditonton semua pengunjung.',
        addSample: 'Tambah Video Model',
        editSample: 'Ubah Video Model',
        titleId: 'Judul (Indonesia)',
        titleEn: 'Title (English)',
        subtitleId: 'Keterangan Singkat (Indonesia)',
        subtitleEn: 'Short Subtitle (English)',
        youtubeUrl: 'Link YouTube',
        duration: 'Durasi',
        empty: 'Belum ada video model kelas.',
      },
      studentsTab: {
        title: 'Manajemen Peserta',
        subtitle: 'Daftarkan peserta secara manual dengan Nama, Nomor WhatsApp, Email, dan Kode Kelas. Email dan kode kelas menjadi kunci masuk Portal E-Course.',
        addStudent: 'Daftarkan Peserta',
        editStudent: 'Ubah Data Peserta',
        quickBulkTitle: 'Tambah Cepat (Format: Nama, Nomor WhatsApp, Email)',
        quickBulkHint: 'Satu peserta per baris. Pilih kode kelas dan kursus di formulir bawah sebelum mengimpor.',
        quickBulkPlaceholder: 'Contoh:\nAhmad Fauzi, 081234567890, ahmad@email.com\nSiti Rahma, 082233445566, siti@email.com',
        quickBulkBtn: 'Daftarkan Semua Baris',
        quickBulkSuccess: 'peserta berhasil ditambahkan.',
        name: 'Nama Lengkap',
        whatsapp: 'Nomor WhatsApp',
        email: 'Email Peserta',
        classCode: 'Kode Kelas',
        assignedCourses: 'Kursus yang Diikuti',
        progressCol: 'Progres Belajar',
        actionsCol: 'Aksi',
        searchPlaceholder: 'Cari nama, email, atau kode kelas...',
        noStudents: 'Belum ada peserta terdaftar.',
        totalStudentsLabel: 'Total murid terdaftar',
        resetProgress: 'Reset Progres',
        resetProgressConfirm: 'Yakin ingin mereset histori belajar peserta ini?',
      },
      contentTab: {
        title: 'Konten Beranda & Testimoni',
        subtitle: 'Perbarui narasi utama, nomor WhatsApp pemesanan, dan testimoni peserta yang tampil di halaman depan.',
        siteInfo: 'Informasi Utama & Kontak',
        whatsappNumber: 'Nomor WhatsApp Checkout',
        contactEmail: 'Email Kontak',
        heroTaglineId: 'Judul Utama Beranda (Indonesia)',
        heroTaglineEn: 'Hero Headline (English)',
        heroDescId: 'Deskripsi Utama (Indonesia)',
        heroDescEn: 'Hero Description (English)',
        heroImageTitle: 'Gambar Utama Beranda (Hero Banner)',
        heroImageSubtitle: 'Ganti gambar utama yang tampil di sisi kanan banner halaman depan.',
        heroImageUrlLabel: 'Link Gambar (URL / Google Drive)',
        heroImageUrlPlaceholder: 'https://... atau biarkan kosong untuk gambar bawaan',
        heroImageUploadBtn: 'Upload Gambar',
        heroImageResetBtn: 'Kembalikan Bawaan',
        heroImageSpecLabel: 'Ukuran yang sesuai:',
        heroImageSpecText:
          '1200 × 900 px (rasio 4:3, landscape) atau 1200 × 800 px (3:2). Format JPG, PNG, atau WebP. Hindari menaruh objek penting di pojok kiri bawah karena tertutup logo Kalaamunaa.',
        heroImageUploadHint:
          'Gambar yang diupload langsung akan dikompresi otomatis agar aman tersinkron ke Google Sheets. Untuk ketajaman maksimal, gunakan link URL HTTPS atau Google Drive (akses berbagi: Anyone with the link).',
        heroImageUploadSuccess: 'Gambar siap digunakan. Klik tombol Simpan di bawah untuk menerapkan.',
        heroImageUploadError: 'Gambar gagal diproses. Gunakan file JPG/PNG/WebP lain atau tempel link URL.',
        aboutHeadingId: 'Judul Tentang Kursus (Indonesia)',
        aboutHeadingEn: 'About Heading (English)',
        aboutBodyId: 'Isi Tentang Kursus (Indonesia)',
        aboutBodyEn: 'About Description (English)',
        highlightsTitle: 'Poin Utama di Bawah Banner (4 Kolom)',
        highlightsSubtitle: 'Ubah judul dan keterangan singkat untuk keempat poin di bawah halaman utama dalam Bahasa Indonesia maupun English.',
        highlightColumn: 'Kolom',
        highlightTitleId: 'Judul (Indonesia)',
        highlightSubId: 'Keterangan (Indonesia)',
        highlightTitleEn: 'Title (English)',
        highlightSubEn: 'Subtitle (English)',
        testimonialsTitle: 'Testimoni Peserta',
        addTestimonial: 'Tambah Testimoni',
        editTestimonial: 'Ubah Testimoni',
        tName: 'Nama Peserta',
        tRoleId: 'Profesi / Status (Indonesia)',
        tRoleEn: 'Role / Background (English)',
        tCourse: 'Kursus yang Diikuti',
        tLocation: 'Kota / Negara',
        tQuoteId: 'Kutipan Testimoni (Indonesia)',
        tQuoteEn: 'Testimonial Quote (English)',
      },
      databaseTab: {
        title: 'Koneksi Database Google Sheets',
        subtitle: 'Hubungkan website dengan Google Spreadsheet melalui ekstensi Google Apps Script agar seluruh data tersimpan online dan tersinkron di semua perangkat.',
        scriptUrlLabel: 'URL Web App Google Apps Script',
        scriptUrlPlaceholder: 'https://script.google.com/macros/s/..../exec',
        saveUrlBtn: 'Simpan URL & Uji Koneksi',
        pullBtn: 'Ambil Data dari Sheet',
        pushBtn: 'Kirim Data Saat Ini ke Sheet',
        testOk: 'Koneksi berhasil dan data tersinkron.',
        testFail: 'Gagal terhubung. Pastikan URL berakhiran /exec dan akses Web App diatur ke "Anyone".',
        lastSynced: 'Terakhir tersinkron:',
        notConnected: 'Belum terhubung ke Google Sheets. Saat ini data tersimpan di browser perangkat ini.',
        resetLocalBtn: 'Kembalikan Data Contoh Awal',
        resetLocalConfirm: 'Kembalikan seluruh data lokal ke data contoh awal Kalaamunaa?',
        guideTitle: 'Langkah Pemasangan (5 Menit)',
        guideSteps: [
          'Buat Google Spreadsheet baru di akun Google Anda, beri nama "Database Kalaamunaa".',
          'Klik menu Ekstensi > Apps Script.',
          'Hapus kode bawaan, lalu tempel kode Apps Script di bawah ini dan klik Simpan.',
          'Klik Terapkan (Deploy) > Deployment Baru > pilih jenis Aplikasi Web (Web App). Atur "Jalankan sebagai: Saya" dan "Yang memiliki akses: Siapa saja (Anyone)".',
          'Salin URL Aplikasi Web (berakhiran /exec), tempel pada kolom di atas, lalu klik "Simpan URL & Uji Koneksi" dan "Kirim Data Saat Ini ke Sheet".',
        ],
        codeTitle: 'Kode Google Apps Script (Code.gs)',
        copyCode: 'Salin Kode',
        copiedCode: 'Kode disalin',
        downloadCode: 'Unduh Code.gs',
      },
    },
  },
  en: {
    nav: {
      about: 'About',
      sampleClass: 'Sample Class',
      courses: 'Courses',
      testimonials: 'Testimonials',
      ecourse: 'E-Course',
      mudarris: 'Mudarris',
      cart: 'Cart',
    },
    hero: {
      ctaPrimary: 'Explore Open Courses',
      ctaSecondary: 'Open E-Course Portal',
      arabicGreeting: 'أَهْلًا وَسَهْلًا فِي كَلَامِنَا',
      statsLessons: 'Structured Video Lessons',
      statsTracks: 'Bilingual Instruction',
      statsFlexible: 'Saved Progress',
      statsCertificate: 'Completion Certificate',
      statsLessonsSub: 'Follow lessons step by step',
      statsTracksSub: 'Taught in Indonesian & English',
      statsFlexibleSub: 'Resume right where you left off',
      statsCertificateSub: 'After quizzes & final evaluation',
    },
    about: {
      label: 'About the Course',
      steps: [
        {
          num: '01',
          title: 'Structured Video Curriculum',
          desc: 'Every course progresses smoothly from foundational rules to everyday application so learners always know what to study next.',
        },
        {
          num: '02',
          title: 'Two Languages of Instruction',
          desc: 'Choose classes taught clearly in either Bahasa Indonesia or English to match your preferred learning language.',
        },
        {
          num: '03',
          title: 'Guided Quizzes & Evaluation',
          desc: 'Right after finishing each lesson video, complete a linked Google Form quiz to reinforce comprehension before advancing.',
        },
        {
          num: '04',
          title: 'Automatic Progress History',
          desc: 'Sign back in with your registered email and class code to resume from your exact last lesson instead of starting over.',
        },
      ],
    },
    sampleClass: {
      label: 'Sample Class Videos',
      title: 'Preview the Kalaamunaa teaching style',
      subtitle:
        'Watch sample class recordings directly on this page to experience how our Mudarris delivers every lesson.',
      nowPlaying: 'Now playing',
      empty: 'No sample class videos have been added by the Mudarris yet.',
      noEmbed: 'This video link cannot be embedded directly on the page.',
      openYoutube: 'Open on YouTube',
      openVideo: 'Open Video',
    },
    courses: {
      label: 'Available Courses',
      title: 'Choose the right course package for your goals',
      subtitle: '',
      mudarrisLabel: 'Mudarris',
      filterAll: 'All Languages',
      filterId: 'Bahasa Indonesia',
      filterEn: 'English',
      langId: 'Bahasa Indonesia',
      langEn: 'English',
      langBoth: 'Indonesian & English',
      outcomesTitle: 'Course outcomes',
      lessonsCount: 'video lessons',
      addToCart: 'Add to Cart',
      addedToCart: 'Added',
      buyNow: 'Buy Now',
      currencyLabel: 'Currency',
      empty: 'No open courses match this language filter.',
    },
    testimonials: {
      label: 'Student Testimonials',
      title: 'Learning stories from Kalaamunaa students',
      subtitle:
        'Real reflections from learners building confidence in Arabic through structured study at Kalaamunaa.',
    },
    ctaBanner: {
      title: 'Already enrolled in a class?',
      subtitle:
        'Enter the E-Course Portal with your registered email and class code to continue from your last completed lesson.',
      ecourseBtn: 'Open E-Course Portal',
      whatsappBtn: 'Ask via WhatsApp',
    },
    footer: {
      tagline: 'Structured online Arabic courses for Indonesian and international learners.',
      navigation: 'Navigation',
      contact: 'Contact',
      whatsappLabel: 'Registration WhatsApp',
      emailLabel: 'Email',
      rights: 'All rights reserved.',
    },
    cart: {
      title: 'Course Cart',
      empty: 'Your cart is empty',
      emptySub: 'Add one or more courses to prepare your WhatsApp order message.',
      browseCourses: 'Browse Courses',
      total: 'Total',
      messagePreview: 'Pre-filled message to Mudarris WhatsApp',
      checkoutWhatsapp: 'Order via WhatsApp',
      copyMessage: 'Copy Message',
      copied: 'Message copied',
      remove: 'Remove',
      clearCart: 'Clear',
      close: 'Close',
      selectClassLabel: 'Choose your class option before sending',
      classIdOption: 'Kelas Berbahasa Indonesia',
      classIdDesc: 'Pesan pembelian akan dikirim dalam Bahasa Indonesia',
      classIntlOption: 'International Class',
      classIntlDesc: 'Order message will be sent in English',
      selectClassHint: 'Please select Kelas Berbahasa Indonesia or International Class first to enable the WhatsApp order button.',
      buyNowTitle: 'Confirm Course Purchase',
    },
    ecourse: {
      badge: 'E-Course Portal',
      loginTitle: 'Enter Your Learning Space',
      loginSubtitle:
        'Use the email address and class code registered by your Kalaamunaa Mudarris to unlock your enrolled courses.',
      emailLabel: 'Registered Email',
      emailPlaceholder: 'you@email.com',
      classCodeLabel: 'Class Code',
      classCodePlaceholder: 'Example: KLM-AR-101',
      enterBtn: 'Unlock Courses',
      loginError: 'Email or class code not found. Please verify the details provided by your Mudarris.',
      loginHelper:
        'Not enrolled yet? Select a course on the main page or reach out to our Mudarris on WhatsApp.',
      welcomeBack: 'Assalamualaikum,',
      logout: 'Sign Out',
      yourCourses: 'Your Courses',
      resumeBanner: 'Resuming from your last unfinished lesson',
      progressLabel: 'Course Progress',
      lessonOf: 'Lesson',
      completedCount: 'completed',
      markWatched: 'Mark as Watched',
      watchedBadge: 'Watched',
      openQuiz: 'Open Quiz (Google Form)',
      markQuizDone: 'Mark Quiz Complete',
      quizDoneBadge: 'Quiz Completed',
      quizLockedHint: 'Watch the video and click "Mark as Watched" first to unlock this quiz.',
      nextLessonLockedHint: 'Watch the video lesson and complete the practice quiz first to unlock the next lesson.',
      evalLockedHint: 'Complete all lesson videos and quizzes first to unlock the final evaluation.',
      nextLesson: 'Next Lesson',
      prevLesson: 'Previous Lesson',
      finalSectionTitle: 'Final Evaluation & Certificate',
      finalSectionSub:
        'After finishing every lesson video and quiz, submit your final evaluation and request your official course certificate.',
      openEvaluation: 'Open Final Evaluation',
      markEvaluationDone: 'Mark Evaluation Done',
      evaluationDone: 'Evaluation Completed',
      applyCertificate: 'Apply for Course Certificate',
      certLockedHint: 'Complete all lessons, quizzes, and the final evaluation to unlock the certificate request form.',
      certUnlockedHint: 'Congratulations! You have finished every stage. Submit your certificate request using the official form.',
      lessonsListTitle: 'Course Curriculum',
      statusWatched: 'Watched',
      statusQuizDone: 'Quiz Done',
      statusPending: 'Pending',
      statusLocked: 'Locked',
      noCoursesAssigned: 'No courses are assigned to this account yet. Please contact your Mudarris.',
      noLessonsYet: 'No video lessons have been added to this course yet.',
      syncNote: 'Your learning history is automatically saved to your account.',
    },
    mudarris: {
      loginTitle: 'Mudarris Portal',
      loginSubtitle: '',
      usernameLabel: 'Username',
      passwordLabel: 'Password',
      loginBtn: 'Sign In to Dashboard',
      loginError: 'Invalid username or password.',
      backHome: 'Back to Home',
      headerTitle: 'Kalaamunaa Mudarris Dashboard',
      headerSubtitle: 'Manage courses, students, homepage content, and Google Sheets sync in one simple workspace.',
      logout: 'Sign Out',
      syncStatusLocal: 'Saved locally on this device',
      syncStatusConnected: 'Connected to Google Sheets',
      syncNowBtn: 'Sync Now',
      tabs: {
        courses: 'Courses & Lessons',
        samples: 'Sample Videos',
        students: 'Students',
        content: 'Page & Testimonials',
        database: 'Google Sheets',
      },
      common: {
        save: 'Save',
        cancel: 'Cancel',
        add: 'Add',
        edit: 'Edit',
        delete: 'Delete',
        confirmDelete: 'Are you sure you want to delete this item?',
        saved: 'Changes saved.',
        deleted: 'Item deleted.',
        moveUp: 'Move up',
        moveDown: 'Move down',
        optional: 'optional',
        active: 'Published',
        hidden: 'Hidden',
      },
      coursesTab: {
        title: 'Courses & Curriculum',
        subtitle: 'Create courses and manage lesson videos, Google Form quizzes, final evaluation links, and certificate forms.',
        addCourse: 'Add Course',
        editCourse: 'Edit Course',
        courseTitleId: 'Course Name (Indonesian)',
        courseTitleEn: 'Course Name (English)',
        arabicTitle: 'Arabic Title',
        mudarrisName: 'Instructor (Mudarris) Name',
        mudarrisNamePlaceholder: 'Example: Ustadz Ahmad Al-Farisi',
        courseCode: 'Default Class Code',
        instructionLang: 'Language of Instruction',
        levelId: 'Level (Indonesian)',
        levelEn: 'Level (English)',
        currency: 'Course Currency',
        price: 'Course Price',
        currencyIdrOption: 'Rupiah (IDR)',
        currencyUsdOption: 'Dollar (USD)',
        descId: 'Description (Indonesian)',
        descEn: 'Description (English)',
        outcomesId: 'Course Outcomes (Indonesian)',
        outcomesEn: 'Course Outcomes (English)',
        outcomesHint: 'Enter one outcome per line.',
        coverImage: 'Cover Image URL',
        evaluationUrl: 'Final Evaluation Google Form URL',
        certificateUrl: 'Certificate Request Google Form URL',
        isActive: 'Show course on homepage',
        manageLessons: 'Manage Videos & Quizzes',
        hideLessons: 'Hide Lessons',
        addLesson: 'Add Lesson',
        editLesson: 'Edit Lesson',
        lessonTitleId: 'Lesson Title (Indonesian)',
        lessonTitleEn: 'Lesson Title (English)',
        lessonDescId: 'Summary (Indonesian)',
        lessonDescEn: 'Summary (English)',
        youtubeUrl: 'Video Link (Google Drive / YouTube)',
        videoUrlHint: 'For Google Drive videos, set sharing access to "Anyone with the link" (Viewer).',
        duration: 'Duration (e.g. 18:20)',
        quizUrl: 'Quiz Google Form URL',
        noLessons: 'No lesson videos yet. Click Add Lesson to get started.',
      },
      samplesTab: {
        title: 'Sample Class Videos',
        subtitle: 'YouTube videos listed here appear on the homepage and can be watched directly by every visitor.',
        addSample: 'Add Sample Video',
        editSample: 'Edit Sample Video',
        titleId: 'Title (Indonesian)',
        titleEn: 'Title (English)',
        subtitleId: 'Short Subtitle (Indonesian)',
        subtitleEn: 'Short Subtitle (English)',
        youtubeUrl: 'YouTube URL',
        duration: 'Duration',
        empty: 'No sample class videos yet.',
      },
      studentsTab: {
        title: 'Student Management',
        subtitle: 'Register students directly with Name, WhatsApp Number, Email, and Class Code. Email + class code unlock the E-Course Portal.',
        addStudent: 'Register Student',
        editStudent: 'Edit Student',
        quickBulkTitle: 'Quick Bulk Add (Format: Name, WhatsApp, Email)',
        quickBulkHint: 'One student per line. Choose class code and courses in the form below before importing.',
        quickBulkPlaceholder: 'Example:\nAhmad Fauzi, 081234567890, ahmad@email.com\nSiti Rahma, 082233445566, siti@email.com',
        quickBulkBtn: 'Enroll All Lines',
        quickBulkSuccess: 'students enrolled.',
        name: 'Full Name',
        whatsapp: 'WhatsApp Number',
        email: 'Student Email',
        classCode: 'Class Code',
        assignedCourses: 'Assigned Courses',
        progressCol: 'Progress',
        actionsCol: 'Actions',
        searchPlaceholder: 'Search name, email, or class code...',
        noStudents: 'No enrolled students yet.',
        totalStudentsLabel: 'Total enrolled students',
        resetProgress: 'Reset Progress',
        resetProgressConfirm: 'Are you sure you want to reset this student learning history?',
      },
      contentTab: {
        title: 'Homepage Content & Testimonials',
        subtitle: 'Update hero messaging, WhatsApp checkout number, about copy, and student testimonials shown on the main page.',
        siteInfo: 'Main Info & Contact',
        whatsappNumber: 'Checkout WhatsApp Number',
        contactEmail: 'Contact Email',
        heroTaglineId: 'Hero Headline (Indonesian)',
        heroTaglineEn: 'Hero Headline (English)',
        heroDescId: 'Hero Description (Indonesian)',
        heroDescEn: 'Hero Description (English)',
        heroImageTitle: 'Homepage Hero Image',
        heroImageSubtitle: 'Customize the featured image shown on the right side of the homepage hero banner.',
        heroImageUrlLabel: 'Image Link (URL / Google Drive)',
        heroImageUrlPlaceholder: 'https://... or leave empty for default image',
        heroImageUploadBtn: 'Upload Image',
        heroImageResetBtn: 'Reset to Default',
        heroImageSpecLabel: 'Recommended size:',
        heroImageSpecText:
          '1200 × 900 px (4:3 landscape) or 1200 × 800 px (3:2). JPG, PNG, or WebP. Avoid placing key details in the bottom-left corner where the Kalaamunaa logo badge sits.',
        heroImageUploadHint:
          'Directly uploaded images are automatically resized and compressed to sync safely with Google Sheets. For maximum sharpness, use an HTTPS or Google Drive image link (shared as Anyone with the link).',
        heroImageUploadSuccess: 'Image ready. Click Save below to apply.',
        heroImageUploadError: 'Could not process this image file. Try another JPG/PNG/WebP or paste an image URL.',
        aboutHeadingId: 'About Heading (Indonesian)',
        aboutHeadingEn: 'About Heading (English)',
        aboutBodyId: 'About Description (Indonesian)',
        aboutBodyEn: 'About Description (English)',
        highlightsTitle: 'Hero Highlight Strip (4 Columns)',
        highlightsSubtitle: 'Edit the title and subtitle for all four items beneath the homepage hero in both Indonesian and English.',
        highlightColumn: 'Column',
        highlightTitleId: 'Title (Indonesian)',
        highlightSubId: 'Subtitle (Indonesian)',
        highlightTitleEn: 'Title (English)',
        highlightSubEn: 'Subtitle (English)',
        testimonialsTitle: 'Student Testimonials',
        addTestimonial: 'Add Testimonial',
        editTestimonial: 'Edit Testimonial',
        tName: 'Student Name',
        tRoleId: 'Role / Background (Indonesian)',
        tRoleEn: 'Role / Background (English)',
        tCourse: 'Course Taken',
        tLocation: 'City / Country',
        tQuoteId: 'Quote (Indonesian)',
        tQuoteEn: 'Quote (English)',
      },
      databaseTab: {
        title: 'Google Sheets Database Connection',
        subtitle: 'Connect this site to a Google Spreadsheet using Google Apps Script so all courses, students, and progress sync online.',
        scriptUrlLabel: 'Google Apps Script Web App URL',
        scriptUrlPlaceholder: 'https://script.google.com/macros/s/..../exec',
        saveUrlBtn: 'Save URL & Test Connection',
        pullBtn: 'Pull Data from Sheet',
        pushBtn: 'Push Current Data to Sheet',
        testOk: 'Connected successfully and data synced.',
        testFail: 'Connection failed. Make sure the URL ends with /exec and Web App access is set to "Anyone".',
        lastSynced: 'Last synced:',
        notConnected: 'Not connected to Google Sheets yet. Data is currently stored in this browser.',
        resetLocalBtn: 'Restore Initial Sample Data',
        resetLocalConfirm: 'Restore all local data back to the initial Kalaamunaa samples?',
        guideTitle: 'Setup Guide (5 Minutes)',
        guideSteps: [
          'Create a new Google Spreadsheet named "Database Kalaamunaa".',
          'Open Extensions > Apps Script.',
          'Replace the starter code with the script below and click Save.',
          'Click Deploy > New deployment > choose Web App. Set "Execute as: Me" and "Who has access: Anyone".',
          'Copy the Web App URL (ending in /exec), paste it above, click "Save URL & Test Connection", then click "Push Current Data to Sheet".',
        ],
        codeTitle: 'Google Apps Script Code (Code.gs)',
        copyCode: 'Copy Code',
        copiedCode: 'Code copied',
        downloadCode: 'Download Code.gs',
      },
    },
  },
};
