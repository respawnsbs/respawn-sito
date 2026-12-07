(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PiccioneEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const WIDTH = 480;
  const HEIGHT = 720;
  const FLOOR_Y = 648;
  const PLAYER_X = 132;
  const PLAYER_RADIUS = 17;
  const GRAVITY = 1500;
  const FLAP_VELOCITY = -430;
  const MAX_FALL_SPEED = 650;

  function hashSeed(value) {
    const text = String(value);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function createRandom(seed) {
    let state = seed >>> 0;
    return function random() {
      state += 0x6d2b79f5;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function dateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function rankFor(score) {
    if (score >= 35) return "LEGGENDA DELLA MUNICIPALE";
    if (score >= 20) return "TERRORE DEI CORNICIONI";
    if (score >= 10) return "DISTURBO PUBBLICO";
    if (score >= 5) return "ALI DI GHISA";
    if (score >= 1) return "PICCIONE IN PROVA";
    return "STATUINA DA PIAZZA";
  }

  function circleHitsRect(cx, cy, radius, x, y, width, height) {
    const closestX = Math.max(x, Math.min(cx, x + width));
    const closestY = Math.max(y, Math.min(cy, y + height));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy < radius * radius;
  }

  class Game {
    constructor(options = {}) {
      this.reset(options);
    }

    reset(options = {}) {
      this.mode = options.mode === "daily" ? "daily" : "normal";
      this.day = options.day || dateKey();
      const fallbackSeed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
      this.seed = options.seed === undefined
        ? (this.mode === "daily" ? hashSeed(this.day) : fallbackSeed)
        : hashSeed(options.seed);
      this.random = createRandom(this.seed);
      this.state = "ready";
      this.y = 320;
      this.velocityY = 0;
      this.score = 0;
      this.runCrumbs = 0;
      this.perfectStreak = 0;
      this.bestPerfectStreak = 0;
      this.time = 0;
      this.distance = 0;
      this.obstacles = [];
      this.events = [];
      this.lastGapY = 320;
      this.addObstacle(570);
      this.addObstacle(840);
      this.addObstacle(1110);
    }

    get speed() {
      return 172 + Math.min(this.score * 2.3, 85);
    }

    get gapHeight() {
      return Math.max(150, 190 - this.score * 1.15);
    }

    addObstacle(x) {
      const gapHeight = this.gapHeight;
      const margin = 62;
      const minimum = margin + gapHeight / 2;
      const maximum = FLOOR_Y - margin - gapHeight / 2;
      const target = minimum + this.random() * (maximum - minimum);
      const gapY = Math.max(minimum, Math.min(maximum,
        Math.max(this.lastGapY - 155, Math.min(this.lastGapY + 155, target))));
      this.lastGapY = gapY;
      this.obstacles.push({
        x,
        width: 76,
        gapY,
        gapHeight,
        scored: false,
        crumbCollected: false,
      });
    }

    flap() {
      if (this.state === "gameover") return false;
      if (this.state === "ready") this.state = "playing";
      if (this.state !== "playing") return false;
      this.velocityY = FLAP_VELOCITY;
      this.events.push({ type: "flap", x: PLAYER_X, y: this.y });
      return true;
    }

    crash(reason) {
      if (this.state !== "playing") return;
      this.state = "gameover";
      this.events.push({
        type: "crash",
        reason,
        score: this.score,
        crumbs: this.runCrumbs,
        x: PLAYER_X,
        y: this.y,
      });
    }

    update(deltaSeconds) {
      if (this.state !== "playing") return;
      const dt = Math.max(0, Math.min(deltaSeconds, 0.034));
      this.time += dt;
      this.velocityY = Math.min(MAX_FALL_SPEED, this.velocityY + GRAVITY * dt);
      this.y += this.velocityY * dt;
      this.distance += this.speed * dt;

      if (this.y < PLAYER_RADIUS) {
        this.y = PLAYER_RADIUS;
        this.velocityY = Math.max(0, this.velocityY);
      }

      for (const obstacle of this.obstacles) {
        obstacle.x -= this.speed * dt;

        const crumbX = obstacle.x + obstacle.width / 2;
        const dx = PLAYER_X - crumbX;
        const dy = this.y - obstacle.gapY;
        if (!obstacle.crumbCollected && dx * dx + dy * dy < 29 * 29) {
          obstacle.crumbCollected = true;
          this.runCrumbs += 1;
          this.events.push({ type: "crumb", x: crumbX, y: obstacle.gapY });
        }

        if (!obstacle.scored && obstacle.x + obstacle.width < PLAYER_X) {
          obstacle.scored = true;
          this.score += 1;
          const perfect = Math.abs(this.y - obstacle.gapY) <= 30;
          this.perfectStreak = perfect ? this.perfectStreak + 1 : 0;
          this.bestPerfectStreak = Math.max(this.bestPerfectStreak, this.perfectStreak);
          this.events.push({
            type: "score",
            score: this.score,
            perfect,
            streak: this.perfectStreak,
            x: PLAYER_X,
            y: this.y,
          });
        }

        const topHeight = obstacle.gapY - obstacle.gapHeight / 2;
        const bottomY = obstacle.gapY + obstacle.gapHeight / 2;
        if (
          circleHitsRect(PLAYER_X, this.y, PLAYER_RADIUS, obstacle.x, -20, obstacle.width, topHeight + 20) ||
          circleHitsRect(PLAYER_X, this.y, PLAYER_RADIUS, obstacle.x, bottomY, obstacle.width, FLOOR_Y - bottomY)
        ) {
          this.crash("obstacle");
        }
      }

      this.obstacles = this.obstacles.filter((obstacle) => obstacle.x + obstacle.width > -30);
      const lastObstacle = this.obstacles[this.obstacles.length - 1];
      if (!lastObstacle || lastObstacle.x < WIDTH + 80) {
        this.addObstacle(lastObstacle ? lastObstacle.x + 270 : WIDTH + 120);
      }

      if (this.y + PLAYER_RADIUS >= FLOOR_Y) {
        this.y = FLOOR_Y - PLAYER_RADIUS;
        this.crash("ground");
      }
    }

    drainEvents() {
      return this.events.splice(0, this.events.length);
    }
  }

  return {
    Game,
    WIDTH,
    HEIGHT,
    FLOOR_Y,
    PLAYER_X,
    PLAYER_RADIUS,
    GRAVITY,
    FLAP_VELOCITY,
    circleHitsRect,
    dateKey,
    hashSeed,
    rankFor,
  };
});
