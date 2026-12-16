const STORAGE_URL_KEY = 'myunand_ut_sheets_url';

const els = {
  phoneScreen: document.getElementById('phoneScreen'),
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
  susForm: document.getElementById('susForm'),
  susQuestionsList: document.getElementById('susQuestionsList'),
  qualitativeNote: document.getElementById('qualitativeNote'),

  summaryBackdrop: document.getElementById('summaryBackdrop'),
  sheetsStatusBox: document.getElementById('sheetsStatusBox'),
  sumTotalTime: document.getElementById('sumTotalTime'),
  sumTotalClicks: document.getElementById('sumTotalClicks'),
  sumSusScore: document.getElementById('sumSusScore'),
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

function handlePrototypeAction({ label, fromScreen, toScreen }) {
  if (!sessionState.taskRunning) return;
  const nowPerf = performance.now();
  const elapsedMs = Math.round(nowPerf - sessionState.taskStartPerf);
  const deltaMs = Math.round(nowPerf - sessionState.lastClickPerf);
  sessionState.lastClickPerf = nowPerf;

  const task = USABILITY_TASKS[sessionState.currentTaskIndex];
  const evt = {
    respondentCode: sessionState.respondentCode,
    taskId: task.id,
    clickOrder: sessionState.currentTaskClicks.length + 1,
    elementLabel: label,
    fromScreen,
    toScreen,
    elapsedSinceTaskStartMs: elapsedMs,
    deltaSincePrevClickMs: deltaMs,
    timestampIso: new Date().toISOString()
  };

  sessionState.currentTaskClicks.push(evt);
  sessionState.clickEvents.push(evt);
  els.taskClicksText.textContent = String(sessionState.currentTaskClicks.length);
}

const proto = new MyUnandPrototype(els.phoneScreen, handlePrototypeAction);
proto.render();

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

  if (task.startScreen && proto.currentScreen !== task.startScreen) {
    proto.currentScreen = task.startScreen;
    proto.state.activeSheet = null;
    proto.render();
  }

  els.taskBadge.textContent = `Task ${task.id} · ${idx + 1} dari ${USABILITY_TASKS.length}`;
  els.taskTitle.textContent = task.title;
  els.scenarioLabel.textContent = `${task.scenarioId} — ${task.scenarioTitle}`;
  els.scenarioContext.textContent = task.context;
  els.taskInstruction.textContent = task.instruction;
  els.contextStrip.textContent = `Partisipan: ${sessionState.respondentCode} (${sessionState.mode}) · Petunjuk: ${task.targetHint}`;

  renderStepTrack(idx);

  els.doneCheckbox.checked = false;
  els.nextTaskBtn.disabled = true;
  els.nextTaskBtn.textContent = idx === USABILITY_TASKS.length - 1 ? 'Selesai & Isi Kuesioner SUS' : `Lanjut ke Task ${USABILITY_TASKS[idx + 1].id}`;
  els.startWorkBtn.textContent = 'Mulai Kerjakan di Prototipe';
  els.taskStatsRow.classList.add('hidden');
  els.floatingChip.classList.add('hidden');
  els.liveTimerBadge.classList.add('hidden');
  els.taskBackdrop.classList.remove('hidden');
}

function startOrResumeTaskWork() {
  if (!sessionState.taskRunning) {
    sessionState.taskRunning = true;
    sessionState.taskStartPerf = performance.now();
    sessionState.lastClickPerf = sessionState.taskStartPerf;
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
  const durationMs = Math.round(performance.now() - sessionState.taskStartPerf);
  sessionState.taskRunning = false;

  const pathSeq = sessionState.currentTaskClicks.length
    ? sessionState.currentTaskClicks.map(c => `${c.elementLabel} (${(c.deltaSincePrevClickMs / 1000).toFixed(1)}s)`).join(' → ')
    : 'Tidak ada klik tercatat';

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
  els.susQuestionsList.innerHTML = SUS_QUESTIONS.map((q, idx) => `
    <div class="sus-item">
      <div class="sus-q">${idx + 1}. ${q}</div>
      <div class="sus-scale">
        ${[1, 2, 3, 4, 5].map(val => `
          <label class="sus-opt">
            <input type="radio" name="sus_${idx}" value="${val}" required />
            <span>${val}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
  els.susBackdrop.classList.remove('hidden');
}

function calculateSusScore(answers) {
  let sum = 0;
  answers.forEach((val, i) => {
    sum += (i % 2 === 0) ? (val - 1) : (5 - val);
  });
  return Number((sum * 2.5).toFixed(1));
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
    els.sheetsStatusBox.textContent = '✓ Data sesi, durasi 10 task, log setiap klik tombol, dan skor SUS telah dikirim ke Google Sheets.';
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

  els.summaryTableBody.innerHTML = payload.taskResults.map(r => `
    <tr>
      <td><strong>Task ${r.taskId}</strong></td>
      <td>${r.durationSec}s</td>
      <td>${r.clickCount}</td>
      <td style="font-size:10.5px;color:var(--unand-muted);">${r.pathSequence}</td>
    </tr>
  `).join('');

  els.summaryBackdrop.classList.remove('hidden');
  sendToGoogleSheets(payload);
}

function downloadCsv() {
  const payload = buildPayload();
  const lines = [
    ['SECTION', 'RESPONDENT', 'MODE', 'MODERATOR', 'TASK_ID', 'CLICK_ORDER', 'ELEMENT_OR_TITLE', 'FROM_SCREEN', 'TO_SCREEN', 'DURATION_OR_ELAPSED_MS', 'DELTA_PREV_CLICK_MS', 'SUS_SCORE'].join(',')
  ];

  payload.taskResults.forEach(t => {
    lines.push([
      'TASK_SUMMARY',
      payload.respondentCode,
      payload.mode,
      `"${payload.moderator.replace(/"/g, '""')}"`,
      t.taskId,
      t.clickCount,
      `"${t.title.replace(/"/g, '""')}"`,
      '',
      '',
      t.durationMs,
      '',
      payload.susScore
    ].join(','));
  });

  payload.clickEvents.forEach(c => {
    lines.push([
      'CLICK_EVENT',
      c.respondentCode,
      payload.mode,
      `"${payload.moderator.replace(/"/g, '""')}"`,
      c.taskId,
      c.clickOrder,
      `"${c.elementLabel.replace(/"/g, '""')}"`,
      c.fromScreen,
      c.toScreen,
      c.elapsedSinceTaskStartMs,
      c.deltaSincePrevClickMs,
      ''
    ].join(','));
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `myunand_ut_${payload.respondentCode}_${Date.now()}.csv`;
  a.click();
}

// Event Listeners
els.setupForm.addEventListener('submit', e => {
  e.preventDefault();
  sessionState.respondentCode = els.respondentCode.value;
  sessionState.mode = els.sessionMode.value;
  sessionState.moderator = els.moderatorName.value.trim();
  sessionState.startedAtIso = new Date().toISOString();
  sessionState.taskResults = [];
  sessionState.clickEvents = [];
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
  sessionState.qualitativeNote = els.qualitativeNote.value.trim();
  els.susBackdrop.classList.add('hidden');
  openSummaryModal();
});

els.retrySheetsBtn.addEventListener('click', () => sendToGoogleSheets(buildPayload()));
els.downloadCsvBtn.addEventListener('click', downloadCsv);

els.restartSessionBtn.addEventListener('click', () => {
  els.summaryBackdrop.classList.add('hidden');
  els.setupBackdrop.classList.remove('hidden');
  proto.navigate('beranda', 'Reset Sesi', false);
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
