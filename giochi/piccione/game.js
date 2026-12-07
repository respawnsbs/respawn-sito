(function () {
  "use strict";

  const {
    Game,
    WIDTH,
    HEIGHT,
    FLOOR_Y,
    PLAYER_X,
    dateKey,
    rankFor,
  } = window.PiccioneEngine;

  const $ = (id) => document.getElementById(id);
  const canvas = $("gameCanvas");
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORAGE_KEY = "piccione-panico.save.v1";

  const SKINS = [
    { id: "classic", name: "SCIA-ROSSA", emoji: "🧣", threshold: 0, note: "Un classico da cornicione" },
    { id: "business", name: "BUSINESS", emoji: "💼", threshold: 25, note: "25 briciole · molto impegnato" },
    { id: "disco", name: "DISCOTECA", emoji: "🪩", threshold: 75, note: "75 briciole · sabato sera" },
    { id: "king", name: "RE DELLA PIAZZA", emoji: "👑", threshold: 150, note: "150 briciole · massimo rispetto" },
  ];

  function loadData() {
    const fallback = { best: 0, crumbs: 0, totalGames: 0, skin: "classic", sound: true, dailyBest: {} };
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!parsed || typeof parsed !== "object") return fallback;
      return {
        best: Number.isFinite(parsed.best) ? Math.max(0, Math.floor(parsed.best)) : 0,
        crumbs: Number.isFinite(parsed.crumbs) ? Math.max(0, Math.floor(parsed.crumbs)) : 0,
        totalGames: Number.isFinite(parsed.totalGames) ? Math.max(0, Math.floor(parsed.totalGames)) : 0,
        skin: SKINS.some((skin) => skin.id === parsed.skin) ? parsed.skin : "classic",
        sound: parsed.sound !== false,
        dailyBest: parsed.dailyBest && typeof parsed.dailyBest === "object" ? parsed.dailyBest : {},
      };
    } catch {
      return fallback;
    }
  }

  let data = loadData();

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Il gioco resta utilizzabile anche se il browser blocca il salvataggio.
    }
  }

  class SoundBoard {
    constructor() {
      this.context = null;
      this.enabled = data.sound;
    }

    unlock() {
      if (!this.enabled) return;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!this.context) this.context = new AudioContext();
      if (this.context.state === "suspended") this.context.resume().catch(() => {});
    }

    tone(frequency, duration, type = "square", volume = 0.035, endFrequency = frequency, delay = 0) {
      if (!this.enabled) return;
      this.unlock();
      if (!this.context) return;
      const now = this.context.currentTime + delay;
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(this.context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    }

    flap() {
      this.tone(170, 0.07, "square", 0.025, 310);
    }

    score(perfect) {
      this.tone(perfect ? 610 : 480, 0.08, "square", 0.035, perfect ? 820 : 570);
      if (perfect) this.tone(880, 0.09, "sine", 0.04, 1100, 0.07);
    }

    crumb() {
      this.tone(850, 0.08, "sine", 0.04, 1250);
    }

    crash() {
      this.tone(130, 0.28, "sawtooth", 0.055, 42);
      this.tone(75, 0.2, "square", 0.035, 35, 0.05);
    }
  }

  const audio = new SoundBoard();
  const game = new Game({ mode: "normal" });
  let currentMode = "normal";
  let paused = false;
  let pendingGameOver = false;
  let gameOverAt = 0;
  let jetpackTimer = 0;
  let shake = 0;
  let flash = 0;
  let toastTimer = 0;
  let particles = [];
  let floatingTexts = [];
  let lastTime = performance.now();

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(WIDTH * ratio);
    canvas.height = Math.round(HEIGHT * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.imageSmoothingEnabled = true;
  }

  function updateSoundButton() {
    const button = $("soundButton");
    button.textContent = audio.enabled ? "🔊" : "🔇";
    button.setAttribute("aria-pressed", String(audio.enabled));
    button.setAttribute("aria-label", audio.enabled ? "Disattiva audio" : "Attiva audio");
  }

  function updateMenu() {
    $("menuBest").textContent = data.best;
    $("menuCrumbs").textContent = data.crumbs;
    const todayBest = Number(data.dailyBest[dateKey()]) || 0;
    $("dailyStatus").textContent = todayBest > 0 ? `Il tuo record oggi: ${todayBest}` : "La stessa città per tutti";
  }

  function updateHud() {
    $("score").textContent = game.score;
    $("runCrumbs").textContent = game.runCrumbs;
    $("modeLabel").textContent = game.mode === "daily" ? "SFIDA DI OGGI" : "INFINITA";
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    $("toast").textContent = message;
    $("toast").hidden = false;
    toastTimer = setTimeout(() => { $("toast").hidden = true; }, 2200);
  }

  function startGame(mode) {
    audio.unlock();
    currentMode = mode;
    game.reset({ mode, day: dateKey() });
    particles = [];
    floatingTexts = [];
    pendingGameOver = false;
    paused = false;
    jetpackTimer = 0;
    shake = 0;
    flash = 0;
    $("menu").hidden = true;
    $("gameover").hidden = true;
    $("pauseOverlay").hidden = true;
    $("toast").hidden = true;
    $("hud").hidden = false;
    updateHud();
    game.flap();
    canvas.focus({ preventScroll: true });
  }

  function goToMenu() {
    currentMode = "normal";
    game.reset({ mode: "normal" });
    paused = false;
    pendingGameOver = false;
    particles = [];
    floatingTexts = [];
    $("hud").hidden = true;
    $("gameover").hidden = true;
    $("pauseOverlay").hidden = true;
    $("menu").hidden = false;
    $("toast").hidden = true;
    updateMenu();
  }

  function pauseGame() {
    if (game.state !== "playing" || paused || pendingGameOver) return;
    paused = true;
    $("pauseOverlay").hidden = false;
  }

  function resumeGame() {
    if (!paused) return;
    paused = false;
    $("pauseOverlay").hidden = true;
    lastTime = performance.now();
    canvas.focus({ preventScroll: true });
  }

  function finishRun() {
    const oldCrumbs = data.crumbs;
    const oldBest = game.mode === "daily" ? (Number(data.dailyBest[game.day]) || 0) : data.best;
    const isNewBest = game.score > oldBest;
    data.crumbs += game.runCrumbs;
    data.totalGames += 1;

    if (game.mode === "daily") {
      data.dailyBest[game.day] = Math.max(oldBest, game.score);
      const recentDays = Object.keys(data.dailyBest).sort().slice(-14);
      data.dailyBest = Object.fromEntries(recentDays.map((day) => [day, data.dailyBest[day]]));
    } else {
      data.best = Math.max(data.best, game.score);
    }

    const unlocked = SKINS.find((skin) => skin.threshold > oldCrumbs && skin.threshold <= data.crumbs);
    saveData();

    $("finalMode").textContent = game.mode === "daily" ? "SFIDA DI OGGI · VOLO CONCLUSO" : "VOLO CONCLUSO";
    $("finalRank").textContent = rankFor(game.score);
    $("finalScore").textContent = game.score;
    $("finalCrumbs").textContent = game.runCrumbs;
    $("finalBest").textContent = game.mode === "daily" ? data.dailyBest[game.day] : data.best;
    $("newBest").hidden = !isNewBest || game.score === 0;
    $("unlockMessage").hidden = !unlocked;
    $("unlockMessage").textContent = unlocked ? `${unlocked.emoji} SBLOCCATO: ${unlocked.name}! Aprilo nel nido.` : "";
    $("shareButton").textContent = "CONDIVIDI IL DISASTRO";
    pendingGameOver = true;
    gameOverAt = performance.now() + 520;
  }

  function showGameOver() {
    pendingGameOver = false;
    $("hud").hidden = true;
    $("gameover").hidden = false;
    $("retryButton").focus({ preventScroll: true });
  }

  function addFloat(text, x, y, color = "#d7ff63") {
    floatingTexts.push({ text, x, y, color, life: 0.85, maxLife: 0.85 });
  }

  function burst(x, y, count, colors, speed = 120) {
    const actualCount = reducedMotion ? Math.ceil(count / 3) : count;
    for (let i = 0; i < actualCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = speed * (0.35 + Math.random() * 0.65);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 30,
        gravity: 240,
        size: 3 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
      });
    }
  }

  function handleEvent(event) {
    if (event.type === "flap") {
      jetpackTimer = 0.13;
      audio.flap();
      burst(event.x - 25, event.y + 8, 5, ["#fff3bd", "#ffb45e", "#ffffff"], 65);
    } else if (event.type === "score") {
      $("score").textContent = event.score;
      audio.score(event.perfect);
      if (event.perfect) {
        addFloat(event.streak > 1 ? `CENTRATO ×${event.streak}` : "CENTRATO!", event.x + 18, event.y - 35);
      }
    } else if (event.type === "crumb") {
      $("runCrumbs").textContent = game.runCrumbs;
      audio.crumb();
      burst(event.x, event.y, 12, ["#ffc65c", "#fff0a6", "#d78b37"], 105);
      addFloat("+1 BRICIOLA", event.x, event.y - 22, "#ffc65c");
    } else if (event.type === "crash") {
      shake = reducedMotion ? 0 : 0.42;
      flash = 0.14;
      audio.crash();
      burst(event.x, event.y, 20, ["#ffffff", "#d7ff63", "#ff806c", "#9ba9c9"], 180);
      if (navigator.vibrate) navigator.vibrate(35);
      finishRun();
    }
  }

  function updateEffects(dt) {
    jetpackTimer = Math.max(0, jetpackTimer - dt);
    shake = Math.max(0, shake - dt);
    flash = Math.max(0, flash - dt);
    for (const particle of particles) {
      particle.life -= dt;
      particle.vy += particle.gravity * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
    }
    particles = particles.filter((particle) => particle.life > 0);
    for (const text of floatingTexts) {
      text.life -= dt;
      text.y -= 36 * dt;
    }
    floatingTexts = floatingTexts.filter((text) => text.life > 0);
  }

  function drawCloud(x, y, scale, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#fff9ee";
    ctx.beginPath();
    ctx.arc(0, 8, 22, 0, Math.PI * 2);
    ctx.arc(24, 0, 29, 0, Math.PI * 2);
    ctx.arc(53, 9, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(0, 7, 54, 22);
    ctx.restore();
  }

  function drawBackground(time) {
    const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    gradient.addColorStop(0, "#7268ec");
    gradient.addColorStop(0.57, "#c18bc4");
    gradient.addColorStop(1, "#ffbf9e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const sunGlow = ctx.createRadialGradient(367, 134, 10, 367, 134, 82);
    sunGlow.addColorStop(0, "rgba(255,249,197,0.95)");
    sunGlow.addColorStop(0.45, "rgba(255,225,163,0.45)");
    sunGlow.addColorStop(1, "rgba(255,225,163,0)");
    ctx.fillStyle = sunGlow;
    ctx.fillRect(280, 47, 174, 174);
    ctx.fillStyle = "#fff1b8";
    ctx.beginPath();
    ctx.arc(367, 134, 38, 0, Math.PI * 2);
    ctx.fill();

    const offset = game.distance + (game.state === "ready" ? time * 0.009 : 0);
    const cloudData = [[30, 115, 0.85], [260, 225, 0.55], [470, 72, 0.65]];
    for (let i = 0; i < cloudData.length; i += 1) {
      const [baseX, y, scale] = cloudData[i];
      const x = ((baseX - offset * (0.055 + i * 0.014)) % 650 + 650) % 650 - 90;
      drawCloud(x, y, scale, 0.35 + i * 0.08);
    }

    const farOffset = (offset * 0.1) % 64;
    for (let i = -2; i < 11; i += 1) {
      const index = ((i % 8) + 8) % 8;
      const height = 82 + ((index * 47) % 118);
      const x = i * 64 - farOffset;
      ctx.fillStyle = "#766797";
      ctx.fillRect(x, FLOOR_Y - height, 58, height);
      ctx.fillStyle = "rgba(255,231,174,0.35)";
      for (let row = 0; row < Math.floor(height / 34); row += 1) {
        for (let column = 0; column < 2; column += 1) {
          if ((row + column + index) % 3 !== 0) ctx.fillRect(x + 11 + column * 25, FLOOR_Y - height + 16 + row * 31, 8, 11);
        }
      }
    }

    const nearOffset = (offset * 0.2) % 92;
    for (let i = -2; i < 9; i += 1) {
      const index = ((i % 6) + 6) % 6;
      const height = 48 + ((index * 37) % 70);
      const x = i * 92 - nearOffset;
      ctx.fillStyle = "#4d466f";
      ctx.fillRect(x, FLOOR_Y - height, 82, height);
      ctx.fillStyle = "#413a60";
      ctx.fillRect(x + 11, FLOOR_Y - height - 8, 35, 8);
    }
  }

  function drawPipeSection(x, y, width, height, capAtBottom) {
    if (height <= 0) return;
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#17142d";
    ctx.fillStyle = "#43cda1";
    ctx.beginPath();
    ctx.rect(x + 4, y, width - 8, height);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(213,255,208,0.35)";
    ctx.fillRect(x + 13, y, 9, height);
    ctx.fillStyle = "rgba(16,94,84,0.2)";
    ctx.fillRect(x + width - 20, y, 10, height);

    const capY = capAtBottom ? y + height - 28 : y;
    ctx.beginPath();
    ctx.roundRect(x - 5, capY, width + 10, 29, 7);
    ctx.fillStyle = "#8df0b9";
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x - 5, capY, width + 10, 29, 7);
    ctx.clip();
    ctx.strokeStyle = "rgba(23,20,45,0.12)";
    ctx.lineWidth = 8;
    for (let stripe = x - 25; stripe < x + width + 30; stripe += 24) {
      ctx.beginPath();
      ctx.moveTo(stripe, capY + 30);
      ctx.lineTo(stripe + 22, capY);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = "#17142d";
    ctx.beginPath();
    ctx.arc(x + 5, capY + 14, 2.5, 0, Math.PI * 2);
    ctx.arc(x + width - 5, capY + 14, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawObstacles(time) {
    for (const obstacle of game.obstacles) {
      const topHeight = obstacle.gapY - obstacle.gapHeight / 2;
      const bottomY = obstacle.gapY + obstacle.gapHeight / 2;
      drawPipeSection(obstacle.x, -5, obstacle.width, topHeight + 5, true);
      drawPipeSection(obstacle.x, bottomY, obstacle.width, FLOOR_Y - bottomY, false);

      if (!obstacle.crumbCollected && obstacle.x > -45 && obstacle.x < WIDTH + 30) {
        const crumbX = obstacle.x + obstacle.width / 2;
        const bob = Math.sin(time * 0.006 + obstacle.gapY) * 4;
        ctx.save();
        ctx.translate(crumbX, obstacle.gapY + bob);
        ctx.rotate(-0.28 + Math.sin(time * 0.004) * 0.12);
        ctx.shadowColor = "rgba(255,198,92,0.75)";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "#ffc65c";
        ctx.strokeStyle = "#70451f";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-11, -5);
        ctx.quadraticCurveTo(-4, -13, 8, -8);
        ctx.quadraticCurveTo(15, -1, 8, 8);
        ctx.quadraticCurveTo(-5, 12, -12, 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#fff0ae";
        ctx.beginPath();
        ctx.arc(-3, -4, 2, 0, Math.PI * 2);
        ctx.arc(5, 1, 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawGround() {
    ctx.fillStyle = "#17142d";
    ctx.fillRect(0, FLOOR_Y, WIDTH, HEIGHT - FLOOR_Y);
    ctx.fillStyle = "#d7ff63";
    ctx.fillRect(0, FLOOR_Y, WIDTH, 8);
    ctx.fillStyle = "#24203f";
    ctx.fillRect(0, FLOOR_Y + 8, WIDTH, 16);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, FLOOR_Y + 8, WIDTH, 16);
    ctx.clip();
    ctx.strokeStyle = "#51496f";
    ctx.lineWidth = 7;
    const offset = -(game.distance * 0.65) % 28;
    for (let x = -30 + offset; x < WIDTH + 30; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, FLOOR_Y + 25);
      ctx.lineTo(x + 15, FLOOR_Y + 7);
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#8e87aa";
    ctx.font = "900 9px Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ZONA UFFICIALMENTE VIETATA AI PICCIONI", WIDTH / 2, FLOOR_Y + 49);
  }

  function drawPigeon(x, y, velocity, time) {
    const rotation = game.state === "ready" ? -0.08 : Math.max(-0.42, Math.min(1.05, velocity / 850));
    const wingMotion = game.state === "playing" ? Math.sin(time * 0.026) * 0.65 : Math.sin(time * 0.006) * 0.25;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    if (jetpackTimer > 0) {
      const flameLength = 18 + Math.random() * 12;
      ctx.fillStyle = "#ff735f";
      ctx.strokeStyle = "#17142d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-34, 0);
      ctx.lineTo(-34 - flameLength, 7);
      ctx.lineTo(-34, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff19b";
      ctx.beginPath();
      ctx.moveTo(-34, 4);
      ctx.lineTo(-44 - flameLength * 0.35, 7);
      ctx.lineTo(-34, 10);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = "#ef5f63";
    ctx.strokeStyle = "#17142d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-17, -10);
    ctx.quadraticCurveTo(-40, -20 - wingMotion * 7, -52, -7);
    ctx.lineTo(-35, -4);
    ctx.lineTo(-49, 5);
    ctx.quadraticCurveTo(-28, 7, -12, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#7b8aa7";
    ctx.beginPath();
    ctx.roundRect(-35, -2, 19, 28, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#aab8cb";
    ctx.fillRect(-31, 3, 4, 16);

    ctx.fillStyle = "#b9c5d4";
    ctx.beginPath();
    ctx.ellipse(-2, 4, 27, 22, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#8fd3b3";
    ctx.beginPath();
    ctx.ellipse(11, -2, 15, 18, -0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#cbd5df";
    ctx.beginPath();
    ctx.arc(15, -13, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ef5f63";
    ctx.beginPath();
    ctx.moveTo(-2, -11);
    ctx.quadraticCurveTo(7, -5, 16, -3);
    ctx.lineTo(11, 4);
    ctx.quadraticCurveTo(0, 1, -8, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(-7, 5);
    ctx.rotate(wingMotion);
    ctx.fillStyle = "#8798b0";
    ctx.beginPath();
    ctx.ellipse(-6, 4, 19, 11, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#64758f";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-17, 4);
    ctx.quadraticCurveTo(-7, 0, 5, 4);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#ffb24d";
    ctx.strokeStyle = "#17142d";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(30, -12);
    ctx.lineTo(47, -6);
    ctx.lineTo(30, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(31, -6);
    ctx.lineTo(43, -6);
    ctx.stroke();

    if (data.skin === "business" || data.skin === "disco") {
      const glassesColor = data.skin === "disco" ? "#c952e8" : "#17142d";
      ctx.fillStyle = glassesColor;
      ctx.strokeStyle = "#17142d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(12, -22, 17, 12, 4);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(11, -18);
      ctx.lineTo(2, -20);
      ctx.stroke();
      if (data.skin === "disco") {
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.fillRect(16, -19, 5, 3);
        ctx.strokeStyle = "#ffd35a";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(5, 12, 12, 0.2, Math.PI - 0.2);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#675bd7";
        ctx.beginPath();
        ctx.moveTo(3, 4);
        ctx.lineTo(10, 5);
        ctx.lineTo(7, 21);
        ctx.lineTo(1, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#17142d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(22, -18, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#17142d";
      ctx.beginPath();
      ctx.arc(24, -18, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(25, -20, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    if (data.skin === "king") {
      ctx.fillStyle = "#ffd35a";
      ctx.strokeStyle = "#17142d";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(-2, -46);
      ctx.lineTo(7, -39);
      ctx.lineTo(13, -50);
      ctx.lineTo(20, -39);
      ctx.lineTo(29, -46);
      ctx.lineTo(28, -27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ef5f63";
      ctx.beginPath();
      ctx.arc(13, -34, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawEffects() {
    for (const particle of particles) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, particle.life / 0.2);
      ctx.fillStyle = particle.color;
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.x * 0.04);
      ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
      ctx.restore();
    }
    for (const text of floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, text.life * 2.5);
      ctx.textAlign = "center";
      ctx.font = "900 15px Arial Black, Trebuchet MS, sans-serif";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#17142d";
      ctx.strokeText(text.text, text.x, text.y);
      ctx.fillStyle = text.color;
      ctx.fillText(text.text, text.x, text.y);
      ctx.restore();
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.save();
    if (shake > 0) ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    drawBackground(time);
    drawObstacles(time);
    drawGround();
    const idleBob = game.state === "ready" ? Math.sin(time * 0.004) * 8 : 0;
    drawPigeon(PLAYER_X, game.y + idleBob, game.velocityY, time);
    drawEffects();
    ctx.restore();
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${Math.min(0.65, flash * 4)})`;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }
  }

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.034);
    lastTime = now;
    if (!paused) {
      game.update(dt);
      for (const event of game.drainEvents()) handleEvent(event);
      updateEffects(dt);
    }
    if (pendingGameOver && now >= gameOverAt) showGameOver();
    draw(now);
    requestAnimationFrame(frame);
  }

  function renderSkins() {
    $("wardrobeCrumbs").textContent = data.crumbs;
    $("skinGrid").innerHTML = SKINS.map((skin) => {
      const unlocked = data.crumbs >= skin.threshold;
      const selected = data.skin === skin.id;
      const note = unlocked ? (selected ? "Indossato ora" : "Pronto nel nido") : skin.note;
      return `<button class="skin-card${selected ? " selected" : ""}" type="button" data-skin="${skin.id}" ${unlocked ? "" : "disabled"} aria-pressed="${selected}">
        ${selected ? '<span class="skin-check" aria-hidden="true">✓</span>' : ""}
        <span class="skin-emoji" aria-hidden="true">${unlocked ? skin.emoji : "🔒"}</span>
        <strong>${skin.name}</strong>
        <small>${note}</small>
      </button>`;
    }).join("");
  }

  async function shareScore() {
    const text = `🐦 PICCIONE PANICO\n${game.score} ${game.score === 1 ? "punto" : "punti"} · ${rankFor(game.score)}\nPiero è caduto con onore. Riesci a superarmi?`;
    const url = /^https?:$/.test(window.location.protocol) ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: "Piccione Panico", text, ...(url ? { url } : {}) });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    const fullText = `${text}${url ? `\n${url}` : ""}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(fullText);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = fullText;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      $("shareButton").textContent = "COPIATO! ✓";
      showToast("Punteggio copiato. Ora fai la tua sceneggiata.");
    } catch {
      showToast("Non riesco a copiare. Fai uno screenshot!");
    }
  }

  $("playButton").addEventListener("click", () => startGame("normal"));
  $("dailyButton").addEventListener("click", () => startGame("daily"));
  $("retryButton").addEventListener("click", () => startGame(currentMode));
  $("menuButton").addEventListener("click", goToMenu);
  $("pauseMenuButton").addEventListener("click", goToMenu);
  $("pauseButton").addEventListener("click", pauseGame);
  $("resumeButton").addEventListener("click", resumeGame);
  $("shareButton").addEventListener("click", shareScore);

  $("soundButton").addEventListener("click", () => {
    audio.enabled = !audio.enabled;
    data.sound = audio.enabled;
    saveData();
    updateSoundButton();
    if (audio.enabled) audio.tone(520, 0.08, "sine", 0.04, 760);
  });

  $("wardrobeButton").addEventListener("click", () => {
    if (game.state === "playing" && !paused) pauseGame();
    renderSkins();
    $("wardrobe").showModal();
  });
  $("closeWardrobe").addEventListener("click", () => $("wardrobe").close());
  $("skinGrid").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-skin]");
    if (!button || button.disabled) return;
    data.skin = button.dataset.skin;
    saveData();
    renderSkins();
  });

  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    audio.unlock();
    if (!paused && game.state === "playing") game.flap();
  });

  window.addEventListener("keydown", (event) => {
    if ($("wardrobe").open) return;
    if (["Space", "ArrowUp", "KeyW"].includes(event.code)) {
      event.preventDefault();
      if (event.repeat) return;
      audio.unlock();
      if (!$("menu").hidden) startGame("normal");
      else if (!$("gameover").hidden) startGame(currentMode);
      else if (paused) resumeGame();
      else if (game.state === "playing") game.flap();
    } else if (event.code === "KeyP" || event.code === "Escape") {
      if (game.state === "playing") {
        event.preventDefault();
        if (paused) resumeGame();
        else pauseGame();
      }
    } else if (event.code === "KeyR" && !$("gameover").hidden) {
      startGame(currentMode);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseGame();
  });
  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();
  updateSoundButton();
  updateMenu();
  requestAnimationFrame(frame);
})();
