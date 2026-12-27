// ==================== ЭЛЕМЕНТЫ ====================
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const lengthEl = document.getElementById('length');
const applesEl = document.getElementById('apples');
const comboEl = document.getElementById('combo-el');
const comboMultEl = document.getElementById('combo-mult');
const aiScoreWrap = document.getElementById('ai-score-wrap');
const aiScoreEl = document.getElementById('ai-score');
const earnedCoinsEl = document.getElementById('earned-coins');
const gameOverEl = document.getElementById('game-over');
const gameOverTitle = document.getElementById('game-over-title');
const finalScoreEl = document.getElementById('final-score');
const newRecordEl = document.getElementById('new-record');
const restartBtn = document.getElementById('restart');
const exitToMenuBtn = document.getElementById('exit-to-menu');
const pauseBtn = document.getElementById('pause-btn');
const wallsBtn = document.getElementById('walls-btn');
const pauseScreen = document.getElementById('pause-screen');
const resumeBtn = document.getElementById('resume-btn');
const startBtn = document.getElementById('start-btn');
const menuBtn = document.getElementById('menu-btn');
const themeBtn = document.getElementById('theme-btn');
const settingsBtn = document.getElementById('settings-btn');
const mainMenu = document.getElementById('main-menu');
const deviceScreen = document.getElementById('device-screen');
const deviceContinueBtn = document.getElementById('device-continue');
const settingsModal = document.getElementById('settings-modal');
const closeSettings = document.getElementById('close-settings');
const confirmExit = document.getElementById('confirm-exit');
const confirmExitYes = document.getElementById('confirm-exit-yes');
const confirmExitNo = document.getElementById('confirm-exit-no');
const musicVolInput = document.getElementById('music-volume');
const sfxVolInput = document.getElementById('sfx-volume');
const musicToggle = document.getElementById('music-toggle');
const sfxToggle = document.getElementById('sfx-toggle');
const stepToggle = document.getElementById('step-toggle');
const voiceToggle = document.getElementById('voice-toggle');
const mobileToggle = document.getElementById('mobile-toggle');
const customMusicInput = document.getElementById('custom-music');
const musicNameEl = document.getElementById('music-name');
const achToast = document.getElementById('achievement-toast');
const achUl = document.getElementById('achievements-ul');
const fieldChoiceGroup = document.getElementById('field-choice-group');
const gameContainer = document.querySelector('.game-container');
const shopBtn = document.getElementById('shop-btn');
const shopModal = document.getElementById('shop-modal');
const closeShop = document.getElementById('close-shop');
const shopGrid = document.getElementById('shop-grid');
const shopFilter = document.getElementById('shop-filter');
const coinsEl = document.getElementById('coins');
const shopCoinsEl = document.getElementById('shop-coins');
const comboTimerFill = document.getElementById('combo-timer-fill');
const pauseSettingsBtn = document.getElementById('pause-settings-btn');
const pauseShopBtn = document.getElementById('pause-shop-btn');
const continueCoinsBtn = document.getElementById('continue-coins-btn');
const continueCostEl = document.getElementById('continue-cost');
const questsBtn = document.getElementById('quests-btn');
const questsBadge = document.getElementById('quests-badge');
const questsModal = document.getElementById('quests-modal');
const closeQuests = document.getElementById('close-quests');
const questsList = document.getElementById('quests-list');
const questsCoins = document.getElementById('quests-coins');
const continueBtn = document.getElementById('continue-btn');
const continueInfoEl = document.getElementById('continue-info');
const installBtn = document.getElementById('install-btn');
const vibrationToggle = document.getElementById('vibration-toggle');
const resetProgressBtn = document.getElementById('reset-progress-btn');
const confirmReset = document.getElementById('confirm-reset');
const confirmResetYes = document.getElementById('confirm-reset-yes');
const confirmResetNo = document.getElementById('confirm-reset-no');
const themeSeg = document.getElementById('theme-seg');

// ==================== ИКОНКИ ====================
const SVG_NS = 'http://www.w3.org/2000/svg';
function makeIcon(name, cls = '') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'ico' + (cls ? ' ' + cls : ''));
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', '#i-' + name);
  svg.appendChild(use);
  return svg;
}
function setIcon(el, name, cls = '') {
  if (!el) return;
  el.replaceChildren(makeIcon(name, cls));
}

// ==================== КАСТОМНЫЕ СЕЛЕКТЫ ====================
function setupGlassSelect(selectEl) {
  const trigger = selectEl.querySelector('.glass-select-trigger');
  const valueEl = selectEl.querySelector('.glass-select-value');
  const options = selectEl.querySelectorAll('.glass-select-option');
  return {
    el: selectEl, trigger, valueEl, options,
    close: () => selectEl.classList.remove('open'),
    setValue(v, label) {
      selectEl.dataset.value = v;
      valueEl.textContent = label;
      options.forEach(o => o.classList.toggle('selected', o.dataset.value === v));
    }
  };
}

const skinSel = setupGlassSelect(document.getElementById('skin-select'));

const VOICE_NAMES = { female: 'Женский', male: 'Мужской' };

function setVoiceSeg(v) {
  const seg = document.getElementById('voice-seg');
  if (!seg) return;
  seg.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.value === v));
}
(function initVoiceSeg() {
  const seg = document.getElementById('voice-seg');
  if (!seg) return;
  seg.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    settings.voiceGender = btn.dataset.value;
    localStorage.setItem('snake-voice-gender', btn.dataset.value);
    setVoiceSeg(btn.dataset.value);
    initVoice();
  });
})();

function bindGlassSelect(sel, onChange) {
  sel.trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    sel.el.classList.toggle('open');
  });
  sel.options.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      sel.setValue(opt.dataset.value, opt.textContent);
      sel.close();
      onChange(opt.dataset.value);
    });
  });
}

document.addEventListener('click', () => {
  skinSel.close();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    skinSel.close();
    if (!confirmExit.classList.contains('hidden')) hideConfirmExit();
  }
});

// ==================== КОНСТАНТЫ ====================
const CELL = 20;
const CANVAS_W = 400;
const CANVAS_H = 400;
const RACE_TARGET = 20;
const COMBO_WINDOW = 6000;
const CONTINUE_COST = 20;
const DAILY_BONUS = 10;
const SAVE_KEY = 'snake-save';

function getFoodCount() {
  return fieldSize === 'large' ? 10 : 1;
}

// ==================== УСТРОЙСТВО ====================
let deviceMode = localStorage.getItem('snake-device') || null;

function applyDeviceMode() {
  document.body.classList.remove('mode-desktop', 'mode-mobile');
  if (deviceMode === 'mobile') {
    document.body.classList.add('mode-mobile');
    mobileToggle.checked = true;
  } else {
    document.body.classList.add('mode-desktop');
    mobileToggle.checked = false;
  }
}

let selectedDevice = null;
document.querySelectorAll('.device-choice').forEach(ch => {
  ch.addEventListener('click', () => {
    document.querySelectorAll('.device-choice').forEach(c => c.classList.remove('active'));
    ch.classList.add('active');
    selectedDevice = ch.dataset.device;
    deviceContinueBtn.disabled = false;
  });
});

deviceContinueBtn.addEventListener('click', () => {
  if (!selectedDevice) return;
  deviceMode = selectedDevice;
  localStorage.setItem('snake-device', deviceMode);
  applyDeviceMode();
  deviceScreen.classList.add('hidden');
  showMainMenu();
  if (audioCtx.state === 'suspended') audioCtx.resume();
});

mobileToggle.addEventListener('change', () => {
  deviceMode = mobileToggle.checked ? 'mobile' : 'desktop';
  localStorage.setItem('snake-device', deviceMode);
  applyDeviceMode();
});

// ==================== СОСТОЯНИЕ ====================
let worldCols = 20;
let worldRows = 20;
let fieldSize = sessionStorage.getItem('snake-field') || 'small';
let gameMode = sessionStorage.getItem('snake-mode') || 'normal';

let snake;
let aiSnake;
let direction;
let nextDirection;
let aiDirection;
let aiNextDirection;
let aiScore;
let aiAlive;
let aiThinkTimer = 0;

let foods = [];
let score;
let gameOver;
let paused;
let wrapWalls;
let started;
let combo;
let comboMultiplier;
let comboTimeLeft = 0;
let applesEaten;
let continueUsed = false;
let gameSpeed = 120;
let loopId;
let lastTickTime = 0;
let tickProgress = 0;
let prevSnake = null;
let prevAiSnake = null;
let particles = [];
let animationId = null;
let lastFrameTime = 0;
let bestScore = Number(localStorage.getItem('snake-best') || 0);

let cameraX = 0;
let cameraY = 0;
let stars = [];

let settings = {
  skin: localStorage.getItem('snake-skin') || 'green',
  theme: localStorage.getItem('snake-theme') || 'auto',
  musicVolume: Number(localStorage.getItem('snake-music-vol') || 30),
  sfxVolume: Number(localStorage.getItem('snake-sfx-vol') || 60),
  musicOn: localStorage.getItem('snake-music-on') !== 'false',
  sfxOn: localStorage.getItem('snake-sfx-on') !== 'false',
  stepOn: localStorage.getItem('snake-step-on') === 'true',
  voiceOn: localStorage.getItem('snake-voice-on') === 'true',
  voiceGender: localStorage.getItem('snake-voice-gender') || 'female',
  vibrationOn: localStorage.getItem('snake-vibration-on') !== 'false'
};

let coins = Number(localStorage.getItem('snake-coins') || 0);
let ownedSkins = JSON.parse(localStorage.getItem('snake-owned') || '["green"]');
let activeSkin = settings.skin;
let shopFilterCat = 'all';
let earnedThisRun = 0;
let statsSaveAcc = 0;
let gameSaveAcc = 0;
let deferredInstallPrompt = null;

// ==================== СТАТИСТИКА ====================
const DEFAULT_STATS = { games: 0, apples: 0, timeMs: 0, bestCombo: 1 };
function loadStats() {
  try {
    const s = JSON.parse(localStorage.getItem('snake-stats') || 'null');
    return Object.assign({}, DEFAULT_STATS, s || {});
  } catch (e) { return { ...DEFAULT_STATS }; }
}
let stats = loadStats();
function saveStats() { localStorage.setItem('snake-stats', JSON.stringify(stats)); }
function formatClock(ms) {
  const total = Math.max(0, Math.floor((ms || 0) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const p = n => String(n).padStart(2, '0');
  return h > 0 ? h + ':' + p(m) + ':' + p(s) : m + ':' + p(s);
}
function renderStats() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('stat-games', stats.games);
  set('stat-apples', stats.apples);
  set('stat-time', formatClock(stats.timeMs));
  set('stat-combo', '×' + Math.max(1, stats.bestCombo || 1));
  set('stat-skins', ownedSkins.length + ' / ' + COSTUMES.length);
  set('stat-achievements', unlockedAchievements.length + ' / ' + ACHIEVEMENTS.length);
}

// ==================== ЕЖЕДНЕВНЫЕ ЗАДАНИЯ ====================
const QUESTS = [
  { id: 'apples', icon: 'apple', title: 'Съешь 10 яблок', desc: 'Спелые яблоки за сегодня', target: 10, reward: 15 },
  { id: 'score', icon: 'trophy', title: 'Набери 25 очков', desc: 'Лучший результат за сегодня', target: 25, reward: 25 },
  { id: 'games', icon: 'play', title: 'Сыграй 3 игры', desc: 'Запусти игру три раза за сегодня', target: 3, reward: 20 }
];
function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function freshQuestState() {
  return { date: todayStr(), progress: { apples: 0, score: 0, games: 0 }, claimed: {} };
}
function loadQuestState() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem('snake-quests') || 'null'); } catch (e) { s = null; }
  if (!s || s.date !== todayStr() || !s.progress) return freshQuestState();
  s.claimed = s.claimed || {};
  s.progress.apples = Math.min(10, Number(s.progress.apples) || 0);
  s.progress.score = Math.min(25, Number(s.progress.score) || 0);
  s.progress.games = Math.min(3, Number(s.progress.games) || 0);
  return s;
}
let questState = loadQuestState();
function saveQuestState() { localStorage.setItem('snake-quests', JSON.stringify(questState)); }
function syncQuestDate() {
  if (!questState || questState.date !== todayStr()) {
    questState = freshQuestState();
    saveQuestState();
    return true;
  }
  return false;
}
function addQuestProgress(id, delta) {
  syncQuestDate();
  const q = QUESTS.find(x => x.id === id);
  if (!q) return;
  const cur = Number(questState.progress[id]) || 0;
  questState.progress[id] = Math.min(q.target, cur + delta);
  saveQuestState();
  updateQuestsBadge();
  if (questsModal && !questsModal.classList.contains('hidden')) renderQuests();
}
function setQuestMax(id, value) {
  syncQuestDate();
  const q = QUESTS.find(x => x.id === id);
  if (!q) return;
  const cur = Number(questState.progress[id]) || 0;
  if (value <= cur) return;
  questState.progress[id] = Math.min(q.target, value);
  saveQuestState();
  updateQuestsBadge();
  if (questsModal && !questsModal.classList.contains('hidden')) renderQuests();
}
function unclaimedQuestCount() {
  return QUESTS.filter(q => (Number(questState.progress[q.id]) || 0) >= q.target && !questState.claimed[q.id]).length;
}
function updateQuestsBadge() {
  syncQuestDate();
  const n = unclaimedQuestCount();
  if (questsBadge) {
    questsBadge.textContent = n;
    questsBadge.classList.toggle('hidden', n === 0);
  }
}
function renderQuests() {
  if (!questsList) return;
  syncQuestDate();
  if (questsCoins) questsCoins.textContent = coins;
  questsList.innerHTML = '';
  QUESTS.forEach((q, i) => {
    const progress = Math.min(q.target, Number(questState.progress[q.id]) || 0);
    const done = progress >= q.target;
    const claimed = !!questState.claimed[q.id];
    const li = document.createElement('li');
    li.className = 'quest-card' + (done ? ' done' : '') + (claimed ? ' claimed' : '');
    li.style.setProperty('--i', i);
    const iconWrap = document.createElement('span');
    iconWrap.className = 'quest-icon';
    iconWrap.appendChild(makeIcon(q.icon));
    const body = document.createElement('div');
    body.className = 'quest-body';
    const head = document.createElement('div');
    head.className = 'quest-head';
    const name = document.createElement('div');
    name.className = 'quest-name';
    name.textContent = q.title;
    const reward = document.createElement('span');
    reward.className = 'quest-reward';
    reward.appendChild(makeIcon('coin'));
    reward.appendChild(document.createTextNode('+' + q.reward));
    head.appendChild(name);
    head.appendChild(reward);
    const desc = document.createElement('div');
    desc.className = 'quest-desc';
    desc.textContent = q.desc;
    const row = document.createElement('div');
    row.className = 'quest-progress-row';
    const bar = document.createElement('div');
    bar.className = 'quest-bar';
    const fill = document.createElement('i');
    fill.style.width = Math.min(100, Math.round(progress / q.target * 100)) + '%';
    bar.appendChild(fill);
    const count = document.createElement('span');
    count.className = 'quest-count';
    count.textContent = progress + ' / ' + q.target;
    row.appendChild(bar);
    row.appendChild(count);
    body.appendChild(head);
    body.appendChild(desc);
    body.appendChild(row);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quest-claim';
    if (claimed) {
      btn.textContent = 'Получено';
      btn.disabled = true;
      btn.classList.add('claimed');
    } else if (done) {
      btn.textContent = 'Забрать';
      btn.classList.add('ready');
      btn.addEventListener('click', () => claimQuest(q.id));
    } else {
      btn.textContent = 'В процессе';
      btn.disabled = true;
    }
    li.appendChild(iconWrap);
    li.appendChild(body);
    li.appendChild(btn);
    questsList.appendChild(li);
  });
}
function claimQuest(id) {
  syncQuestDate();
  const q = QUESTS.find(x => x.id === id);
  if (!q) return;
  if ((Number(questState.progress[id]) || 0) < q.target || questState.claimed[id]) return;
  questState.claimed[id] = true;
  saveQuestState();
  addCoins(q.reward);
  playSfx(880, 0.15, 'sine');
  showToast('Награда: +' + q.reward, 'coin');
  renderQuests();
  updateQuestsBadge();
}
function openQuests() {
  syncQuestDate();
  updateCoinUI();
  renderQuests();
  if (questsModal) questsModal.classList.remove('hidden');
}
function closeQuestsModal() {
  if (questsModal) questsModal.classList.add('hidden');
}

// ==================== СОХРАНЕНИЕ ИГРЫ ====================
function clearSavedGame() {
  localStorage.removeItem(SAVE_KEY);
  updateContinueBtn();
}
function saveGameState() {
  if (!started || gameOver || !snake || snake.length === 0) return;
  try {
    const data = {
      v: 1, ts: Date.now(),
      gameMode, fieldSize, gameSpeed, worldCols, worldRows,
      snake: snake.map(s => ({ x: s.x, y: s.y })),
      prevSnake: prevSnake ? prevSnake.map(s => ({ x: s.x, y: s.y })) : null,
      direction: { ...direction }, nextDirection: { ...nextDirection },
      foods: foods.map(f => ({ x: f.x, y: f.y, type: f.type, spawnTime: f.spawnTime, expireTime: f.expireTime })),
      score, applesEaten, combo, comboMultiplier, comboTimeLeft, wrapWalls, continueUsed,
      aiSnake: aiSnake ? aiSnake.map(s => ({ x: s.x, y: s.y })) : null,
      prevAiSnake: prevAiSnake ? prevAiSnake.map(s => ({ x: s.x, y: s.y })) : null,
      aiDirection: aiDirection ? { ...aiDirection } : null,
      aiNextDirection: aiNextDirection ? { ...aiNextDirection } : null,
      aiScore, aiAlive, aiThinkTimer,
      cameraX, cameraY, paused
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) {}
}
function loadSavedGame() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
  if (!s || s.v !== 1 || !Array.isArray(s.snake) || s.snake.length === 0 || !Array.isArray(s.foods)) return null;
  if (typeof s.score !== 'number' || (s.gameMode !== 'normal' && s.gameMode !== 'race')) return null;
  return s;
}
function updateContinueBtn() {
  if (!continueBtn) return;
  const s = loadSavedGame();
  if (s && !started) {
    continueBtn.classList.remove('hidden');
    if (continueInfoEl) continueInfoEl.textContent = 'Счёт: ' + (s.score || 0);
  } else {
    continueBtn.classList.add('hidden');
  }
}
function resumeSavedGame() {
  const s = loadSavedGame();
  if (!s) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  gameMode = s.gameMode === 'race' ? 'race' : 'normal';
  fieldSize = s.fieldSize === 'large' ? 'large' : 'small';
  gameSpeed = [70, 120, 200].includes(s.gameSpeed) ? s.gameSpeed : 120;
  sessionStorage.setItem('snake-mode', gameMode);
  sessionStorage.setItem('snake-field', fieldSize);
  modeChoices.forEach(ch => ch.classList.toggle('active', ch.dataset.mode === gameMode));
  fieldChoices.forEach(ch => ch.classList.toggle('active', ch.dataset.size === fieldSize));
  document.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.speed) === gameSpeed));
  updateModeUI();
  setupCanvasDPR();
  worldCols = s.worldCols || (fieldSize === 'large' ? 63 : 20);
  worldRows = s.worldRows || (fieldSize === 'large' ? 63 : 20);
  snake = s.snake.map(p => ({ x: p.x, y: p.y }));
  prevSnake = (s.prevSnake && s.prevSnake.length === snake.length) ? s.prevSnake.map(p => ({ ...p })) : snake.map(p => ({ ...p }));
  direction = s.direction && typeof s.direction.x === 'number' ? { ...s.direction } : { x: 1, y: 0 };
  nextDirection = s.nextDirection && typeof s.nextDirection.x === 'number' ? { ...s.nextDirection } : { ...direction };
  foods = (s.foods || []).map(f => ({ ...f }));
  score = Number(s.score) || 0;
  applesEaten = Number(s.applesEaten) || 0;
  combo = Number(s.combo) || 0;
  comboMultiplier = Math.min(5, Math.max(1, Number(s.comboMultiplier) || 1));
  comboTimeLeft = Number(s.comboTimeLeft) || 0;
  wrapWalls = !!s.wrapWalls;
  continueUsed = !!s.continueUsed;
  if (gameMode === 'race' && Array.isArray(s.aiSnake) && s.aiSnake.length > 0) {
    aiSnake = s.aiSnake.map(p => ({ x: p.x, y: p.y }));
    prevAiSnake = (s.prevAiSnake && s.prevAiSnake.length === aiSnake.length) ? s.prevAiSnake.map(p => ({ ...p })) : aiSnake.map(p => ({ ...p }));
    aiDirection = s.aiDirection && typeof s.aiDirection.x === 'number' ? { ...s.aiDirection } : { x: 1, y: 0 };
    aiNextDirection = s.aiNextDirection && typeof s.aiNextDirection.x === 'number' ? { ...s.aiNextDirection } : { ...aiDirection };
    aiScore = Number(s.aiScore) || 0;
    aiAlive = !!s.aiAlive;
    aiThinkTimer = Number(s.aiThinkTimer) || 0;
    aiScoreWrap.classList.remove('hidden');
    aiScoreEl.textContent = aiScore;
  } else {
    aiSnake = null; prevAiSnake = null; aiAlive = false; aiScore = 0;
    aiScoreWrap.classList.add('hidden');
  }
  particles = [];
  stars = [];
  const starCount = fieldSize === 'large' ? 120 : 30;
  for (let i = 0; i < starCount; i++) {
    stars.push({ x: Math.random() * worldCols * CELL, y: Math.random() * worldRows * CELL, r: 0.5 + Math.random() * 1.5, speed: 0.02 + Math.random() * 0.05, alpha: 0.2 + Math.random() * 0.5 });
  }
  scoreEl.textContent = score;
  applesEl.textContent = applesEaten;
  lengthEl.textContent = snake.length;
  wallsBtn.classList.toggle('active', wrapWalls);
  gameOver = false;
  gameOverEl.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  if (continueCoinsBtn) continueCoinsBtn.classList.add('hidden');
  updateComboHud();
  if (typeof s.cameraX === 'number' && typeof s.cameraY === 'number') { cameraX = s.cameraX; cameraY = s.cameraY; } else { cameraX = 0; cameraY = 0; }
  updateCamera(true);
  fillFoods();
  paused = false;
  startGame(true);
  if (s.paused) {
    paused = true;
    setIcon(pauseBtn, 'play');
    pauseScreen.classList.remove('hidden');
  } else {
    setIcon(pauseBtn, 'pause');
  }
  lastTickTime = performance.now();
  tickProgress = 0;
  updateContinueBtn();
  showToast('Игра продолжена', 'play');
  saveGameState();
}

// ==================== ЕЖЕДНЕВНЫЙ БОНУС ====================
function checkDailyBonus() {
  if (localStorage.getItem('snake-daily-bonus') === todayStr()) return;
  localStorage.setItem('snake-daily-bonus', todayStr());
  addCoins(DAILY_BONUS);
  showToast('Ежедневный бонус: +' + DAILY_BONUS + ' монет', 'coin');
}

// ==================== ПРОДОЛЖЕНИЕ ЗА МОНЕТЫ ====================
function renderContinueButton() {
  if (!continueCoinsBtn) return;
  const show = gameMode !== 'race' && !continueUsed;
  continueCoinsBtn.classList.toggle('hidden', !show);
  if (!show) return;
  if (continueCostEl) continueCostEl.textContent = CONTINUE_COST;
  continueCoinsBtn.disabled = coins < CONTINUE_COST;
  continueCoinsBtn.title = coins < CONTINUE_COST ? 'Не хватает монет' : '';
}
function continueGame() {
  if (gameMode === 'race' || continueUsed || !gameOver) return;
  if (coins < CONTINUE_COST) {
    showToast('Не хватает монет', 'coin');
    return;
  }
  spendCoins(CONTINUE_COST);
  continueUsed = true;
  gameOver = false;
  gameOverEl.classList.add('hidden');
  const cx = Math.floor(worldCols / 2), cy = Math.floor(worldRows / 2);
  const len = snake ? snake.length : 3;
  if (len <= worldCols - 4) {
    const startX = Math.max(1, Math.min(worldCols - len - 1, cx - Math.floor(len / 2)));
    snake = [];
    for (let i = 0; i < len; i++) snake.push({ x: startX + len - 1 - i, y: cy });
  } else {
    snake = [{ x: cx, y: cy }, { x: cx - 1, y: cy }, { x: cx - 2, y: cy }];
  }
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  prevSnake = snake.map(s => ({ ...s }));
  foods = [];
  particles = [];
  resetCombo();
  lengthEl.textContent = snake.length;
  fillFoods();
  updateCamera(true);
  lastTickTime = performance.now();
  tickProgress = 0;
  if (loopId) clearInterval(loopId);
  loopId = setInterval(tick, gameSpeed);
  if (settings.musicOn) {
    if (customAudio) customAudio.play().catch(() => {});
    else startBgMusic();
  }
  if (survivorTimer) clearTimeout(survivorTimer);
  survivorTimer = setTimeout(() => {
    if (started && !gameOver) unlockAchievement('survivor', { type: 'survive' });
  }, 120000);
  showToast('Продолжаем игру!', 'play');
  saveGameState();
  saveStats();
  renderContinueButton();
}

const COSTUMES = [
  // id, name, category, price, body colors, head colors, features
  // == Классика ==
  { id: 'green', name: 'Классика', cat: 'classic', price: 0, body: ['#58d68d', '#2ecc71', '#27ae60'], outline: '#145a32', head: ['#7de2a3', '#2ecc71', '#229954'] },
  { id: 'blue', name: 'Морская', cat: 'classic', price: 50, body: ['#5dade2', '#3498db', '#2874a6'], outline: '#0e3d5c', head: ['#85c1e9', '#3498db', '#2e86c1'], glow: '#3498db' },
  { id: 'lavender', name: 'Лаванда', cat: 'classic', price: 80, body: ['#c79efc', '#a66fe0', '#8e44ad'], outline: '#512e6b', head: ['#dcc6fc', '#a66fe0', '#8e44ad'] },
  { id: 'coral', name: 'Коралл', cat: 'classic', price: 80, body: ['#ff9a8b', '#ff6f6b', '#e55b4a'], outline: '#8f2d22', head: ['#ffc2b8', '#ff6f6b', '#e55b4a'], glow: '#ff6f6b' },
  { id: 'midnight', name: 'Полночь', cat: 'classic', price: 100, body: ['#8e9bb5', '#5b6b8c', '#3a4a6b'], outline: '#1c2640', head: ['#b6c2dc', '#5b6b8c', '#3a4a6b'] },
  { id: 'mint', name: 'Мята', cat: 'classic', price: 60, body: ['#a8f0d3', '#63e6bb', '#2bb594'], outline: '#0f6b54', head: ['#d2f7e8', '#63e6bb', '#2bb594'] },

  // == Животные ==
  { id: 'tiger', name: 'Тигр', cat: 'animal', price: 200, body: ['#ffc04d', '#ff9500', '#e07b00'], outline: '#5b3a00', head: ['#ffd27a', '#ff9500', '#e07b00'], pattern: 'tiger' },
  { id: 'leopard', name: 'Леопард', cat: 'animal', price: 220, body: ['#e8c170', '#d4a24e', '#b8860b'], outline: '#4a3300', head: ['#f0d597', '#d4a24e', '#b8860b'], pattern: 'spots' },
  { id: 'zebra', name: 'Зебра', cat: 'animal', price: 200, body: ['#ffffff', '#e8e8e8', '#cfcfcf'], outline: '#222', head: ['#ffffff', '#f0f0f0', '#dcdcdc'], pattern: 'zebra' },
  { id: 'cow', name: 'Корова', cat: 'animal', price: 180, body: ['#f5f0e8', '#e8e0d2', '#d8cfc0'], outline: '#4a3b2a', head: ['#faf7f0', '#e8e0d2', '#d8cfc0'], pattern: 'cow' },
  { id: 'panda', name: 'Панда', cat: 'animal', price: 250, body: ['#ffffff', '#f2f2f2', '#e0e0e0'], outline: '#111', head: ['#ffffff', '#f5f5f5', '#e8e8e8'], pattern: 'panda' },
  { id: 'giraffe', name: 'Жираф', cat: 'animal', price: 210, body: ['#ffb75e', '#f0a040', '#e09030'], outline: '#7a4a10', head: ['#ffc67a', '#f0a040', '#e09030'], pattern: 'giraffe' },
  { id: 'snake', name: 'Кобра', cat: 'animal', price: 230, body: ['#9dbf6b', '#7aa84f', '#5d8a37'], outline: '#2e4a1a', head: ['#b8d48c', '#7aa84f', '#5d8a37'], pattern: 'scales' },
  { id: 'ladybug', name: 'Божья коровка', cat: 'animal', price: 190, body: ['#ff4d4d', '#e63b3b', '#c22929'], outline: '#5a0d0d', head: ['#ff6b6b', '#e63b3b', '#c22929'], pattern: 'ladybug' },
  { id: 'bee', name: 'Пчёлка', cat: 'animal', price: 200, body: ['#ffd93b', '#ffc013', '#f5a800'], outline: '#4a3a00', head: ['#ffe86b', '#ffc013', '#f5a800'], pattern: 'bee', eyes: 'bee' },
  { id: 'octopus', name: 'Осьминожек', cat: 'animal', price: 240, body: ['#ff8c94', '#ff6b77', '#e74c6f'], outline: '#741f36', head: ['#ffb0b5', '#ff6b77', '#e74c6f'], pattern: 'octo' },

  // == Еда ==
  { id: 'watermelon', name: 'Арбуз', cat: 'food', price: 150, body: ['#7ac74f', '#5cb63e', '#3f9d2f'], outline: '#1f5a16', head: ['#ff6b6b', '#e5484d', '#c23238'], pattern: 'watermelon' },
  { id: 'pizza', name: 'Пицца', cat: 'food', price: 160, body: ['#ffd166', '#ffca3a', '#f5b700'], outline: '#8a5a00', head: ['#ffe08a', '#ffca3a', '#f5b700'], pattern: 'pizza' },
  { id: 'candy', name: 'Конфета', cat: 'food', price: 130, body: ['#ff9ff3', '#f368e0', '#e056a0'], outline: '#7d1f5e', head: ['#ffc2f7', '#f368e0', '#e056a0'], pattern: 'candy' },
  { id: 'lemon', name: 'Лимон', cat: 'food', price: 120, body: ['#fff59d', '#ffeb3b', '#fdd835'], outline: '#7a6b00', head: ['#fff9c4', '#ffeb3b', '#fdd835'], pattern: 'lemon' },
  { id: 'berry', name: 'Ягода', cat: 'food', price: 140, body: ['#b76cf7', '#a03fe0', '#822ab8'], outline: '#3d1257', head: ['#cf9bf7', '#a03fe0', '#822ab8'], pattern: 'berry' },
  { id: 'choco', name: 'Шоколад', cat: 'food', price: 150, body: ['#8b5a2b', '#724b23', '#5a3a1a'], outline: '#2a1808', head: ['#a9743f', '#724b23', '#5a3a1a'], pattern: 'choco' },
  { id: 'mintchip', name: 'Мятное мороженое', cat: 'food', price: 170, body: ['#b6e9d0', '#8fdcb8', '#68c89a'], outline: '#2a6b4f', head: ['#d5f3e6', '#8fdcb8', '#68c89a'], pattern: 'mintchip' },

  // == Космос ==
  { id: 'galaxy', name: 'Галактика', cat: 'space', price: 300, body: ['#5b3a8e', '#7b3fa0', '#a04fc4'], outline: '#1c0f3d', head: ['#8a5bb5', '#7b3fa0', '#a04fc4'], pattern: 'stars', glow: '#a04fc4' },
  { id: 'astronaut', name: 'Космонавт', cat: 'space', price: 320, body: ['#f5f7fa', '#e3e8ef', '#cdd5df'], outline: '#3a4656', head: ['#ffffff', '#eef1f6', '#dbe2ea'], pattern: 'astronaut', eyes: 'visor' },
  { id: 'alien', name: 'Пришелец', cat: 'space', price: 280, body: ['#7cfc9e', '#46e0a5', '#22c39a'], outline: '#0a5a3f', head: ['#a8fed4', '#46e0a5', '#22c39a'], pattern: 'alien', eyes: 'alien' },
  { id: 'robot', name: 'Робот', cat: 'space', price: 340, body: ['#b0bec5', '#90a4ae', '#78909c'], outline: '#2c3d4f', head: ['#cfd8dc', '#90a4ae', '#78909c'], pattern: 'robot', eyes: 'robot' },
  { id: 'rocket', name: 'Ракета', cat: 'space', price: 310, body: ['#ff6b6b', '#ee5253', '#d13c3c'], outline: '#5c1212', head: ['#ffb8b8', '#ee5253', '#d13c3c'], pattern: 'rocket', glow: '#ff6b6b' },
  { id: 'comet', name: 'Комета', cat: 'space', price: 290, body: ['#5bc8f0', '#2fa7de', '#1a86b8'], outline: '#0a3a55', head: ['#a4e6ff', '#2fa7de', '#1a86b8'], pattern: 'comet', glow: '#5bc8f0' },
  { id: 'blackhole', name: 'Чёрная дыра', cat: 'space', price: 350, body: ['#4a4a5a', '#333343', '#1f1f2b'], outline: '#000', head: ['#5a5a6e', '#333343', '#1f1f2b'], pattern: 'blackhole', glow: '#8b5cf6' },
  { id: 'aurora', name: 'Аврора', cat: 'space', price: 330, body: ['#7df9ff', '#3ddc97', '#21a3a8'], outline: '#0f4a50', head: ['#befaff', '#3ddc97', '#21a3a8'], pattern: 'aurora', glow: '#3ddc97' },

  // == Фиолетовые ==
  { id: 'grape', name: 'Виноград', cat: 'purple', price: 150, body: ['#b57edc', '#9b59b6', '#7d3c98'], outline: '#2e0e42', head: ['#d7b3ff', '#9b59b6', '#7d3c98'] },
  { id: 'purplefire', name: 'Фиолетовое пламя', cat: 'purple', price: 260, body: ['#c39bff', '#8b5cf6', '#6d28d9'], outline: '#2e0e42', head: ['#e0c9ff', '#8b5cf6', '#6d28d9'], pattern: 'fire', glow: '#8b5cf6' },
  { id: 'amethyst', name: 'Аметист', cat: 'purple', price: 180, body: ['#cf9fff', '#b06ff0', '#8f4fc8'], outline: '#3c1a56', head: ['#e4c6ff', '#b06ff0', '#8f4fc8'], pattern: 'gem', glow: '#b06ff0' },
  { id: 'neonviolet', name: 'Неоновый фиолет', cat: 'purple', price: 220, body: ['#d46ff0', '#b31fd6', '#8d0fae'], outline: '#3a0245', head: ['#eda9ff', '#b31fd6', '#8d0fae'], pattern: 'neonstripes', glow: '#d46ff0' },

  // == Синие ==
  { id: 'ice', name: 'Лёд', cat: 'blue', price: 160, body: ['#aff4ff', '#6fd8ff', '#3fb8e8'], outline: '#0e4a63', head: ['#d9f9ff', '#6fd8ff', '#3fb8e8'], pattern: 'ice', glow: '#6fd8ff' },
  { id: 'ocean', name: 'Океан', cat: 'blue', price: 170, body: ['#4fc3f7', '#039be5', '#0277bd'], outline: '#083a5c', head: ['#9bdcff', '#039be5', '#0277bd'], pattern: 'waves', glow: '#039be5' },
  { id: 'bluefire', name: 'Голубое пламя', cat: 'blue', price: 250, body: ['#7cccff', '#38a7ff', '#0077e8'], outline: '#003a7a', head: ['#b8e4ff', '#38a7ff', '#0077e8'], pattern: 'fire', glow: '#38a7ff' },
  { id: 'storm', name: 'Шторм', cat: 'blue', price: 210, body: ['#7f8fa6', '#57606f', '#34495e'], outline: '#161820', head: ['#a4b0be', '#57606f', '#34495e'], pattern: 'cloud', glow: '#57606f' },

  // == Красные ==
  { id: 'dragon', name: 'Дракон', cat: 'red', price: 300, body: ['#ff5a5a', '#e84040', '#c62f2f'], outline: '#5a0c0c', head: ['#ff8a8a', '#e84040', '#c62f2f'], pattern: 'dragon', glow: '#ff5a5a' },
  { id: 'redfire', name: 'Красное пламя', cat: 'red', price: 250, body: ['#ffb199', '#ff6b4a', '#ff3b2f'], outline: '#6e1305', head: ['#ffcdb8', '#ff6b4a', '#ff3b2f'], pattern: 'fire', glow: '#ff6b4a' },
  { id: 'ruby', name: 'Рубин', cat: 'red', price: 180, body: ['#ff6f6f', '#e03131', '#b71c1c'], outline: '#540707', head: ['#ffa3a3', '#e03131', '#b71c1c'], pattern: 'gem', glow: '#ff6f6f' },
  { id: 'rose', name: 'Роза', cat: 'red', price: 170, body: ['#ff8fab', '#ff5d8f', '#e0456f'], outline: '#6e0f2b', head: ['#ffb6c9', '#ff5d8f', '#e0456f'], pattern: 'petal' },

  // == Золотые/оранжевые ==
  { id: 'gold', name: 'Золото', cat: 'gold', price: 400, body: ['#ffe066', '#ffd145', '#f0b429'], outline: '#7a5c00', head: ['#ffef8a', '#ffd145', '#f0b429'], pattern: 'gold', glow: '#ffd145' },
  { id: 'sun', name: 'Солнце', cat: 'gold', price: 200, body: ['#ffee58', '#ffd600', '#f0b400'], outline: '#6e5a00', head: ['#fff59d', '#ffd600', '#f0b400'], pattern: 'sun', glow: '#ffd600' },
  { id: 'honey', name: 'Мёд', cat: 'gold', price: 190, body: ['#ffc93c', '#ffad1f', '#f09100'], outline: '#6e3d00', head: ['#ffdb7a', '#ffad1f', '#f09100'], pattern: 'honeycomb' },
  { id: 'magma', name: 'Магма', cat: 'gold', price: 280, body: ['#ffb300', '#ff6f00', '#e64a19'], outline: '#5e1a00', head: ['#ffd54f', '#ff6f00', '#e64a19'], pattern: 'magma', glow: '#ff6f00' },

  // == Легендарные ==
  { id: 'rainbow', name: 'Радуга', cat: 'legendary', price: 500, body: ['#ff6b6b', '#feca57', '#48dbfb'], outline: '#2c3e50', head: ['#ff9ff3', '#feca57', '#48dbfb'], pattern: 'rainbow', glow: '#feca57' },
  { id: 'neon', name: 'Неон', cat: 'legendary', price: 450, body: ['#00ff88', '#00cc66', '#009944'], outline: '#003311', head: ['#66ffaa', '#00ff88', '#00cc66'], pattern: 'neon', glow: '#00ff88' },
  { id: 'shadow', name: 'Тень', cat: 'legendary', price: 550, body: ['#6a6a7a', '#4a4a5a', '#2a2a38'], outline: '#000', head: ['#8a8a9a', '#4a4a5a', '#2a2a38'], pattern: 'shadow', glow: '#9b59b6' },
  { id: 'crystal', name: 'Кристалл', cat: 'legendary', price: 520, body: ['#e0e6ff', '#c6d0ff', '#a3b8ff'], outline: '#3a4a86', head: ['#f0f2ff', '#c6d0ff', '#a3b8ff'], pattern: 'crystal', glow: '#c6d0ff' },
  { id: 'phoenix', name: 'Феникс', cat: 'legendary', price: 600, body: ['#ff7b54', '#ff6b6b', '#e8455b'], outline: '#6e1018', head: ['#ffb08a', '#ff6b6b', '#e8455b'], pattern: 'phoenix', glow: '#ff6b6b' },
  { id: 'godzilla', name: 'Годзилла', cat: 'legendary', price: 580, body: ['#2ecc71', '#1f8a4c', '#145a32'], outline: '#0a2e16', head: ['#58d68d', '#1f8a4c', '#145a32'], pattern: 'godzilla', glow: '#2ecc71', eyes: 'angry' },
  { id: 'unicorn', name: 'Единорог', cat: 'legendary', price: 550, body: ['#fff0f7', '#ffd1ec', '#f5b8e0'], outline: '#8a4a6e', head: ['#ffd9ef', '#f5b8e0', '#e89ac8'], pattern: 'unicorn', glow: '#ff9ff3' }
];

const SKIN_NAMES = {};
COSTUMES.forEach(c => { SKIN_NAMES[c.id] = c.name; });

function getSkin(id) {
  return COSTUMES.find(c => c.id === id) || COSTUMES[0];
}
function isSkinOwned(id) {
  return ownedSkins.includes(id);
}

const AI_SKIN = { body: ['#c39bff', '#9b59b6', '#7d3c98'], outline: '#2e0e42', head: ['#d7b3ff', '#9b59b6', '#7d3c98'] };

const APPLE_PATTERN = [
  ['.', '.', '.', '.', 'S', 'S', '.', '.', '.', '.'],
  ['.', '.', '.', '.', 'S', 'S', '.', 'L', 'L', '.'],
  ['.', '.', '.', 'R', 'R', 'R', 'L', 'L', 'L', '.'],
  ['.', '.', 'R', 'W', 'R', 'R', 'R', 'R', 'R', '.'],
  ['.', 'R', 'W', 'W', 'R', 'R', 'R', 'R', 'D', '.'],
  ['.', 'R', 'W', 'R', 'R', 'R', 'R', 'R', 'D', '.'],
  ['.', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'D', '.'],
  ['.', 'R', 'R', 'R', 'R', 'R', 'R', 'D', 'D', '.'],
  ['.', '.', 'R', 'R', 'R', 'R', 'D', 'D', '.', '.'],
  ['.', '.', '.', 'R', 'R', 'R', 'D', '.', '.', '.']
];

const APPLE_COLORS = { 'S': '#6d4c41', 'L': '#7cb342', 'W': '#ff8a80', 'R': '#e53935', 'D': '#b71c1c' };

const FOOD_TYPES = {
  apple: { score: 1, colors: APPLE_COLORS, pattern: APPLE_PATTERN, lifetime: Infinity, weight: 62, sound: { freq: 660, dur: 0.1, wave: 'sine' } },
  golden: { score: 5, colors: { 'S':'#b8860b','L':'#ffd700','W':'#fffacd','R':'#ffb300','D':'#cc8800' }, pattern: APPLE_PATTERN, lifetime: 5000, weight: 16, sound: { freq: 880, dur: 0.15, wave: 'sine', follow: { freq: 1100, dur: 0.15 } } },
  rotten: { score: -1, colors: { 'S':'#3e2723','L':'#5d4037','W':'#8d6e63','R':'#6d4c41','D':'#3e2723' }, pattern: APPLE_PATTERN, lifetime: 4000, weight: 10, sound: { freq: 150, dur: 0.2, wave: 'sawtooth' } },
  teleport: { score: 1, colors: { 'S':'#4a148c','L':'#e1bee7','W':'#f3e5f5','R':'#ba68c8','D':'#6a1b9a' }, pattern: APPLE_PATTERN, lifetime: 6000, weight: 5, sound: { freq: 500, dur: 0.1, wave: 'triangle', follow: { freq: 2000, dur: 0.15 } } }
};

const ACHIEVEMENTS = [
  { id: 'first', name: 'Первый шаг', desc: 'Съешь первое яблоко', icon: 'apple', check: s => s >= 1 },
  { id: 'score10', name: 'Десятка', desc: 'Набери 10 очков', icon: 'keycap-10', check: s => s >= 10 },
  { id: 'score25', name: 'Четверть сотни', desc: 'Набери 25 очков', icon: 'target', check: s => s >= 25 },
  { id: 'score50', name: 'Полтинник', desc: 'Набери 50 очков', icon: 'trophy', check: s => s >= 50 },
  { id: 'score100', name: 'Центурион', desc: 'Набери 100 очков', icon: 'crown', check: s => s >= 100 },
  { id: 'length10', name: 'Длинная змея', desc: 'Достигни длины 10', icon: 'ruler', check: (s, len) => len >= 10 },
  { id: 'length20', name: 'Очень длинная', desc: 'Достигни длины 20', icon: 'snake', check: (s, len) => len >= 20 },
  { id: 'golden', name: 'Золотоискатель', desc: 'Съешь золотое яблоко', icon: 'apple-gold', check: (s, len, ev) => ev && ev.type === 'golden' },
  { id: 'race_win', name: 'Гонщик', desc: 'Победи ИИ в гонке', icon: 'flag', check: (s, len, ev) => ev && ev.type === 'race_win' },
  { id: 'survivor', name: 'Выживший', desc: 'Продержись 2 минуты', icon: 'stopwatch', check: (s, len, ev) => ev && ev.type === 'survive' }
];

let unlockedAchievements = JSON.parse(localStorage.getItem('snake-achievements') || '[]');
let survivorTimer = null;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let musicGain = null, sfxGain = null, bgMusicPlaying = false, customAudio = null, melodyIndex = 0, melodyTimer = null;

function initAudio() {
  musicGain = audioCtx.createGain();
  musicGain.gain.value = settings.musicVolume / 100;
  musicGain.connect(audioCtx.destination);
  sfxGain = audioCtx.createGain();
  sfxGain.gain.value = settings.sfxVolume / 100;
  sfxGain.connect(audioCtx.destination);
}

function playSfx(freq, duration, type = 'sine') {
  if (!settings.sfxOn) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(sfxGain);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function vibrate(pattern) {
  if (!settings.vibrationOn) return;
  if (navigator.vibrate) {
    try { navigator.vibrate(pattern); } catch (e) {}
  }
}

function playStepSound() {
  if (!settings.stepOn || !settings.sfxOn) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.value = 220;
  gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(sfxGain);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
}

const MELODY = [262, 330, 392, 330, 262, 330, 392, 494];
function startBgMusic() {
  if (bgMusicPlaying || !settings.musicOn || customAudio) return;
  bgMusicPlaying = true;
  playNextNote();
  function playNextNote() {
    if (!bgMusicPlaying) return;
    const freq = MELODY[melodyIndex % MELODY.length];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
    osc.connect(gain); gain.connect(musicGain);
    osc.start(); osc.stop(audioCtx.currentTime + 0.45);
    melodyIndex++;
    melodyTimer = setTimeout(playNextNote, 500);
  }
}
function stopBgMusic() {
  bgMusicPlaying = false;
  if (melodyTimer) clearTimeout(melodyTimer);
}

let voiceRu = null;
function initVoice() {
  if (!('speechSynthesis' in window)) return;
  function pick() {
    const voices = speechSynthesis.getVoices();
    const ru = voices.filter(v => v.lang.startsWith('ru'));
    if (ru.length === 0) { voiceRu = null; return; }
    const female = ru.find(v => /female|ирина|alena|milena|татьян/i.test(v.name));
    const male = ru.find(v => /male|дмитрий|pavel|юрий/i.test(v.name));
    if (settings.voiceGender === 'female') voiceRu = female || ru[0];
    else voiceRu = male || ru[ru.length - 1];
  }
  pick();
  speechSynthesis.onvoiceschanged = pick;
}

function speak(text) {
  if (!settings.voiceOn || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ru-RU';
  if (voiceRu) u.voice = voiceRu;
  u.volume = 0.8;
  u.rate = 1;
  speechSynthesis.speak(u);
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function lerp(a, b, t) { return a + (b - a) * t; }
function wx(gx) { return (gx - cameraX) * CELL; }
function wy(gy) { return (gy - cameraY) * CELL; }

function setupCanvasDPR() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const displayW = CANVAS_W, displayH = CANVAS_H;
  if (canvas.width !== displayW * dpr || canvas.height !== displayH * dpr) {
    canvas.width = displayW * dpr;
    canvas.height = displayH * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function init() {
  setupCanvasDPR();
  if (fieldSize === 'large') {
    worldCols = 63; worldRows = 63;
  } else {
    worldCols = 20; worldRows = 20;
  }

  const startX = Math.floor(worldCols / 2);
  const startY = Math.floor(worldRows / 2);

  snake = [
    { x: startX, y: startY },
    { x: startX - 1, y: startY },
    { x: startX - 2, y: startY }
  ];
  prevSnake = snake.map(s => ({ ...s }));
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };

  if (gameMode === 'race') {
    aiSnake = [
      { x: startX, y: startY + 5 },
      { x: startX - 1, y: startY + 5 },
      { x: startX - 2, y: startY + 5 }
    ];
    prevAiSnake = aiSnake.map(s => ({ ...s }));
    aiDirection = { x: 1, y: 0 };
    aiNextDirection = { x: 1, y: 0 };
    aiScore = 0;
    aiAlive = true;
    aiThinkTimer = 0;
    aiScoreWrap.classList.remove('hidden');
    aiScoreEl.textContent = 0;
  } else {
    aiSnake = null;
    prevAiSnake = null;
    aiAlive = false;
    aiScoreWrap.classList.add('hidden');
  }

  score = 0; gameOver = false; paused = false; wrapWalls = false; started = false;
  combo = 0; comboMultiplier = 1; comboTimeLeft = 0; applesEaten = 0; continueUsed = false;
  if (comboEl) comboEl.classList.add('hidden');
  if (comboMultEl) comboMultEl.textContent = '1';
  if (comboTimerFill) comboTimerFill.style.width = '100%';
  if (continueCoinsBtn) continueCoinsBtn.classList.add('hidden');

  scoreEl.textContent = score;
  applesEl.textContent = 0;
  lengthEl.textContent = snake.length;
  gameOverEl.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  setIcon(pauseBtn, 'pause');
  wallsBtn.classList.remove('active');
  particles = [];
  foods = [];

  stars = [];
  const starCount = fieldSize === 'large' ? 120 : 30;
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * worldCols * CELL,
      y: Math.random() * worldRows * CELL,
      r: 0.5 + Math.random() * 1.5,
      speed: 0.02 + Math.random() * 0.05,
      alpha: 0.2 + Math.random() * 0.5
    });
  }

  const needCam = worldCols > CANVAS_W / CELL || worldRows > CANVAS_H / CELL;
  if (needCam) {
    const head = snake[0];
    const visibleCols = CANVAS_W / CELL;
    const visibleRows = CANVAS_H / CELL;
    const targetCamX = head.x + 0.5 - visibleCols / 2;
    const targetCamY = head.y + 0.5 - visibleRows / 2;
    // Стартуем чуть ниже-правее цели, чтобы камера красиво "подъехала" к змейке
    cameraX = Math.max(0, Math.min(worldCols - visibleCols, targetCamX)) - 4;
    cameraY = Math.max(0, Math.min(worldRows - visibleRows, targetCamY)) + 4;
  } else {
    cameraX = 0; cameraY = 0;
  }

  fillFoods();

  tickProgress = 0;
  lastTickTime = performance.now();

  if (loopId) clearInterval(loopId);
  loopId = null;

  if (animationId) cancelAnimationFrame(animationId);
  lastFrameTime = performance.now();
  animationId = requestAnimationFrame(renderLoop);
}

function updateCamera(snap = false, progress = 1) {
  if (!snake || snake.length === 0) return;
  const visibleCols = CANVAS_W / CELL;
  const visibleRows = CANVAS_H / CELL;
  if (worldCols <= visibleCols && worldRows <= visibleRows) {
    cameraX = 0; cameraY = 0; return;
  }
  const head = snake[0];
  let hx = head.x, hy = head.y;
  if (!snap && progress < 1 && prevSnake && prevSnake[0]) {
    const prev = prevSnake[0];
    if (Math.abs(head.x - prev.x) <= 1) hx = lerp(prev.x, head.x, progress);
    if (Math.abs(head.y - prev.y) <= 1) hy = lerp(prev.y, head.y, progress);
  }
  const targetCamX = hx + 0.5 - visibleCols / 2;
  const targetCamY = hy + 0.5 - visibleRows / 2;
  const clampedX = Math.max(0, Math.min(worldCols - visibleCols, targetCamX));
  const clampedY = Math.max(0, Math.min(worldRows - visibleRows, targetCamY));
  if (snap) { cameraX = clampedX; cameraY = clampedY; }
  else { cameraX = lerp(cameraX, clampedX, 0.15); cameraY = lerp(cameraY, clampedY, 0.15); }
}

function startGame(resumed = false) {
  started = true;
  mainMenu.classList.add('hidden');
  if (!resumed) {
    clearSavedGame();
    stats.games++;
    saveStats();
    addQuestProgress('games', 1);
  }
  if (settings.musicOn) {
    if (customAudio) customAudio.play().catch(() => {});
    else startBgMusic();
  }
  if (loopId) clearInterval(loopId);
  loopId = setInterval(tick, gameSpeed);
  lastTickTime = performance.now();
  tickProgress = 0;
  gameSaveAcc = 0;
  if (survivorTimer) clearTimeout(survivorTimer);
  survivorTimer = setTimeout(() => {
    if (started && !gameOver) unlockAchievement('survivor', { type: 'survive' });
  }, 120000);
}

function pickFoodType() {
  const types = Object.entries(FOOD_TYPES);
  const totalWeight = types.reduce((sum, [, t]) => sum + t.weight, 0);
  let r = Math.random() * totalWeight;
  for (const [name, t] of types) {
    if (r < t.weight) return name;
    r -= t.weight;
  }
  return 'apple';
}

function getCanvasButtonRects() {
  const cRect = canvas.getBoundingClientRect();
  if (!cRect.width || !cRect.height) return [];
  const sx = CANVAS_W / cRect.width;
  const sy = CANVAS_H / cRect.height;
  const rects = [];
  for (const btn of [pauseBtn, wallsBtn]) {
    const r = btn.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    rects.push({
      left: (r.left - cRect.left) * sx - 2,
      top: (r.top - cRect.top) * sy - 2,
      right: (r.right - cRect.left) * sx + 2,
      bottom: (r.bottom - cRect.top) * sy + 2
    });
  }
  return rects;
}

function isCellUnderButtons(x, y, zones) {
  const rects = zones || getCanvasButtonRects();
  if (!rects.length) return false;
  const left = wx(x), top = wy(y);
  const right = left + CELL, bottom = top + CELL;
  for (const r of rects) {
    if (left < r.right && right > r.left && top < r.bottom && bottom > r.top) return true;
  }
  return false;
}

function isCellFree(x, y) {
  if (snake.some(seg => seg.x === x && seg.y === y)) return false;
  if (aiSnake && aiSnake.some(seg => seg.x === x && seg.y === y)) return false;
  if (foods.some(f => f.x === x && f.y === y)) return false;
  if (isCellUnderButtons(x, y)) return false;
  return true;
}

function relocateFoodsUnderButtons() {
  if (!foods || foods.length === 0) return;
  const zones = getCanvasButtonRects();
  if (!zones.length) return;
  for (const f of foods) {
    if (!isCellUnderButtons(f.x, f.y, zones)) continue;
    for (let attempt = 0; attempt < 200; attempt++) {
      const nx = Math.floor(Math.random() * worldCols);
      const ny = Math.floor(Math.random() * worldRows);
      if (nx === f.x && ny === f.y) continue;
      if (!isCellFree(nx, ny)) continue;
      f.x = nx; f.y = ny;
      break;
    }
  }
}

function createFood() {
  for (let attempt = 0; attempt < 200; attempt++) {
    const x = Math.floor(Math.random() * worldCols);
    const y = Math.floor(Math.random() * worldRows);
    if (isCellFree(x, y)) {
      const type = pickFoodType();
      const lifetime = FOOD_TYPES[type].lifetime;
      return { x, y, type, spawnTime: Date.now(), expireTime: lifetime === Infinity ? Infinity : Date.now() + lifetime };
    }
  }
  return null;
}

function fillFoods() {
  const needed = getFoodCount();
  while (foods.length < needed) {
    const f = createFood();
    if (!f) break;
    foods.push(f);
  }
}
function spawnOneFood() {
  const f = createFood();
  if (f) foods.push(f);
}

function aiChooseDirection() {
  if (!aiSnake || aiSnake.length === 0) return;
  const head = aiSnake[0];
  let best = null, bestDist = Infinity;
  for (const f of foods) {
    const d = Math.abs(f.x - head.x) + Math.abs(f.y - head.y);
    if (d < bestDist) { bestDist = d; best = f; }
  }
  const target = best || { x: head.x + aiDirection.x * 5, y: head.y + aiDirection.y * 5 };
  const candidates = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }]
    .filter(d => !(d.x === -aiDirection.x && d.y === -aiDirection.y));
  let bestDir = null, bestScore = -Infinity;
  for (const d of candidates) {
    const nx = head.x + d.x, ny = head.y + d.y;
    if (!wrapWalls && (nx < 0 || nx >= worldCols || ny < 0 || ny >= worldRows)) continue;
    if (aiSnake.some(seg => seg.x === nx && seg.y === ny)) continue;
    if (snake.some(seg => seg.x === nx && seg.y === ny)) continue;
    const dist = Math.abs(target.x - nx) + Math.abs(target.y - ny);
    if (-dist > bestScore) { bestScore = -dist; bestDir = d; }
  }
  if (bestDir) aiNextDirection = bestDir;
}

function updateComboTimerFill() {
  if (!comboTimerFill) return;
  const pct = Math.max(0, Math.min(1, comboTimeLeft / COMBO_WINDOW));
  comboTimerFill.style.width = (pct * 100) + '%';
}
function updateComboHud() {
  if (comboEl && comboMultEl) {
    if (comboMultiplier > 1 && combo > 0) {
      comboEl.classList.remove('hidden');
      comboMultEl.textContent = comboMultiplier;
    } else {
      comboEl.classList.add('hidden');
      comboMultEl.textContent = '1';
    }
  }
  updateComboTimerFill();
}
function resetCombo() {
  combo = 0;
  comboMultiplier = 1;
  comboTimeLeft = 0;
  updateComboHud();
}

function tick() {
  if (paused || gameOver || !started) return;
  lastTickTime = performance.now();

  let expired = false;
  for (let i = foods.length - 1; i >= 0; i--) {
    if (foods[i].expireTime !== Infinity && Date.now() > foods[i].expireTime) {
      foods.splice(i, 1);
      expired = true;
    }
  }
  if (expired) {
    while (foods.length < getFoodCount()) {
      const f = createFood();
      if (!f) break;
      foods.push(f);
    }
  }

  direction = nextDirection;
  prevSnake = snake.map(s => ({ ...s }));
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  if (wrapWalls) {
    if (head.x < 0) head.x = worldCols - 1;
    else if (head.x >= worldCols) head.x = 0;
    if (head.y < 0) head.y = worldRows - 1;
    else if (head.y >= worldRows) head.y = 0;
  } else {
    if (head.x < 0 || head.x >= worldCols || head.y < 0 || head.y >= worldRows) return killPlayer();
  }

  if (snake.some(seg => seg.x === head.x && seg.y === head.y)) return killPlayer();

  snake.unshift(head);
  playStepSound();

  let eatenIndex = -1;
  for (let i = 0; i < foods.length; i++) {
    if (foods[i].x === head.x && foods[i].y === head.y) { eatenIndex = i; break; }
  }

  if (eatenIndex !== -1) {
    const eaten = foods[eatenIndex];
    foods.splice(eatenIndex, 1);
    const ft = FOOD_TYPES[eaten.type];

    if (eaten.type === 'teleport') {
      for (let attempt = 0; attempt < 100; attempt++) {
        const nx = Math.floor(Math.random() * worldCols);
        const ny = Math.floor(Math.random() * worldRows);
        if (isCellFree(nx, ny)) { snake[0] = { x: nx, y: ny }; updateCamera(true); break; }
      }
      speak('Телепорт!');
    }

    const prevMult = comboMultEl.textContent;
    if (eaten.type === 'rotten') {
      resetCombo();
    } else {
      combo++;
      comboTimeLeft = COMBO_WINDOW;
      comboMultiplier = Math.min(5, 1 + Math.floor(combo / 4));
      if (comboMultiplier > stats.bestCombo) { stats.bestCombo = comboMultiplier; saveStats(); }
      updateComboHud();
      if (comboMultiplier > 1 && String(comboMultiplier) !== prevMult) bump(comboEl);
    }

    applesEaten++;
    applesEl.textContent = applesEaten;
    bump(applesEl);

    score += ft.score * comboMultiplier;
    scoreEl.textContent = score;
    bump(scoreEl);
    lengthEl.textContent = snake.length;
    if (eaten.type !== 'rotten') {
      stats.apples++;
      saveStats();
      addQuestProgress('apples', 1);
    }
    setQuestMax('score', Math.max(0, score));

    playSfx(ft.sound.freq, ft.sound.dur, ft.sound.wave);
    if (ft.sound.follow) setTimeout(() => playSfx(ft.sound.follow.freq, ft.sound.follow.dur, ft.sound.wave), 100);
    vibrate(eaten.type === 'golden' ? 60 : 30);

    if (eaten.type === 'golden') speak('Отлично!');
    else if (eaten.type === 'rotten') speak('Фу, гнилое');

    spawnParticles(eaten.x, eaten.y, eaten.type);
    if (eaten.type === 'golden') unlockAchievement('golden', { type: 'golden' });
    checkAchievements();
    spawnOneFood();
  } else {
    snake.pop();
  }

  if (aiAlive && aiSnake) {
    aiThinkTimer++;
    if (aiThinkTimer % 2 === 0) aiChooseDirection();
    aiDirection = aiNextDirection;
    prevAiSnake = aiSnake.map(s => ({ ...s }));
    const aiHead = { x: aiSnake[0].x + aiDirection.x, y: aiSnake[0].y + aiDirection.y };

    if (wrapWalls) {
      if (aiHead.x < 0) aiHead.x = worldCols - 1;
      else if (aiHead.x >= worldCols) aiHead.x = 0;
      if (aiHead.y < 0) aiHead.y = worldRows - 1;
      else if (aiHead.y >= worldRows) aiHead.y = 0;
    } else {
      if (aiHead.x < 0 || aiHead.x >= worldCols || aiHead.y < 0 || aiHead.y >= worldRows) { aiAlive = false; return; }
    }
    if (aiSnake.some(seg => seg.x === aiHead.x && seg.y === aiHead.y)) { aiAlive = false; return; }
    if (snake.some(seg => seg.x === aiHead.x && seg.y === aiHead.y)) { aiAlive = false; return; }
    aiSnake.unshift(aiHead);

    let aiEatenIdx = -1;
    for (let i = 0; i < foods.length; i++) {
      if (foods[i].x === aiHead.x && foods[i].y === aiHead.y) { aiEatenIdx = i; break; }
    }
    if (aiEatenIdx !== -1) {
      const eaten = foods[aiEatenIdx];
      foods.splice(aiEatenIdx, 1);
      aiScore += FOOD_TYPES[eaten.type].score;
      aiScoreEl.textContent = aiScore;
      spawnParticles(eaten.x, eaten.y, eaten.type);
      spawnOneFood();
    } else {
      aiSnake.pop();
    }

    if (aiScore >= RACE_TARGET) return endRace(false);
  }

  if (score >= RACE_TARGET && gameMode === 'race') return endRace(true);

  checkAchievements();
  if (snake.length > 0) lengthEl.textContent = snake.length;
}

function killPlayer() {
  if (gameOver) return;
  gameOver = true;
  clearSavedGame();
  saveStats();
  clearInterval(loopId);
  if (survivorTimer) clearTimeout(survivorTimer);
  playSfx(200, 0.4, 'sawtooth');
  setTimeout(() => playSfx(150, 0.5, 'sawtooth'), 300);
  vibrate([80, 40, 120]);
  speak('Игра окончена');
  if (customAudio) customAudio.pause();
  stopBgMusic();
  const earned = awardCoins();

  if (snake) {
    const skin = getSkin(settings.skin);
    for (const seg of snake) {
      for (let k = 0; k < 3; k++) {
        particles.push({
          wx: seg.x * CELL + CELL / 2, wy: seg.y * CELL + CELL / 2,
          vx: (Math.random() - 0.5) * 8, vy: (Math.random() - 0.5) * 8,
          life: 1.2, color: skin.body[Math.floor(Math.random() * skin.body.length)],
          size: 3 + Math.random() * 4
        });
      }
    }
  }

  gameContainer.classList.add('shake');
  setTimeout(() => gameContainer.classList.remove('shake'), 500);

  setTimeout(() => {
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem('snake-best', bestScore);
      bestEl.textContent = bestScore;
      bump(bestEl);
      newRecordEl.classList.remove('hidden');
      spawnConfetti();
      speak('Новый рекорд!');
      vibrate([30, 40, 30]);
    } else {
      newRecordEl.classList.add('hidden');
    }
    gameOverTitle.textContent = 'Игра окончена!';
    finalScoreEl.textContent = score;
    if (earnedCoinsEl && earned > 0) {
      earnedCoinsEl.replaceChildren(makeIcon('coin'), document.createTextNode('+' + earned));
      earnedCoinsEl.classList.remove('hidden');
    } else if (earnedCoinsEl) {
      earnedCoinsEl.classList.add('hidden');
    }
    renderContinueButton();
    gameOverEl.classList.remove('hidden');
  }, 1000);
}

function endRace(win) {
  if (gameOver) return;
  gameOver = true;
  clearSavedGame();
  saveStats();
  clearInterval(loopId);
  if (survivorTimer) clearTimeout(survivorTimer);
  playSfx(win ? 880 : 200, 0.4, win ? 'sine' : 'sawtooth');
  speak(win ? 'Победа!' : 'Ты проиграл');
  if (win) unlockAchievement('race_win', { type: 'race_win' });
  if (customAudio) customAudio.pause();
  stopBgMusic();
  const earned = awardCoins();
  setTimeout(() => {
    gameOverTitle.replaceChildren(makeIcon(win ? 'trophy' : 'sad'), document.createTextNode(win ? 'Победа!' : 'Поражение'));
    finalScoreEl.textContent = score + ' : ' + aiScore;
    newRecordEl.classList.add('hidden');
    if (earnedCoinsEl && earned > 0) {
      earnedCoinsEl.replaceChildren(makeIcon('coin'), document.createTextNode('+' + earned));
      earnedCoinsEl.classList.remove('hidden');
    } else if (earnedCoinsEl) {
      earnedCoinsEl.classList.add('hidden');
    }
    if (continueCoinsBtn) continueCoinsBtn.classList.add('hidden');
    gameOverEl.classList.remove('hidden');
    if (win) spawnConfetti();
  }, 1500);
}

function spawnParticles(gx, gy, type) {
  const colors = FOOD_TYPES[type].colors;
  const palette = [colors['R'], colors['W'], colors['D']];
  const cx = gx * CELL + CELL / 2, cy = gy * CELL + CELL / 2;
  for (let i = 0; i < 12; i++) {
    particles.push({
      wx: cx, wy: cy,
      vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5,
      life: 1, color: palette[Math.floor(Math.random() * palette.length)],
      size: 2 + Math.random() * 3
    });
  }
}

function spawnConfetti() {
  const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1', '#f368e0', '#ff9ff3'];
  const cx = cameraX * CELL + CANVAS_W / 2;
  const cy = cameraY * CELL + CANVAS_H / 2;
  for (let i = 0; i < 80; i++) {
    particles.push({
      wx: cx + (Math.random() - 0.5) * CANVAS_W, wy: cy - CANVAS_H / 2,
      vx: (Math.random() - 0.5) * 6, vy: Math.random() * 2,
      gravity: 0.4, life: 1.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 4 + Math.random() * 4
    });
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.wx += p.vx * dt * 0.06;
    p.wy += p.vy * dt * 0.06;
    p.vy += (p.gravity || 0.15) * dt * 0.06;
    p.life -= dt * 0.0025;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function renderLoop(now) {
  const dt = Math.max(0, Math.min(120, now - lastFrameTime));
  lastFrameTime = now;
  const playing = started && !paused && !gameOver;
  if (playing) tickProgress = Math.min(1, (now - lastTickTime) / gameSpeed);
  else tickProgress = 1;
  if (playing) {
    stats.timeMs += dt;
    statsSaveAcc += dt;
    gameSaveAcc += dt;
    if (statsSaveAcc > 1500) { statsSaveAcc = 0; saveStats(); }
    if (gameSaveAcc > 1500) { gameSaveAcc = 0; saveGameState(); }
    if (combo > 0) {
      comboTimeLeft -= dt;
      if (comboTimeLeft <= 0) resetCombo();
      else updateComboTimerFill();
    }
  }
  if (snake) updateCamera(false, playing ? tickProgress : 1);
  relocateFoodsUnderButtons();
  updateParticles(dt);
  draw(tickProgress);
  animationId = requestAnimationFrame(renderLoop);
}

function draw(progress) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  drawStars();
  if (worldCols > CANVAS_W / CELL || worldRows > CANVAS_H / CELL) drawGrid();

  if (snake && snake.length > 0) {
    const interp = snake.map((seg, i) => {
      const prev = prevSnake && prevSnake[i] ? prevSnake[i] : seg;
      let px = prev.x, py = prev.y;
      if (Math.abs(seg.x - prev.x) > 1) px = seg.x;
      if (Math.abs(seg.y - prev.y) > 1) py = seg.y;
      return { x: lerp(px, seg.x, progress), y: lerp(py, seg.y, progress) };
    });
    drawSnakeBody(interp, getSkin(settings.skin));
    drawSnakeHead(interp[0].x, interp[0].y, CELL, direction || { x: 1, y: 0 }, getSkin(settings.skin));
  }

  if (aiSnake && aiSnake.length > 0 && aiAlive) {
    const interp = aiSnake.map((seg, i) => {
      const prev = prevAiSnake && prevAiSnake[i] ? prevAiSnake[i] : seg;
      let px = prev.x, py = prev.y;
      if (Math.abs(seg.x - prev.x) > 1) px = seg.x;
      if (Math.abs(seg.y - prev.y) > 1) py = seg.y;
      return { x: lerp(px, seg.x, progress), y: lerp(py, seg.y, progress) };
    });
    drawSnakeBody(interp, AI_SKIN);
    drawSnakeHead(interp[0].x, interp[0].y, CELL, aiDirection || { x: 1, y: 0 }, AI_SKIN);
  }

  for (const f of foods) {
    const age = Date.now() - f.spawnTime;
    const grow = Math.min(1, age / 250);
    let alpha = grow;
    if (f.expireTime !== Infinity) {
      const left = f.expireTime - Date.now();
      if (left < 1500) alpha = grow * (0.4 + 0.6 * Math.abs(Math.sin(Date.now() / 100)));
    }
    ctx.globalAlpha = alpha;
    drawFood(f.x, f.y, CELL, f.type, grow);
    ctx.globalAlpha = 1;
  }

  for (const p of particles) {
    const sx = p.wx - cameraX * CELL;
    const sy = p.wy - cameraY * CELL;
    if (sx < -20 || sx > CANVAS_W + 20 || sy < -20 || sy > CANVAS_H + 20) continue;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillRect(sx - p.size / 2, sy - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
}

function drawStars() {
  const t = performance.now() / 1000;
  for (const s of stars) {
    const sx = s.x - cameraX * CELL * 0.5 + Math.sin(t * s.speed) * 4;
    const sy = s.y - cameraY * CELL * 0.5 + Math.cos(t * s.speed) * 4;
    if (sx < -10 || sx > CANVAS_W + 10 || sy < -10 || sy > CANVAS_H + 10) continue;
    ctx.globalAlpha = s.alpha * (0.7 + 0.3 * Math.sin(t * s.speed * 2));
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawGrid() {
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  const startX = Math.floor(cameraX), startY = Math.floor(cameraY);
  const cols = Math.ceil(CANVAS_W / CELL) + 2, rows = Math.ceil(CANVAS_H / CELL) + 2;
  for (let i = 0; i < cols; i++) {
    const sx = wx(startX + i);
    ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, CANVAS_H); ctx.stroke();
  }
  for (let j = 0; j < rows; j++) {
    const sy = wy(startY + j);
    ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(CANVAS_W, sy); ctx.stroke();
  }
}

function drawSnakeBody(segments, skin) {
  if (segments.length < 2) return;
  const points = segments.map(seg => ({ x: wx(seg.x) + CELL / 2, y: wy(seg.y) + CELL / 2 }));
  ctx.save();
  if (skin.glow) { ctx.shadowColor = skin.glow; ctx.shadowBlur = 14; }
  const runs = [];
  let currentRun = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const dx = Math.abs(segments[i].x - segments[i - 1].x);
    const dy = Math.abs(segments[i].y - segments[i - 1].y);
    if (dx + dy > 1.5) { runs.push(currentRun); currentRun = [points[i]]; }
    else currentRun.push(points[i]);
  }
  runs.push(currentRun);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const run of runs) {
    if (run.length === 1) {
      ctx.fillStyle = skin.body[1];
      ctx.beginPath();
      ctx.arc(run[0].x, run[0].y, CELL / 2 - 1, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(run[0].x, run[0].y);
      for (let i = 1; i < run.length; i++) ctx.lineTo(run[i].x, run[i].y);
    };
    path();
    ctx.strokeStyle = skin.outline;
    ctx.lineWidth = CELL;
    ctx.stroke();
    path();
    const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    grad.addColorStop(0, skin.body[0]);
    grad.addColorStop(0.5, skin.body[1]);
    grad.addColorStop(1, skin.body[2]);
    ctx.strokeStyle = grad;
    ctx.lineWidth = CELL - 4;
    ctx.stroke();
    if (skin.pattern) drawBodyPattern(run, skin.pattern, skin.outline);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (const p of run) {
      ctx.beginPath();
      ctx.arc(p.x - 3, p.y - 3, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawBodyPattern(points, pattern, outline) {
  // Рисуем узор вдоль центральной линии змейки, обрезая по телу
  const dark = pattern === 'spots' || pattern === 'leopard' || pattern === 'cow' || pattern === 'choco' ? 'rgba(40,30,20,0.9)' :
    pattern === 'zebra' || pattern === 'panda' ? 'rgba(15,15,15,0.92)' :
    pattern === 'bee' || pattern === 'candy' || pattern === 'neonstripes' ? 'rgba(20,20,20,0.9)' :
    pattern === 'ladybug' ? 'rgba(90,10,10,0.9)' :
    pattern === 'watermelon' ? '#1f5a16' :
    pattern === 'lemon' ? '#c9b700' :
    pattern === 'berry' ? '#6a2a8a' :
    pattern === 'stars' || pattern === 'galaxy' || pattern === 'alien' ? '#fff' :
    (outline || 'rgba(0,0,0,0.4)');

  // Штрихи поперёк тела через каждый сегмент
  const stripePat = pattern === 'bee' || pattern === 'zebra' || pattern === 'candy' || pattern === 'neonstripes' || pattern === 'tiger';
  const dotPat = pattern === 'spots' || pattern === 'leopard' || pattern === 'panda' || pattern === 'ladybug' || pattern === 'berry' || pattern === 'watermelon' || pattern === 'choco' || pattern === 'cow';

  ctx.save();
  // Клип: повторяем форму тела (округлая полоса шириной CELL-4)
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = CELL - 4;
  ctx.stroke();
  ctx.clip();

  const stride = stripePat ? 1 : 2;
  for (let i = 1; i < points.length; i += stride) {
    const p0 = points[i - 1], p1 = points[i];
    const dx = p1.x - p0.x, dy = p1.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len; // нормаль
    if (stripePat) {
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.moveTo(p0.x + nx * 2.5, p0.y + ny * 2.5);
      ctx.lineTo(p1.x + nx * 2.5, p1.y + ny * 2.5);
      ctx.lineTo(p1.x - nx * 2.5, p1.y - ny * 2.5);
      ctx.lineTo(p0.x - nx * 2.5, p0.y - ny * 2.5);
      ctx.closePath();
      ctx.fill();
    } else if (dotPat) {
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(p1.x, p1.y, 1.6, 0, Math.PI * 2); ctx.fill();
    } else if (pattern === 'stars' || pattern === 'galaxy' || pattern === 'alien') {
      ctx.globalAlpha = 0.85; ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(p1.x, p1.y, 0.9, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  ctx.restore();
}

function drawSnakeHead(gx, gy, size, dir, skin) {
  const px = wx(gx), py = wy(gy);
  const cx = px + size / 2, cy = py + size / 2;
  ctx.save();
  if (skin.glow) { ctx.shadowColor = skin.glow; ctx.shadowBlur = 18; }
  ctx.fillStyle = skin.outline;
  roundRect(px + 0.5, py + 0.5, size - 1, size - 1, 7);
  ctx.fill();
  const grad = ctx.createLinearGradient(px, py, px + size, py + size);
  grad.addColorStop(0, skin.head[0]);
  grad.addColorStop(0.5, skin.head[1]);
  grad.addColorStop(1, skin.head[2]);
  ctx.fillStyle = grad;
  roundRect(px + 1.5, py + 1.5, size - 3, size - 3, 6);
  ctx.fill();
  const angle = Math.atan2(dir.y, dir.x);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  if (skin.eyes !== 'none') {
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(size / 2 - 4, 0);
    ctx.lineTo(size / 2 + 1, 0);
    ctx.moveTo(size / 2 + 1, 0);
    ctx.lineTo(size / 2 + 3, -1.8);
    ctx.moveTo(size / 2 + 1, 0);
    ctx.lineTo(size / 2 + 3, 1.8);
    ctx.stroke();
  }
  const eyeStyle = skin.eyes || 'classic';
  const eyeFwd = size * 0.2, eyeSide = size * 0.24, eyeR = 2.6;
  if (eyeStyle === 'classic' || eyeStyle === 'angry') {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(eyeFwd, -eyeSide, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd, eyeSide, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(eyeFwd + 0.8, -eyeSide, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd + 0.8, eyeSide, 1.3, 0, Math.PI * 2); ctx.fill();
    if (eyeStyle === 'angry') {
      ctx.strokeStyle = '#111'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(eyeFwd - 1, -eyeSide - 2.4); ctx.lineTo(eyeFwd + 3, -eyeSide + 1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(eyeFwd - 1, eyeSide + 2.4); ctx.lineTo(eyeFwd + 3, eyeSide - 1); ctx.stroke();
    }
  } else if (eyeStyle === 'visor') {
    ctx.fillStyle = 'rgba(20,30,60,0.7)';
    roundRect(-2, -eyeSide - 1, size * 0.7, eyeSide * 2 + 2, 3); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(eyeFwd + 4, -eyeSide + 2, 1.2, 0, Math.PI * 2); ctx.fill();
  } else if (eyeStyle === 'alien') {
    ctx.fillStyle = '#123'; ctx.beginPath(); ctx.arc(eyeFwd, -eyeSide, eyeR + 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd, eyeSide, eyeR + 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b6ff3a'; ctx.beginPath(); ctx.arc(eyeFwd, -eyeSide, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd, eyeSide, 1.4, 0, Math.PI * 2); ctx.fill();
  } else if (eyeStyle === 'robot') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(eyeFwd, -eyeSide, eyeR + 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd, eyeSide, eyeR + 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff5252'; ctx.beginPath(); ctx.arc(eyeFwd, -eyeSide, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd, eyeSide, 1.3, 0, Math.PI * 2); ctx.fill();
  } else if (eyeStyle === 'bee') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(eyeFwd + 2, -eyeSide, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd + 2, eyeSide, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(eyeFwd + 2.6, -eyeSide - 0.7, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeFwd + 2.6, eyeSide - 0.7, 0.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

function drawFood(gx, gy, size, type, grow = 1) {
  const ft = FOOD_TYPES[type];
  const px = wx(gx), py = wy(gy);
  if (px + size < 0 || px > CANVAS_W || py + size < 0 || py > CANVAS_H) return;

  const cx = px + size / 2, cy = py + size / 2;
  const scale = (size / 10) * grow;

  if (type === 'golden') {
    ctx.save();
    ctx.shadowColor = '#ffd700';
    ctx.shadowBlur = 16 * grow;
  }

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const ch = ft.pattern[row][col];
      if (ch === '.') continue;
      ctx.fillStyle = ft.colors[ch];
      ctx.fillRect(cx - (size / 2) + col * scale, cy - (size / 2) + row * scale, scale, scale);
    }
  }

  if (type === 'golden') ctx.restore();
}

function checkAchievements() {
  for (const ach of ACHIEVEMENTS) {
    if (unlockedAchievements.includes(ach.id)) continue;
    if (ach.check(score, snake.length, null)) unlockAchievement(ach.id, null);
  }
}

function unlockAchievement(id, ev) {
  if (unlockedAchievements.includes(id)) return;
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (!ach) return;
  if (!ach.check(score, snake ? snake.length : 0, ev)) return;
  unlockedAchievements.push(id);
  localStorage.setItem('snake-achievements', JSON.stringify(unlockedAchievements));
  showToast(ach.name, ach.icon || 'trophy');
  renderAchievements();
}

function showToast(text, iconName = 'trophy') {
  achToast.replaceChildren(makeIcon(iconName));
  const label = document.createElement('span');
  label.textContent = text;
  achToast.appendChild(label);
  achToast.classList.remove('hidden');
  clearTimeout(showToast.hideTimer);
  showToast.hideTimer = setTimeout(() => achToast.classList.add('hidden'), 2500);
}

function bump(el) {
  if (!el) return;
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('pop');
}

function renderAchievements() {
  achUl.innerHTML = '';
  let unlockedCount = 0;
  for (const ach of ACHIEVEMENTS) {
    const unlocked = unlockedAchievements.includes(ach.id);
    if (unlocked) unlockedCount++;
    const li = document.createElement('li');
    li.className = 'ach-card ' + (unlocked ? 'unlocked' : 'locked');
    const icon = document.createElement('span');
    icon.className = 'ach-icon';
    icon.appendChild(makeIcon(unlocked ? (ach.icon || 'trophy') : 'lock'));
    const body = document.createElement('div');
    body.className = 'ach-body';
    const name = document.createElement('div');
    name.className = 'ach-name';
    name.textContent = ach.name;
    const desc = document.createElement('div');
    desc.className = 'ach-desc';
    desc.textContent = ach.desc;
    body.appendChild(name);
    body.appendChild(desc);
    li.appendChild(icon);
    li.appendChild(body);
    achUl.appendChild(li);
  }
  const achCountEl = document.getElementById('ach-count');
  const achTotalEl = document.getElementById('ach-total');
  if (achCountEl) achCountEl.textContent = unlockedCount;
  if (achTotalEl) achTotalEl.textContent = ACHIEVEMENTS.length;
}

function togglePause(save = true) {
  if (gameOver || !started) return;
  paused = !paused;
  setIcon(pauseBtn, paused ? 'play' : 'pause');
  pauseScreen.classList.toggle('hidden', !paused);
  if (paused) {
    if (save) { saveStats(); saveGameState(); }
  } else {
    lastTickTime = performance.now();
    tickProgress = 0;
    gameSaveAcc = 0;
  }
  if (customAudio) {
    if (paused) customAudio.pause();
    else if (settings.musicOn) customAudio.play().catch(() => {});
  } else {
    if (paused) stopBgMusic();
    else if (settings.musicOn) startBgMusic();
  }
}

function toggleWalls() {
  wrapWalls = !wrapWalls;
  wallsBtn.classList.toggle('active', wrapWalls);
}

document.addEventListener('keydown', (e) => {
  const key = e.key;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) e.preventDefault();
  if (key === ' ') { togglePause(); return; }
  if (paused || gameOver || !started) return;
  if (key === 'ArrowUp' || key === 'w' || key === 'W') { if (direction.y !== 1) nextDirection = { x: 0, y: -1 }; }
  else if (key === 'ArrowDown' || key === 's' || key === 'S') { if (direction.y !== -1) nextDirection = { x: 0, y: 1 }; }
  else if (key === 'ArrowLeft' || key === 'a' || key === 'A') { if (direction.x !== 1) nextDirection = { x: -1, y: 0 }; }
  else if (key === 'ArrowRight' || key === 'd' || key === 'D') { if (direction.x !== -1) nextDirection = { x: 1, y: 0 }; }
});

let touchStartX = 0, touchStartY = 0;
canvas.addEventListener('touchstart', (e) => {
  const t = e.touches[0];
  touchStartX = t.clientX; touchStartY = t.clientY;
}, { passive: true });
canvas.addEventListener('touchend', (e) => {
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStartX, dy = t.clientY - touchStartY;
  const absX = Math.abs(dx), absY = Math.abs(dy);
  if (Math.max(absX, absY) < 20) return;
  if (paused || gameOver || !started) return;
  if (absX > absY) {
    if (dx > 0 && direction.x !== -1) nextDirection = { x: 1, y: 0 };
    else if (dx < 0 && direction.x !== 1) nextDirection = { x: -1, y: 0 };
  } else {
    if (dy > 0 && direction.y !== -1) nextDirection = { x: 0, y: 1 };
    else if (dy < 0 && direction.y !== 1) nextDirection = { x: 0, y: -1 };
  }
}, { passive: true });

function setDirectionByArrow(dir) {
  if (paused || gameOver || !started) return;
  if (dir === 'up' && direction.y !== 1) nextDirection = { x: 0, y: -1 };
  else if (dir === 'down' && direction.y !== -1) nextDirection = { x: 0, y: 1 };
  else if (dir === 'left' && direction.x !== 1) nextDirection = { x: -1, y: 0 };
  else if (dir === 'right' && direction.x !== -1) nextDirection = { x: 1, y: 0 };
}
document.querySelectorAll('.touch-arrow').forEach(btn => {
  const h = (e) => { e.preventDefault(); setDirectionByArrow(btn.dataset.dir); };
  btn.addEventListener('touchstart', h, { passive: false });
  btn.addEventListener('click', h);
});

pauseBtn.addEventListener('click', () => { togglePause(); pauseBtn.blur(); });
wallsBtn.addEventListener('click', () => { toggleWalls(); wallsBtn.blur(); });
resumeBtn.addEventListener('click', () => { if (paused) togglePause(); });
pauseSettingsBtn.addEventListener('click', () => { openSettings(); });
pauseShopBtn.addEventListener('click', () => { openShop(); });
continueCoinsBtn.addEventListener('click', continueGame);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (started && !gameOver) { saveGameState(); saveStats(); }
    if (started && !gameOver && !paused) togglePause(false);
  }
});
window.addEventListener('pagehide', () => {
  if (started && !gameOver) { saveGameState(); saveStats(); }
});

function showMainMenu() {
  mainMenu.classList.remove('hidden');
  updateContinueBtn();
  updateQuestsBadge();
  checkDailyBonus();
  updateInstallBtn();
}

const modeChoices = document.querySelectorAll('.mode-choice');
modeChoices.forEach(ch => {
  ch.addEventListener('click', () => {
    modeChoices.forEach(c => c.classList.remove('active'));
    ch.classList.add('active');
    gameMode = ch.dataset.mode;
    sessionStorage.setItem('snake-mode', gameMode);
    updateModeUI();
  });
});
modeChoices.forEach(ch => ch.classList.toggle('active', ch.dataset.mode === gameMode));

function updateModeUI() {
  if (gameMode === 'race') {
    fieldChoiceGroup.classList.add('hidden');
    fieldSize = 'small';
    sessionStorage.setItem('snake-field', 'small');
  } else {
    fieldChoiceGroup.classList.remove('hidden');
  }
}
updateModeUI();

const fieldChoices = document.querySelectorAll('#field-choice-group .field-choice');
fieldChoices.forEach(ch => {
  ch.addEventListener('click', () => {
    fieldChoices.forEach(c => c.classList.remove('active'));
    ch.classList.add('active');
    fieldSize = ch.dataset.size;
    sessionStorage.setItem('snake-field', fieldSize);
  });
});
fieldChoices.forEach(ch => ch.classList.toggle('active', ch.dataset.size === fieldSize));

document.querySelectorAll('.speed-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameSpeed = Number(btn.dataset.speed);
  });
});

startBtn.addEventListener('click', () => {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  clearSavedGame();
  init();
  startGame();
});
restartBtn.addEventListener('click', () => { clearSavedGame(); init(); startGame(); });
exitToMenuBtn.addEventListener('click', () => {
  hideConfirmExit();
  gameOverEl.classList.add('hidden');
  clearSavedGame();
  init();
  showMainMenu();
});
menuBtn.addEventListener('click', () => {
  if (mainMenu.classList.contains('hidden')) {
    if (started && !gameOver) showConfirmExit();
    else { init(); showMainMenu(); }
  }
});
function showConfirmExit() {
  confirmExit.classList.remove('hidden');
  if (!paused && !gameOver) togglePause();
}
function hideConfirmExit() { confirmExit.classList.add('hidden'); }
confirmExitYes.addEventListener('click', () => {
  confirmExit.classList.add('hidden');
  gameOverEl.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  paused = false;
  setIcon(pauseBtn, 'pause');
  clearSavedGame();
  init();
  showMainMenu();
});
confirmExitNo.addEventListener('click', () => hideConfirmExit());

let settingsPausedGame = false;
function openSettings() {
  if (started && !gameOver && !paused) {
    togglePause();
    settingsPausedGame = true;
  } else {
    settingsPausedGame = false;
  }
  settingsModal.classList.remove('hidden');
  renderAchievements();
  renderStats();
  updateThemeSeg();
}
function closeSettingsModal() {
  if (settingsModal.classList.contains('hidden')) return;
  settingsModal.classList.add('hidden');
  if (settingsPausedGame && paused && started && !gameOver) togglePause();
  settingsPausedGame = false;
}
settingsBtn.addEventListener('click', openSettings);
closeSettings.addEventListener('click', closeSettingsModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && settingsModal && !settingsModal.classList.contains('hidden')) closeSettingsModal();
});

// Вкладки настроек
const settingsTabs = document.querySelectorAll('.settings-tab');
const settingsPanels = document.querySelectorAll('.settings-panel');
settingsTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    settingsTabs.forEach(t => t.classList.toggle('active', t === tab));
    settingsPanels.forEach(p => p.classList.toggle('active', p.dataset.panel === tab.dataset.tab));
    if (tab.dataset.tab === 'stats') renderStats();
    if (tab.dataset.tab === 'achievements') renderAchievements();
  });
});

bindGlassSelect(skinSel, (v) => { if (isSkinOwned(v)) equipSkin(v); });

// ==================== ВАЛЮТА И МАГАЗИН ====================
const CAT_NAMES = { all: 'Все', classic: 'Классика', animal: 'Животные', food: 'Еда', space: 'Космос', purple: 'Фиолетовые', blue: 'Синие', red: 'Красные', gold: 'Золотые', legendary: 'Легендарные' };

function addCoins(amount) {
  coins += amount;
  localStorage.setItem('snake-coins', coins);
  updateCoinUI();
}
function spendCoins(amount) {
  if (coins < amount) return false;
  coins -= amount;
  localStorage.setItem('snake-coins', coins);
  updateCoinUI();
  return true;
}
function updateCoinUI() {
  coinsEl.textContent = coins;
  if (shopCoinsEl) shopCoinsEl.textContent = coins;
  if (questsCoins) questsCoins.textContent = coins;
  const menuCoinsEl = document.getElementById('menu-coins');
  if (menuCoinsEl) menuCoinsEl.textContent = coins;
}

function awardCoins() {
  const applesAward = (applesEaten || 0) * 2;
  const scoreAward = Math.floor(Math.max(0, score) / 5);
  const total = applesAward + scoreAward;
  if (total > 0) {
    addCoins(total);
    return total;
  }
  return 0;
}

function equipSkin(id) {
  if (!isSkinOwned(id)) return;
  settings.skin = id;
  activeSkin = id;
  localStorage.setItem('snake-skin', id);
  skinSel.setValue(id, SKIN_NAMES[id]);
  renderShop();
  renderSkinSelect();
}

function populateSkinSelectMenu() {
  const menu = document.getElementById('skin-select-menu');
  menu.innerHTML = '';
  COSTUMES.forEach(c => {
    if (!isSkinOwned(c.id)) return;
    const opt = document.createElement('div');
    opt.className = 'glass-select-option';
    opt.dataset.value = c.id;
    opt.textContent = c.name;
    menu.appendChild(opt);
  });
  skinSel.options = menu.querySelectorAll('.glass-select-option');
  skinSel.options.forEach(o => {
    o.addEventListener('click', (e) => {
      e.stopPropagation();
      equipSkin(o.dataset.value);
      skinSel.setValue(o.dataset.value, o.textContent);
      skinSel.close();
    });
  });
}
function renderSkinSelect() {
  populateSkinSelectMenu();
  skinSel.setValue(settings.skin, SKIN_NAMES[settings.skin]);
}

function renderShopFilters() {
  shopFilter.innerHTML = '';
  Object.keys(CAT_NAMES).forEach(cat => {
    const hasCat = COSTUMES.some(c => c.cat === (cat === 'all' ? c.cat : cat)) || cat === 'all';
    if (cat !== 'all' && !COSTUMES.some(c => c.cat === cat)) return;
    const btn = document.createElement('button');
    btn.className = 'shop-filter-btn' + (shopFilterCat === cat ? ' active' : '');
    btn.dataset.cat = cat;
    btn.textContent = CAT_NAMES[cat];
    btn.addEventListener('click', () => {
      shopFilterCat = cat;
      document.querySelectorAll('.shop-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderShop();
    });
    shopFilter.appendChild(btn);
  });
}

function renderShop() {
  renderShopFilters();
  shopGrid.innerHTML = '';
  COSTUMES.forEach((c, idx) => {
    if (shopFilterCat !== 'all' && c.cat !== shopFilterCat) return;
    const owned = isSkinOwned(c.id);
    const card = document.createElement('div');
    card.className = 'shop-card-item' + (owned ? ' owned' : '') + (settings.skin === c.id ? ' equipped' : '');
    card.dataset.id = c.id;
    card.style.setProperty('--i', Math.min(idx, 12));

    const preview = document.createElement('canvas');
    const pScale = (window.devicePixelRatio || 1);
    preview.width = 88 * pScale; preview.height = 56 * pScale;
    preview.style.width = '88px'; preview.style.height = '56px';
    drawCostumePreview(preview, c, pScale);
    const wrap = document.createElement('div');
    wrap.className = 'preview-wrap';
    wrap.appendChild(preview);
    const name = document.createElement('div');
    name.className = 'shop-name';
    name.textContent = c.name;
    const price = document.createElement('div');
    price.className = 'shop-price';
    if (settings.skin === c.id) {
      price.replaceChildren(makeIcon('check'), document.createTextNode('Надет'));
    } else if (owned) {
      price.textContent = 'Выбрать';
    } else {
      price.replaceChildren(makeIcon('coin'), document.createTextNode(String(c.price)));
      if (c.cat === 'legendary') price.classList.add('legend');
    }
    card.appendChild(wrap);
    card.appendChild(name);
    card.appendChild(price);

    card.addEventListener('click', () => {
      if (settings.skin === c.id) return;
      if (owned) { equipSkin(c.id); playSfx(660, 0.1, 'sine'); return; }
      if (spendCoins(c.price)) {
        ownedSkins.push(c.id);
        localStorage.setItem('snake-owned', JSON.stringify(ownedSkins));
        equipSkin(c.id);
        playSfx(880, 0.15, 'sine');
        speak(SKIN_NAMES[c.id] + ' куплен!');
        showToast('Куплено: ' + c.name, 'coin');
      } else {
        playSfx(160, 0.2, 'sawtooth');
        showToast('Не хватает монет', 'coin');
      }
    });
    shopGrid.appendChild(card);
  });
}

function drawCostumePreview(canvas, c, scale = 1) {
  const g = canvas.getContext('2d');
  g.save();
  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.clearRect(0, 0, 88, 56);
  const head = c.head[1];
  const outline = c.outline;
  if (c.glow) {
    g.save();
    g.shadowColor = c.glow;
    g.shadowBlur = 12;
  }
  g.lineCap = 'round'; g.lineJoin = 'round';
  // Плавная S-змейка без самопересечения: хвост слева снизу -> голова справа сверху
  const bodyPts = [[9, 42], [20, 45], [32, 42], [42, 35], [51, 26], [61, 20], [71, 21]];
  const shape = () => {
    g.beginPath();
    g.moveTo(bodyPts[0][0], bodyPts[0][1]);
    for (let i = 1; i < bodyPts.length; i++) g.lineTo(bodyPts[i][0], bodyPts[i][1]);
  };
  shape();
  g.strokeStyle = outline; g.lineWidth = 16; g.stroke();
  shape();
  const grad = g.createLinearGradient(9, 45, 71, 20);
  grad.addColorStop(0, c.body[0]);
  grad.addColorStop(0.5, c.body[1]);
  grad.addColorStop(1, c.body[2]);
  g.strokeStyle = grad; g.lineWidth = 12; g.stroke();
  // узор (обрезаем по телу)
  if (c.pattern) {
    g.save();
    shape();
    g.lineWidth = 12; g.stroke(); g.clip();
    const pd = c.pattern;
    const stripe = pd === 'zebra' || pd === 'bee' || pd === 'candy' || pd === 'neonstripes' || pd === 'tiger';
    const dark = stripe ? 'rgba(20,20,20,0.9)' :
      (pd === 'spots' || pd === 'leopard' || pd === 'cow') ? 'rgba(40,30,20,0.85)' :
      (pd === 'stars' || pd === 'galaxy' || pd === 'alien') ? '#fff' : outline;
    for (let i = 0; i < bodyPts.length - 1; i++) {
      const p0 = bodyPts[i], p1 = bodyPts[i + 1];
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      if (stripe) {
        g.fillStyle = dark;
        g.beginPath();
        g.moveTo(p0[0] + nx * 3.5, p0[1] + ny * 3.5);
        g.lineTo(p1[0] + nx * 3.5, p1[1] + ny * 3.5);
        g.lineTo(p1[0] - nx * 3.5, p1[1] - ny * 3.5);
        g.lineTo(p0[0] - nx * 3.5, p0[1] - ny * 3.5);
        g.closePath(); g.fill();
      } else {
        g.fillStyle = dark;
        g.beginPath(); g.arc(p1[0], p1[1], 2.2, 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();
  }
  // голова справа на конце тела
  const hp = bodyPts[bodyPts.length - 1];
  g.fillStyle = outline;
  g.beginPath(); g.arc(hp[0] + 3, hp[1] - 1, 10, 0, Math.PI * 2); g.fill();
  g.fillStyle = head;
  g.beginPath(); g.arc(hp[0] + 3, hp[1] - 1, 8, 0, Math.PI * 2); g.fill();
  // глаза
  g.fillStyle = '#fff';
  g.beginPath(); g.arc(hp[0] + 6, hp[1] - 4, 2.4, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#111';
  g.beginPath(); g.arc(hp[0] + 6.8, hp[1] - 4, 1.2, 0, Math.PI * 2); g.fill();
  if (c.glow) g.restore();
  g.restore();
}

let shopPausedGame = false;

function openShop() {
  updateCoinUI();
  renderShop();
  if (started && !gameOver && !paused) {
    togglePause();
    shopPausedGame = true;
  } else {
    shopPausedGame = false;
  }
  shopModal.classList.remove('hidden');
}
function closeShopModal() {
  if (shopModal.classList.contains('hidden')) return;
  shopModal.classList.add('hidden');
  if (shopPausedGame && paused && started && !gameOver) togglePause();
  shopPausedGame = false;
}

shopBtn.addEventListener('click', openShop);
closeShop.addEventListener('click', closeShopModal);
questsBtn.addEventListener('click', openQuests);
closeQuests.addEventListener('click', closeQuestsModal);
continueBtn.addEventListener('click', resumeSavedGame);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && shopModal && !shopModal.classList.contains('hidden')) closeShopModal();
  if (e.key === 'Escape' && questsModal && !questsModal.classList.contains('hidden')) closeQuestsModal();
  if (e.key === 'Escape' && confirmReset && !confirmReset.classList.contains('hidden')) confirmReset.classList.add('hidden');
});

musicVolInput.addEventListener('input', () => {
  settings.musicVolume = Number(musicVolInput.value);
  localStorage.setItem('snake-music-vol', settings.musicVolume);
  if (musicGain) musicGain.gain.value = settings.musicVolume / 100;
  if (customAudio) customAudio.volume = settings.musicVolume / 100;
});
sfxVolInput.addEventListener('input', () => {
  settings.sfxVolume = Number(sfxVolInput.value);
  localStorage.setItem('snake-sfx-vol', settings.sfxVolume);
  if (sfxGain) sfxGain.gain.value = settings.sfxVolume / 100;
});
musicToggle.addEventListener('change', () => {
  settings.musicOn = musicToggle.checked;
  localStorage.setItem('snake-music-on', settings.musicOn);
  if (!settings.musicOn) { if (customAudio) customAudio.pause(); stopBgMusic(); }
  else if (started && !paused) { if (customAudio) customAudio.play().catch(() => {}); else startBgMusic(); }
});
sfxToggle.addEventListener('change', () => {
  settings.sfxOn = sfxToggle.checked;
  localStorage.setItem('snake-sfx-on', settings.sfxOn);
});
stepToggle.addEventListener('change', () => {
  settings.stepOn = stepToggle.checked;
  localStorage.setItem('snake-step-on', settings.stepOn);
});
voiceToggle.addEventListener('change', () => {
  settings.voiceOn = voiceToggle.checked;
  localStorage.setItem('snake-voice-on', settings.voiceOn);
  if (settings.voiceOn) speak('Голос включен');
});
vibrationToggle.addEventListener('change', () => {
  settings.vibrationOn = vibrationToggle.checked;
  localStorage.setItem('snake-vibration-on', settings.vibrationOn);
  if (settings.vibrationOn) vibrate(30);
});
customMusicInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (customAudio) { customAudio.pause(); customAudio = null; }
  stopBgMusic();
  customAudio = new Audio(URL.createObjectURL(file));
  customAudio.loop = true;
  customAudio.volume = settings.musicVolume / 100;
  musicNameEl.replaceChildren(makeIcon('music'), document.createTextNode(file.name));
  if (settings.musicOn && started) customAudio.play().catch(() => {});
});

const themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
function getEffectiveTheme() {
  if (settings.theme === 'auto') return themeMedia && themeMedia.matches ? 'light' : 'dark';
  return settings.theme === 'light' ? 'light' : 'dark';
}
function updateThemeSeg() {
  if (!themeSeg) return;
  themeSeg.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.value === settings.theme));
}
function applyTheme() {
  const t = getEffectiveTheme();
  document.body.classList.remove('theme-dark', 'theme-light');
  document.body.classList.add('theme-' + t);
  setIcon(themeBtn, t === 'dark' ? 'sun' : 'moon');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0e0e18' : '#eef1f7');
  updateThemeSeg();
}
themeBtn.addEventListener('click', () => {
  settings.theme = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem('snake-theme', settings.theme);
  applyTheme();
});
if (themeSeg) {
  themeSeg.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    settings.theme = btn.dataset.value;
    localStorage.setItem('snake-theme', settings.theme);
    applyTheme();
  });
}
if (themeMedia) {
  const onThemeMedia = () => { if (settings.theme === 'auto') applyTheme(); };
  if (themeMedia.addEventListener) themeMedia.addEventListener('change', onThemeMedia);
  else if (themeMedia.addListener) themeMedia.addListener(onThemeMedia);
}

// ==================== УСТАНОВКА ПРИЛОЖЕНИЯ ====================
function isStandalone() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
}
function updateInstallBtn() {
  if (!installBtn) return;
  installBtn.classList.toggle('hidden', !(deferredInstallPrompt && !isStandalone()));
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  updateInstallBtn();
});
if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try { await deferredInstallPrompt.userChoice; } catch (e) {}
    deferredInstallPrompt = null;
    updateInstallBtn();
  });
}
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  updateInstallBtn();
});

// ==================== СБРОС ПРОГРЕССА ====================
function resetProgress() {
  ['snake-coins', 'snake-owned', 'snake-skin', 'snake-best', 'snake-achievements', 'snake-stats', 'snake-quests', 'snake-save'].forEach(k => localStorage.removeItem(k));
  coins = 0;
  ownedSkins = ['green'];
  settings.skin = 'green';
  activeSkin = 'green';
  bestScore = 0;
  if (bestEl) bestEl.textContent = 0;
  unlockedAchievements = [];
  stats = { ...DEFAULT_STATS };
  questState = freshQuestState();
  saveQuestState();
  saveStats();
  if (started) {
    gameOverEl.classList.add('hidden');
    pauseScreen.classList.add('hidden');
    paused = false;
    init();
    showMainMenu();
  }
  updateCoinUI();
  renderSkinSelect();
  renderAchievements();
  renderStats();
  renderQuests();
  updateQuestsBadge();
  updateContinueBtn();
  renderContinueButton();
  if (shopModal && !shopModal.classList.contains('hidden')) renderShop();
  showToast('Прогресс сброшен', 'check');
}
resetProgressBtn.addEventListener('click', () => confirmReset.classList.remove('hidden'));
confirmResetNo.addEventListener('click', () => confirmReset.classList.add('hidden'));
confirmResetYes.addEventListener('click', () => {
  confirmReset.classList.add('hidden');
  resetProgress();
});

setVoiceSeg(settings.voiceGender);
musicVolInput.value = settings.musicVolume;
sfxVolInput.value = settings.sfxVolume;
musicToggle.checked = settings.musicOn;
sfxToggle.checked = settings.sfxOn;
stepToggle.checked = settings.stepOn;
voiceToggle.checked = settings.voiceOn;
vibrationToggle.checked = settings.vibrationOn;
applyTheme();
renderSkinSelect();
updateCoinUI();

initAudio();
initVoice();
init();
renderAchievements();
renderStats();
updateQuestsBadge();
updateContinueBtn();
updateInstallBtn();

if (deviceMode) {
  applyDeviceMode();
  deviceScreen.classList.add('hidden');
  showMainMenu();
} else {
  deviceScreen.classList.remove('hidden');
}

function updateSliderFill(el) {
  const min = Number(el.min) || 0;
  const max = Number(el.max) || 100;
  const pct = ((Number(el.value) - min) / (max - min)) * 100;
  el.style.setProperty('--fill', pct + '%');
  const card = el.closest('.set-card');
  const valEl = card ? card.querySelector('.range-val') : null;
  if (valEl) valEl.textContent = Math.round(pct) + '%';
}
[musicVolInput, sfxVolInput].forEach(el => {
  updateSliderFill(el);
  el.addEventListener('input', () => updateSliderFill(el));
});