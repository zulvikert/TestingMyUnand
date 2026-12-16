const STORAGE_URL_KEY = 'myunand_ut_sheets_url';

const els = {
  figmaFrame: document.getElementById('figmaFrame'),
  setupBackdrop: document.getElementById('setupBackdrop'),
  setupForm: document.getElementById('setupForm'),
  respondentCode: document.getElementById('respondentCode'),
  sessionMode: document.getElementById('sessionMode'),
  moderatorName: document.getElementById('moderatorName'),

  taskBackdrop: document.getElementById('taskBackdrop'),
  taskBadge: document.getElementById('taskBadge'),
  taskTitle: document.getElementById('taskTitle'),
  stepTrack: document.getElementById('stepTrack'),
  contextStrip: document.getElementById('contextStrip'),
  scenarioLabel: document.getElementById('scenarioLabel'),
  scenarioContext: document.getElementById('scenarioContext'),
  taskInstruction: document.getElementById('taskInstruction'),
  taskStatsRow: document.getElementById('taskStatsRow'),
  taskElapsedText: document.getElementById('taskElapsedText'),
  taskClicksText: document.getElementById('taskClicksText'),
  startWorkBtn: document.getElementById('startWorkBtn'),
  minimizeTaskBtn: document.getElementById('minimizeTaskBtn'),
  doneCheckbox: document.getElementById('doneCheckbox'),
  nextTaskBtn: document.getElementById('nextTaskBtn'),

  floatingChip: document.getElementById('floatingChip'),
  chipText: document.getElementById('chipText'),
  chipTimer: document.getElementById('chipTimer'),
  liveTimerBadge: document.getElementById('liveTimerBadge'),

  susBackdrop: document.getElementById('susBackdrop'),
  susLegend: document.getElementById('susLegend'),
  susForm: document.getElementById('susForm'),
  susQuestionsList: document.getElementById('susQuestionsList'),
  qualitativeNote: document.getElementById('qualitativeNote'),

  summaryBackdrop: document.getElementById('summaryBackdrop'),
  sheetsStatusBox: document.getElementById('sheetsStatusBox'),
  sumTotalTime: document.getElementById('sumTotalTime'),
  sumTotalClicks: document.getElementById('sumTotalClicks'),
  sumSusScore: document.getElementById('sumSusScore'),
  sumSusCategory: document.getElementById('sumSusCategory'),
  susBreakdownBox: document.getElementById('susBreakdownBox'),
  summaryTableBody: document.getElementById('summaryTableBody'),
  retrySheetsBtn: document.getElementById('retrySheetsBtn'),
  downloadCsvBtn: document.getElementById('downloadCsvBtn'),
  restartSessionBtn: document.getElementById('restartSessionBtn'),

  configSheetBtn: document.getElementById('configSheetBtn'),
  configBackdrop: document.getElementById('configBackdrop'),
  closeConfigBtn: document.getElementById('closeConfigBtn'),
  configForm: document.getElementById('configForm'),
  sheetsUrlInput: document.getElementById('sheetsUrlInput'),
  wrapperToast: document.getElementById('wrapperToast')
};

const sessionState = {
  respondentCode: 'P01',
  mode: 'Offline',
  moderator: '',
  startedAtIso: null,
  currentTaskIndex: 0,
  taskRunning: false,
  taskStartPerf: 0,
  lastClickPerf: 0,
  timerInterval: null,
  taskResults: [],
  clickEvents: [],
  currentTaskClicks: [],
  susAnswers: [],
  susScore: 0,
  susCategory: '-',
  qualitativeNote: ''
};

let toastTimer = null;
window.showWrapperToast = function (msg) {
  els.wrapperToast.textContent = msg;
  els.wrapperToast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.wrapperToast.classList.add('hidden'), 2600);
};

function formatDuration(ms) {
  const totalSec = Math.max(0, ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = (totalSec % 60).toFixed(1).padStart(4, '0');
  return `${String(mins).padStart(2, '0')}:${secs}`;
}

function getSusCategory(score) {
  if (score >= 80.3) return 'Sangat Baik (Grade A)';
  if (score >= 68) return 'Baik / Dapat Diterima (Grade B–C)';
  if (score >= 51) return 'Cukup / Perlu Perbaikan (Grade D)';
  return 'Kurang / Marginal Rendah (Grade F)';
}

function recordClickEvent(elementLabel, fromScreen = 'wrapper', toScreen = 'prototype') {
  if (!sessionState.taskRunning) return;
  const task = USABILITY_TASKS[sessionState.currentTaskIndex];
  if (!task) return;

  const nowPerf = performance.now();
  const elapsedMs = Math.max(0, Math.round(nowPerf - sessionState.taskStartPerf));
  const deltaMs = Math.max(0, Math.round(nowPerf - sessionState.lastClickPerf));
  sessionState.lastClickPerf = nowPerf;

  const clickOrder = sessionState.currentTaskClicks.length + 1;
  const eventObj = {
    timestampIso: new Date().toISOString(),
    respondentCode: sessionState.respondentCode,
    mode: sessionState.mode,
    moderator: sessionState.moderator,
    taskId: task.id,
    clickOrder,
    elementLabel,
    fromScreen,
    toScreen,
    elapsedSinceTaskStartMs: elapsedMs,
    deltaSincePrevClickMs: deltaMs
  };

  sessionState.currentTaskClicks.push(eventObj);
  sessionState.clickEvents.push(eventObj);
  els.taskClicksText.textContent = String(sessionState.currentTaskClicks.length);
}

function renderStepTrack(currentIdx) {
  els.stepTrack.innerHTML = USABILITY_TASKS.map((_, i) => {
    let cls = 'step-pill';
    if (i < currentIdx) cls += ' done';
    else if (i === currentIdx) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');
}

function openTaskModal(idx) {
  const task = USABILITY_TASKS[idx];
  sessionState.currentTaskIndex = idx;
  sessionState.taskRunning = false;
  sessionState.currentTaskClicks = [];

  els.taskBadge.textContent = `Task ${task.id} · ${idx + 1} dari ${USABILITY_TASKS.length}`;
  els.taskTitle.textContent = task.title;
  els.scenarioLabel.textContent = `${task.scenarioId} — ${task.scenarioTitle}`;
  els.scenarioContext.textContent = task.context;
  els.taskInstruction.textContent = task.instruction;
  els.contextStrip.textContent = `Partisipan: ${sessionState.respondentCode} (${sessionState.mode}) · Petunjuk: ${task.targetHint}`;

  renderStepTrack(idx);

  els.doneCheckbox.checked = false;
  els.nextTaskBtn.disabled = true;
  els.nextTaskBtn.textContent = idx === USABILITY_TASKS.length - 1
    ? 'Selesai & Isi Kuesioner SUS'
    : `Lanjut ke Task ${USABILITY_TASKS[idx + 1].id}`;
  els.startWorkBtn.textContent = 'Mulai Kerjakan di Prototipe';
  els.taskStatsRow.classList.add('hidden');
  els.floatingChip.classList.add('hidden');
  els.liveTimerBadge.classList.add('hidden');
  els.taskBackdrop.classList.remove('hidden');
}

const SUS_SCALE_LABELS = [
  { value: 1, label: 'Sangat Tidak Setuju' },
  { value: 2, label: 'Tidak Setuju' },
  { value: 3, label: 'Netral' },
  { value: 4, label: 'Setuju' },
  { value: 5, label: 'Sangat Setuju' }
];

function renderSusLegend() {
  if (!els.susLegend) return;
  els.susLegend.innerHTML = SUS_SCALE_LABELS.map(item => `
    <div class="sus-legend-item">
      <span class="sus-legend-num">${item.value}</span>
      <span class="sus-legend-text">${item.label}</span>
    </div>
  `).join('');
}

function startOrResumeTaskWork() {
  if (!sessionState.taskRunning) {
    sessionState.taskRunning = true;
    sessionState.taskStartPerf = performance.now();
    sessionState.lastClickPerf = sessionState.taskStartPerf;
    els.taskElapsedText.textContent = '00:00.0';
    els.taskClicksText.textContent = '0';
    els.taskStatsRow.classList.remove('hidden');
    els.startWorkBtn.textContent = 'Lanjutkan di Prototipe';

    clearInterval(sessionState.timerInterval);
    sessionState.timerInterval = setInterval(() => {
      if (!sessionState.taskRunning) return;
      const elapsed = performance.now() - sessionState.taskStartPerf;
      const formatted = formatDuration(elapsed);
      els.taskElapsedText.textContent = formatted;
      els.chipTimer.textContent = formatted.slice(0, 5);
      els.liveTimerBadge.textContent = formatted;
    }, 100);
  }

  const task = USABILITY_TASKS[sessionState.currentTaskIndex];
  els.chipText.textContent = `Task ${task.id} (${sessionState.currentTaskIndex + 1}/${USABILITY_TASKS.length})`;
  els.taskBackdrop.classList.add('hidden');
  els.floatingChip.classList.remove('hidden');
  els.liveTimerBadge.classList.remove('hidden');
}

function updateNextButtonState() {
  els.nextTaskBtn.disabled = !(els.doneCheckbox.checked && sessionState.taskRunning);
}

function finishCurrentTask() {
  clearInterval(sessionState.timerInterval);
  const task = USABILITY_TASKS[sessionState.currentTaskIndex];
  const durationMs = Math.max(0, Math.round(performance.now() - sessionState.taskStartPerf));
  sessionState.taskRunning = false;

  const pathSeq = sessionState.currentTaskClicks.length
    ? sessionState.currentTaskClicks
        .map(c => `${c.elementLabel} (${(c.deltaSincePrevClickMs / 1000).toFixed(1)}s)`)
        .join(' → ')
    : 'Tidak ada klik tercatat di wrapper';

  sessionState.taskResults.push({
    taskId: task.id,
    scenarioId: task.scenarioId,
    title: task.title,
    durationMs,
    durationSec: Number((durationMs / 1000).toFixed(2)),
    clickCount: sessionState.currentTaskClicks.length,
    pathSequence: pathSeq
  });

  els.taskBackdrop.classList.add('hidden');
  els.floatingChip.classList.add('hidden');
  els.liveTimerBadge.classList.add('hidden');

  if (sessionState.currentTaskIndex < USABILITY_TASKS.length - 1) {
    openTaskModal(sessionState.currentTaskIndex + 1);
  } else {
    openSusModal();
  }
}

function openSusModal() {
  renderSusLegend();
  els.susQuestionsList.innerHTML = SUS_QUESTIONS.map((q, idx) => {
    const polarity = (idx % 2 === 0) ? 'Positif (1–5)' : 'Negatif (dibalik)';
    return `
      <div class="sus-item">
        <div class="sus-q">${idx + 1}. ${escapeHtml(q)} <span class="sus-tag">${polarity}</span></div>
        <div class="sus-scale">
          ${SUS_SCALE_LABELS.map(item => `
            <label class="sus-opt" title="${item.value} – ${item.label}">
              <input type="radio" name="sus_${idx}" value="${item.value}" required />
              <span>${item.value}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
  els.susBackdrop.classList.remove('hidden');
}

function calculateSusScore(answers) {
  let sum = 0;
  answers.forEach((val, i) => {
    sum += (i % 2 === 0) ? (val - 1) : (5 - val);
  });
  return Number((sum * 2.5).toFixed(1));
}

function renderSusBreakdown(answers, score) {
  if (!els.susBreakdownBox) return;
  const itemsHtml = answers.map((val, idx) => {
    const contrib = (idx % 2 === 0) ? (val - 1) : (5 - val);
    return `<span class="sus-chip">Q${idx + 1}: <strong>${val}</strong> <em>(+${contrib})</em></span>`;
  }).join('');

  els.susBreakdownBox.innerHTML = `
    <div class="sus-breakdown-head">
      <span>Rincian Jawaban SUS (Skor Akhir: <strong>${score} / 100</strong> — ${getSusCategory(score)})</span>
    </div>
    <div class="sus-chip-grid">${itemsHtml}</div>
    ${sessionState.qualitativeNote ? `<div class="sus-note-preview"><strong>Catatan:</strong> ${escapeHtml(sessionState.qualitativeNote)}</div>` : ''}
  `;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPayload() {
  const totalDurationMs = sessionState.taskResults.reduce((acc, r) => acc + r.durationMs, 0);
  return {
    submittedAtIso: new Date().toISOString(),
    respondentCode: sessionState.respondentCode,
    mode: sessionState.mode,
    moderator: sessionState.moderator,
    totalDurationSec: Number((totalDurationMs / 1000).toFixed(2)),
    totalClicks: sessionState.clickEvents.length,
    susScore: sessionState.susScore,
    susCategory: sessionState.susCategory,
    susAnswers: sessionState.susAnswers,
    qualitativeNote: sessionState.qualitativeNote,
    taskResults: sessionState.taskResults,
    clickEvents: sessionState.clickEvents
  };
}

async function sendToGoogleSheets(payload) {
  const url = (localStorage.getItem(STORAGE_URL_KEY) || '').trim();
  if (!url) {
    els.sheetsStatusBox.className = 'sheets-status warn';
    els.sheetsStatusBox.textContent = 'URL Google Apps Script belum diatur. Klik tombol "Google Sheets" di pojok kanan atas untuk menempel URL Web App, atau gunakan Download CSV.';
    return;
  }

  els.sheetsStatusBox.className = 'sheets-status warn';
  els.sheetsStatusBox.textContent = 'Mengirim data ke Google Sheets...';

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    els.sheetsStatusBox.className = 'sheets-status ok';
    els.sheetsStatusBox.textContent = `✓ Data sesi (${payload.respondentCode}), 10 task, log klik, dan skor SUS (${payload.susScore}) telah dikirim ke Google Sheets.`;
  } catch (err) {
    els.sheetsStatusBox.className = 'sheets-status err';
    els.sheetsStatusBox.textContent = `Gagal mengirim ke Google Sheets (${err.message}). Gunakan Download CSV sebagai cadangan.`;
  }
}

function openSummaryModal() {
  const payload = buildPayload();
  els.sumTotalTime.textContent = `${payload.totalDurationSec}s`;
  els.sumTotalClicks.textContent = String(payload.totalClicks);
  els.sumSusScore.textContent = String(payload.susScore);
  if (els.sumSusCategory) {
    els.sumSusCategory.textContent = payload.susCategory;
  }

  renderSusBreakdown(payload.susAnswers, payload.susScore);

  els.summaryTableBody.innerHTML = payload.taskResults.map(r => `
    <tr>
      <td><strong>${escapeHtml(r.taskId)}</strong></td>
      <td>${r.durationSec}s</td>
      <td>${r.clickCount}</td>
      <td style="font-size:10.5px;color:var(--unand-muted);">${escapeHtml(r.pathSequence)}</td>
    </tr>
  `).join('');

  els.summaryBackdrop.classList.remove('hidden');
  sendToGoogleSheets(payload);
}

function csvCell(value) {
  const str = value === null || value === undefined ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

function downloadCsv() {
  const payload = buildPayload();
  const headers = [
    'RECORD_TYPE',
    'SUBMITTED_AT_ISO',
    'RESPONDENT_CODE',
    'MODE',
    'MODERATOR',
    'TASK_ID',
    'SCENARIO_ID',
    'TASK_OR_ELEMENT_LABEL',
    'FROM_SCREEN',
    'TO_SCREEN',
    'CLICK_ORDER',
    'DURATION_OR_ELAPSED_MS',
    'DURATION_SEC',
    'DELTA_PREV_CLICK_MS',
    'SUS_SCORE',
    'SUS_CATEGORY',
    'SUS_ANSWERS',
    'PATH_OR_NOTE'
  ];

  const rows = [headers.map(csvCell).join(',')];

  // 1. Ringkasan Sesi & Skor SUS
  rows.push([
    'SESSION_SUMMARY',
    payload.submittedAtIso,
    payload.respondentCode,
    payload.mode,
    payload.moderator,
    'ALL',
    'ALL',
    'Ringkasan Sesi Responden',
    '',
    '',
    payload.totalClicks,
    Math.round(payload.totalDurationSec * 1000),
    payload.totalDurationSec,
    '',
    payload.susScore,
    payload.susCategory,
    payload.susAnswers.join(' | '),
    payload.qualitativeNote
  ].map(csvCell).join(','));

  // 2. Ringkasan per Task (10 task)
  payload.taskResults.forEach(t => {
    rows.push([
      'TASK_SUMMARY',
      payload.submittedAtIso,
      payload.respondentCode,
      payload.mode,
      payload.moderator,
      t.taskId,
      t.scenarioId,
      t.title,
      '',
      '',
      t.clickCount,
      t.durationMs,
      t.durationSec,
      '',
      payload.susScore,
      payload.susCategory,
      payload.susAnswers.join(' | '),
      t.pathSequence
    ].map(csvCell).join(','));
  });

  // 3. Detail Klik Event
  payload.clickEvents.forEach(c => {
    rows.push([
      'CLICK_EVENT',
      c.timestampIso,
      c.respondentCode,
      c.mode,
      c.moderator,
      c.taskId,
      '',
      c.elementLabel,
      c.fromScreen,
      c.toScreen,
      c.clickOrder,
      c.elapsedSinceTaskStartMs,
      Number((c.elapsedSinceTaskStartMs / 1000).toFixed(2)),
      c.deltaSincePrevClickMs,
      payload.susScore,
      payload.susCategory,
      '',
      ''
    ].map(csvCell).join(','));
  });

  const bom = '\uFEFF';
  const blob = new Blob([bom + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  a.href = url;
  a.download = `myunand_ut_${payload.respondentCode}_${payload.mode}_${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Pelacakan klik tombol kontrol di luar iframe & pesan dari postMessage
document.addEventListener('click', e => {
  if (!sessionState.taskRunning) return;
  const target = e.target.closest('button, a, label.confirm-check, [data-track-click]');
  if (!target) return;
  if (target.closest('.modal-backdrop') && !target.closest('#floatingChip')) return;

  const label = (
    target.getAttribute('data-track-click') ||
    target.getAttribute('title') ||
    target.textContent ||
    'Tombol'
  ).trim().replace(/\s+/g, ' ');

  recordClickEvent(label, 'wrapper', 'prototype');
}, true);

window.addEventListener('message', event => {
  if (!sessionState.taskRunning || !event || !event.data) return;
  if (typeof event.data === 'object' && event.data.type === 'MYUNAND_CLICK') {
    recordClickEvent(
      event.data.elementLabel || 'Elemen Prototipe',
      event.data.fromScreen || 'prototype',
      event.data.toScreen || 'prototype'
    );
  }
});

// Event Listeners
els.setupForm.addEventListener('submit', e => {
  e.preventDefault();
  sessionState.respondentCode = els.respondentCode.value;
  sessionState.mode = els.sessionMode.value;
  sessionState.moderator = els.moderatorName.value.trim();
  sessionState.startedAtIso = new Date().toISOString();
  sessionState.taskResults = [];
  sessionState.clickEvents = [];
  sessionState.currentTaskClicks = [];
  sessionState.susAnswers = [];
  sessionState.susScore = 0;
  sessionState.susCategory = '-';
  sessionState.qualitativeNote = '';
  els.setupBackdrop.classList.add('hidden');
  openTaskModal(0);
});

els.startWorkBtn.addEventListener('click', startOrResumeTaskWork);

els.minimizeTaskBtn.addEventListener('click', () => {
  if (sessionState.taskRunning) {
    startOrResumeTaskWork();
  } else {
    els.taskBackdrop.classList.add('hidden');
    els.floatingChip.classList.remove('hidden');
    els.chipText.textContent = `Task ${USABILITY_TASKS[sessionState.currentTaskIndex].id}`;
    els.chipTimer.textContent = 'Belum mulai';
  }
});

els.floatingChip.addEventListener('click', () => {
  els.floatingChip.classList.add('hidden');
  els.taskBackdrop.classList.remove('hidden');
  updateNextButtonState();
});

els.doneCheckbox.addEventListener('change', updateNextButtonState);
els.nextTaskBtn.addEventListener('click', finishCurrentTask);

els.susForm.addEventListener('submit', e => {
  e.preventDefault();
  const answers = SUS_QUESTIONS.map((_, idx) => {
    const checked = els.susForm.querySelector(`input[name="sus_${idx}"]:checked`);
    return Number(checked.value);
  });
  sessionState.susAnswers = answers;
  sessionState.susScore = calculateSusScore(answers);
  sessionState.susCategory = getSusCategory(sessionState.susScore);
  sessionState.qualitativeNote = els.qualitativeNote.value.trim();
  els.susBackdrop.classList.add('hidden');
  openSummaryModal();
});

els.retrySheetsBtn.addEventListener('click', () => sendToGoogleSheets(buildPayload()));
els.downloadCsvBtn.addEventListener('click', downloadCsv);

els.restartSessionBtn.addEventListener('click', () => {
  els.summaryBackdrop.classList.add('hidden');
  els.susForm.reset();
  els.setupBackdrop.classList.remove('hidden');
  if (els.figmaFrame) {
    els.figmaFrame.src = els.figmaFrame.src;
  }
});

els.configSheetBtn.addEventListener('click', () => {
  els.sheetsUrlInput.value = localStorage.getItem(STORAGE_URL_KEY) || '';
  els.configBackdrop.classList.remove('hidden');
});

els.closeConfigBtn.addEventListener('click', () => els.configBackdrop.classList.add('hidden'));

els.configForm.addEventListener('submit', e => {
  e.preventDefault();
  localStorage.setItem(STORAGE_URL_KEY, els.sheetsUrlInput.value.trim());
  els.configBackdrop.classList.add('hidden');
  window.showWrapperToast('✓ URL Google Apps Script disimpan');
});