function doPost(e) {
  try {
    const raw = e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    // 1. Sheet: Sessions (1 baris per partisipan)
    const sessionsSheet = getOrCreateSheet(ss, 'Sessions', [
      'Timestamp',
      'Kode Partisipan',
      'Mode',
      'Moderator',
      'Total Durasi (detik)',
      'Total Klik Tombol',
      'Skor SUS',
      'SUS Q1', 'SUS Q2', 'SUS Q3', 'SUS Q4', 'SUS Q5',
      'SUS Q6', 'SUS Q7', 'SUS Q8', 'SUS Q9', 'SUS Q10',
      'Catatan Kualitatif'
    ]);

    const sus = Array.isArray(data.susAnswers) ? data.susAnswers : [];
    sessionsSheet.appendRow([
      data.submittedAtIso || new Date().toISOString(),
      data.respondentCode || '',
      data.mode || '',
      data.moderator || '',
      data.totalDurationSec || 0,
      data.totalClicks || 0,
      data.susScore || 0,
      sus[0] || '', sus[1] || '', sus[2] || '', sus[3] || '', sus[4] || '',
      sus[5] || '', sus[6] || '', sus[7] || '', sus[8] || '', sus[9] || '',
      data.qualitativeNote || ''
    ]);

    // 2. Sheet: Task_Timings (10 baris per partisipan)
    const tasksSheet = getOrCreateSheet(ss, 'Task_Timings', [
      'Timestamp',
      'Kode Partisipan',
      'Mode',
      'Skenario',
      'Task ID',
      'Judul Task',
      'Durasi (ms)',
      'Durasi (detik)',
      'Jumlah Klik',
      'Urutan Klik & Jeda'
    ]);

    (data.taskResults || []).forEach(function (t) {
      tasksSheet.appendRow([
        data.submittedAtIso || new Date().toISOString(),
        data.respondentCode || '',
        data.mode || '',
        t.scenarioId || '',
        t.taskId || '',
        t.title || '',
        t.durationMs || 0,
        t.durationSec || 0,
        t.clickCount || 0,
        t.pathSequence || ''
      ]);
    });

    // 3. Sheet: Click_Events (1 baris per tombol yang ditekan)
    const clicksSheet = getOrCreateSheet(ss, 'Click_Events', [
      'Timestamp Klik',
      'Kode Partisipan',
      'Task ID',
      'Urutan Klik',
      'Tombol / Elemen',
      'Dari Layar',
      'Ke Layar',
      'Waktu Sejak Mulai Task (ms)',
      'Jeda Dari Klik Sebelumnya (ms)'
    ]);

    (data.clickEvents || []).forEach(function (c) {
      clicksSheet.appendRow([
        c.timestampIso || '',
        c.respondentCode || '',
        c.taskId || '',
        c.clickOrder || 0,
        c.elementLabel || '',
        c.fromScreen || '',
        c.toScreen || '',
        c.elapsedSinceTaskStartMs || 0,
        c.deltaSincePrevClickMs || 0
      ]);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}
