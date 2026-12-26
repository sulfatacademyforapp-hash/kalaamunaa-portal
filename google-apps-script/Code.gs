/**
 * Kalaamunaa Online Arabic Course — Google Apps Script Database Backend
 *
 * Cara pemasangan:
 * 1. Buat Google Spreadsheet baru (mis. "Database Kalaamunaa").
 * 2. Klik Ekstensi > Apps Script.
 * 3. Hapus semua kode bawaan, tempel seluruh kode ini, lalu simpan.
 * 4. Klik Terapkan > Deployment Baru > Aplikasi Web.
 *    - Jalankan sebagai: Saya
 *    - Yang memiliki akses: Siapa saja (Anyone)
 * 5. Salin URL Web App (berakhiran /exec) ke Portal Mudarris > tab Google Sheets.
 */

var SHEET_NAMES = {
  SETTINGS: 'Settings',
  SAMPLE_VIDEOS: 'SampleVideos',
  COURSES: 'Courses',
  LESSONS: 'Lessons',
  STUDENTS: 'Students',
  PROGRESS: 'Progress',
  TESTIMONIALS: 'Testimonials'
};

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0 && headers && headers.length > 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function writeJsonTable(ss, name, headers, rows, mapper) {
  var sheet = getOrCreateSheet(ss, name, headers);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  sheet.setFrozenRows(1);
  if (!rows || rows.length === 0) return;
  var values = rows.map(mapper);
  sheet.getRange(2, 1, values.length, headers.length).setValues(values);
}

function readTable(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var results = [];
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    if (row.join('') === '') continue;
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    results.push(obj);
  }
  return results;
}

function safeParseArray(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    var parsed = JSON.parse(String(value));
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return String(value).split('\n').map(function(s) { return s.trim(); }).filter(Boolean);
  }
}

function buildDatabaseObject(ss) {
  var settingsRows = readTable(ss, SHEET_NAMES.SETTINGS);
  var settings = {};
  settingsRows.forEach(function(r) {
    if (r.key) settings[r.key] = String(r.value || '');
  });

  var sampleVideos = readTable(ss, SHEET_NAMES.SAMPLE_VIDEOS).map(function(r) {
    return {
      id: String(r.id || ''),
      order: Number(r.order) || 1,
      titleId: String(r.titleId || ''),
      titleEn: String(r.titleEn || ''),
      subtitleId: String(r.subtitleId || ''),
      subtitleEn: String(r.subtitleEn || ''),
      youtubeUrl: String(r.youtubeUrl || ''),
      duration: String(r.duration || '')
    };
  });

  var courses = readTable(ss, SHEET_NAMES.COURSES).map(function(r) {
    return {
      id: String(r.id || ''),
      code: String(r.code || ''),
      titleId: String(r.titleId || ''),
      titleEn: String(r.titleEn || ''),
      arabicTitle: String(r.arabicTitle || ''),
      mudarrisName: String(r.mudarrisName || ''),
      instructionLang: String(r.instructionLang || 'id'),
      levelId: String(r.levelId || ''),
      levelEn: String(r.levelEn || ''),
      currency: String(r.currency || (r.instructionLang === 'en' ? 'USD' : 'IDR')),
      price: Number(r.price !== undefined && r.price !== '' ? r.price : (r.currency === 'USD' ? r.priceUSD : r.priceIDR)) || 0,
      descriptionId: String(r.descriptionId || ''),
      descriptionEn: String(r.descriptionEn || ''),
      outcomesId: safeParseArray(r.outcomesId),
      outcomesEn: safeParseArray(r.outcomesEn),
      coverImage: String(r.coverImage || ''),
      evaluationUrl: String(r.evaluationUrl || ''),
      certificateUrl: String(r.certificateUrl || ''),
      isActive: String(r.isActive) !== 'false' && r.isActive !== false,
      createdAt: String(r.createdAt || new Date().toISOString())
    };
  });

  var lessons = readTable(ss, SHEET_NAMES.LESSONS).map(function(r) {
    return {
      id: String(r.id || ''),
      courseId: String(r.courseId || ''),
      order: Number(r.order) || 1,
      titleId: String(r.titleId || ''),
      titleEn: String(r.titleEn || ''),
      descriptionId: String(r.descriptionId || ''),
      descriptionEn: String(r.descriptionEn || ''),
      youtubeUrl: String(r.youtubeUrl || ''),
      duration: String(r.duration || ''),
      quizUrl: String(r.quizUrl || '')
    };
  });

  var students = readTable(ss, SHEET_NAMES.STUDENTS).map(function(r) {
    return {
      id: String(r.id || ''),
      name: String(r.name || ''),
      whatsapp: String(r.whatsapp || ''),
      email: String(r.email || ''),
      classCode: String(r.classCode || ''),
      courseIds: safeParseArray(r.courseIds),
      enrolledAt: String(r.enrolledAt || new Date().toISOString()),
      notes: String(r.notes || '')
    };
  });

  var progress = readTable(ss, SHEET_NAMES.PROGRESS).map(function(r) {
    return {
      studentEmail: String(r.studentEmail || ''),
      courseId: String(r.courseId || ''),
      watchedLessonIds: safeParseArray(r.watchedLessonIds),
      completedQuizLessonIds: safeParseArray(r.completedQuizLessonIds),
      evaluationDone: String(r.evaluationDone) === 'true' || r.evaluationDone === true,
      lastLessonId: String(r.lastLessonId || ''),
      updatedAt: String(r.updatedAt || new Date().toISOString())
    };
  });

  var testimonials = readTable(ss, SHEET_NAMES.TESTIMONIALS).map(function(r) {
    return {
      id: String(r.id || ''),
      name: String(r.name || ''),
      roleId: String(r.roleId || ''),
      roleEn: String(r.roleEn || ''),
      courseName: String(r.courseName || ''),
      quoteId: String(r.quoteId || ''),
      quoteEn: String(r.quoteEn || ''),
      location: String(r.location || '')
    };
  });

  return {
    settings: settings,
    sampleVideos: sampleVideos,
    courses: courses,
    lessons: lessons,
    students: students,
    progress: progress,
    testimonials: testimonials
  };
}

function jsonOutput(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'getAll';
    if (action === 'ping') {
      return jsonOutput({ ok: true, status: 'ready', timestamp: new Date().toISOString() });
    }
    return jsonOutput({ ok: true, data: buildDatabaseObject(ss) });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = body.action || '';

    if (action === 'saveAll' && body.data) {
      var d = body.data;
      var settingsObj = d.settings || {};
      var settingKeys = Object.keys(settingsObj);
      writeJsonTable(
        ss,
        SHEET_NAMES.SETTINGS,
        ['key', 'value'],
        settingKeys,
        function(k) { return [k, String(settingsObj[k] || '')]; }
      );

      writeJsonTable(
        ss,
        SHEET_NAMES.SAMPLE_VIDEOS,
        ['id', 'order', 'titleId', 'titleEn', 'subtitleId', 'subtitleEn', 'youtubeUrl', 'duration'],
        d.sampleVideos || [],
        function(v) { return [v.id, v.order, v.titleId, v.titleEn, v.subtitleId, v.subtitleEn, v.youtubeUrl, v.duration]; }
      );

      writeJsonTable(
        ss,
        SHEET_NAMES.COURSES,
        ['id', 'code', 'titleId', 'titleEn', 'arabicTitle', 'mudarrisName', 'instructionLang', 'levelId', 'levelEn', 'currency', 'price', 'descriptionId', 'descriptionEn', 'outcomesId', 'outcomesEn', 'coverImage', 'evaluationUrl', 'certificateUrl', 'isActive', 'createdAt'],
        d.courses || [],
        function(c) {
          return [
            c.id, c.code, c.titleId, c.titleEn, c.arabicTitle, c.mudarrisName || '', c.instructionLang,
            c.levelId, c.levelEn, c.currency || 'IDR', Number(c.price) || 0, c.descriptionId, c.descriptionEn,
            JSON.stringify(c.outcomesId || []), JSON.stringify(c.outcomesEn || []),
            c.coverImage, c.evaluationUrl, c.certificateUrl, String(c.isActive !== false), c.createdAt
          ];
        }
      );

      writeJsonTable(
        ss,
        SHEET_NAMES.LESSONS,
        ['id', 'courseId', 'order', 'titleId', 'titleEn', 'descriptionId', 'descriptionEn', 'youtubeUrl', 'duration', 'quizUrl'],
        d.lessons || [],
        function(l) { return [l.id, l.courseId, l.order, l.titleId, l.titleEn, l.descriptionId, l.descriptionEn, l.youtubeUrl, l.duration, l.quizUrl]; }
      );

      writeJsonTable(
        ss,
        SHEET_NAMES.STUDENTS,
        ['id', 'name', 'whatsapp', 'email', 'classCode', 'courseIds', 'enrolledAt', 'notes'],
        d.students || [],
        function(s) { return [s.id, s.name, s.whatsapp, s.email, s.classCode, JSON.stringify(s.courseIds || []), s.enrolledAt, s.notes || '']; }
      );

      writeJsonTable(
        ss,
        SHEET_NAMES.PROGRESS,
        ['studentEmail', 'courseId', 'watchedLessonIds', 'completedQuizLessonIds', 'evaluationDone', 'lastLessonId', 'updatedAt'],
        d.progress || [],
        function(p) {
          return [
            p.studentEmail, p.courseId,
            JSON.stringify(p.watchedLessonIds || []),
            JSON.stringify(p.completedQuizLessonIds || []),
            String(!!p.evaluationDone), p.lastLessonId, p.updatedAt
          ];
        }
      );

      writeJsonTable(
        ss,
        SHEET_NAMES.TESTIMONIALS,
        ['id', 'name', 'roleId', 'roleEn', 'courseName', 'quoteId', 'quoteEn', 'location'],
        d.testimonials || [],
        function(t) { return [t.id, t.name, t.roleId, t.roleEn, t.courseName, t.quoteId, t.quoteEn, t.location]; }
      );

      return jsonOutput({ ok: true, savedAt: new Date().toISOString() });
    }

    if (action === 'saveProgress' && body.progress) {
      var p = body.progress;
      var sheet = getOrCreateSheet(ss, SHEET_NAMES.PROGRESS, [
        'studentEmail', 'courseId', 'watchedLessonIds', 'completedQuizLessonIds', 'evaluationDone', 'lastLessonId', 'updatedAt'
      ]);
      var values = sheet.getDataRange().getValues();
      var targetRow = -1;
      for (var i = 1; i < values.length; i++) {
        if (
          String(values[i][0]).toLowerCase() === String(p.studentEmail).toLowerCase() &&
          String(values[i][1]) === String(p.courseId)
        ) {
          targetRow = i + 1;
          break;
        }
      }
      var rowData = [
        p.studentEmail,
        p.courseId,
        JSON.stringify(p.watchedLessonIds || []),
        JSON.stringify(p.completedQuizLessonIds || []),
        String(!!p.evaluationDone),
        p.lastLessonId || '',
        p.updatedAt || new Date().toISOString()
      ];
      if (targetRow > 0) {
        sheet.getRange(targetRow, 1, 1, rowData.length).setValues([rowData]);
      } else {
        sheet.appendRow(rowData);
      }
      return jsonOutput({ ok: true, savedAt: new Date().toISOString() });
    }

    return jsonOutput({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}
