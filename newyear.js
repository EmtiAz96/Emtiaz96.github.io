"use strict";

/* =========================================
   EMTIAZ OFFICIAL
   NEW YEAR ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const BD_OFFSET = 6 * 60 * 60 * 1000;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const names = [
    "Abbu",
    "Ammu",
    "Meghla",
    "Eva",
    "Arshi",
    "Sara",
    "Rishat",
    "Fuyad",
    "Emtiaz",
    "SumaiyaE"
  ];

  const duration = 1800;

  let screen = null;
  let canvas = null;
  let ctx = null;

  let timer = null;
  let animationId = null;
  let replayButton = null;

  let particles = [];
  let lastBurst = 0;
  let active = false;
  let previousFocus = null;
  let currentYear = null;

  const colors = [
    "#ff3864",
    "#ffbf47",
    "#7dff73",
    "#00e5ff",
    "#7885ff",
    "#e34bff",
    "#ffffff"
  ];

  /* =======================================
     BANGLADESH DATE
  ======================================= */

  function getBDDate() {

    return new Date(
      Date.now() + BD_OFFSET
    );

  }

  function isNewYearWindow() {

    const date = getBDDate();

    return (
      date.getUTCMonth() === 0 &&
      date.getUTCDate() === 1
    );

  }

  function getYear() {

    return getBDDate().getUTCFullYear();

  }

  function getStorageKey() {

    return "emtiaz-newyear-seen-" + getYear();

  }

  function hasSeen() {

    try {

      return localStorage.getItem(
        getStorageKey()
      ) === "yes";

    } catch {

      return false;

    }

  }

  function markSeen() {

    try {

      localStorage.setItem(
        getStorageKey(),
        "yes"
      );

    } catch {

      // Storage is optional.

    }

  }

  /* =======================================
     CREATE CELEBRATION SCREEN
  ======================================= */

  function createScreen() {

    if (screen) return;

    screen = document.createElement("section");

    screen.id = "ny-screen";
    screen.hidden = true;

    screen.setAttribute("role", "dialog");
    screen.setAttribute("aria-modal", "true");
    screen.setAttribute("aria-label", "New Year celebration");

    screen.innerHTML = `
      <canvas id="ny-fireworks"
              aria-hidden="true"></canvas>

      <button class="ny-close"
              type="button"
              id="nyClose">
        Skip ✕
      </button>

      <div class="ny-content">

        <div class="ny-badge">
          EMTIAZ OFFICIAL
        </div>

        <h1 class="ny-heading">
          Happy New Year
          <span class="ny-year ny-rgb"
                id="nyYear"></span>
        </h1>

        <div class="ny-name ny-rgb"
             id="nyName"
             aria-live="polite"></div>

        <p class="ny-message"
           id="nyMessage"></p>

        <div class="ny-progress"
             aria-hidden="true">
          <span id="nyProgress"></span>
        </div>

      </div>
    `;

    document.body.appendChild(screen);

    canvas = document.getElementById("ny-fireworks");
    ctx = canvas.getContext("2d");

    document.getElementById("nyClose")
      .addEventListener("click", closeCelebration);

    window.addEventListener("resize", resizeCanvas);

  }

  /* =======================================
     CANVAS SIZE
  ======================================= */

  function resizeCanvas() {

    if (!canvas || !ctx) return;

    const ratio = Math.min(
      window.devicePixelRatio || 1,
      1.5
    );

    canvas.width = Math.floor(
      window.innerWidth * ratio
    );

    canvas.height = Math.floor(
      window.innerHeight * ratio
    );

    ctx.setTransform(
      ratio, 0, 0, ratio, 0, 0
    );

  }

  /* =======================================
     FIREWORKS
  ======================================= */

  function burst() {

    if (reducedMotion || !ctx) return;

    const x = window.innerWidth *
      (0.12 + Math.random() * 0.76);

    const y = window.innerHeight *
      (0.12 + Math.random() * 0.42);

    const color = colors[
      Math.floor(Math.random() * colors.length)
    ];

    const count = window.innerWidth < 600 ? 45 : 75;

    for (let i = 0; i < count; i++) {

      const angle = (Math.PI * 2 * i) / count;
      const speed = 1.5 + Math.random() * 4;

      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: color,
        size: 1.5 + Math.random() * 2
      });

    }

    if (particles.length > 600) {
      particles.splice(0, particles.length - 600);
    }

  }

  function drawFireworks(time) {

    if (!active || !ctx) return;

    ctx.clearRect(
      0, 0,
      window.innerWidth,
      window.innerHeight
    );

    if (time - lastBurst > 650) {

      burst();
      lastBurst = time;

    }

    particles = particles.filter(
      (particle) => particle.life > 0
    );

    particles.forEach((p) => {

      p.x += p.vx;
      p.y += p.vy;

      p.vy += 0.035;
      p.vx *= 0.99;
      p.life -= p.decay;

      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI * 2
      );
      ctx.fill();

    });

    ctx.globalAlpha = 1;

    animationId = requestAnimationFrame(
      drawFireworks
    );

  }

  /* =======================================
     NAME SEQUENCE
  ======================================= */

  function showName(index) {

    if (!active) return;

    if (
      !isNewYearWindow() ||
      getYear() !== currentYear
    ) {

      closeCelebration();
      return;

    }

    const nameElement = document.getElementById(
      "nyName"
    );

    const messageElement = document.getElementById(
      "nyMessage"
    );

    const progress = document.getElementById(
      "nyProgress"
    );

    if (index >= names.length) {

      nameElement.textContent = "Everyone ❤️";

      messageElement.textContent =
        "Wishing you happiness, peace and success " +
        "throughout the new year.";

      progress.style.width = "100%";

      burst();

      timer = setTimeout(closeCelebration, 2800);

      return;

    }

    const name = names[index];

    nameElement.className = "ny-name ny-rgb";

    nameElement.textContent = name;

    // Restart name entrance animation.
    void nameElement.offsetWidth;

    if (name === "SumaiyaE") {

      nameElement.classList.add("ny-special");

      messageElement.textContent =
        "A special New Year wish for SumaiyaE! ✨";

    } else {

      messageElement.textContent =
        "Happy New Year, " + name + "!";

    }

    progress.style.width =
      ((index + 1) / names.length * 100) + "%";

    burst();

    timer = setTimeout(() => {
      showName(index + 1);
    }, duration);

  }

  /* =======================================
     START CELEBRATION
  ======================================= */

  function startCelebration() {

    if (active || !isNewYearWindow()) return;

    createScreen();

    active = true;
    currentYear = getYear();

    previousFocus = document.activeElement;

    particles = [];
    lastBurst = 0;

    document.getElementById("nyYear")
      .textContent = currentYear;

    document.getElementById("nyName")
      .textContent = "Welcome";

    document.getElementById("nyMessage")
      .textContent = "A new year begins!";

    document.getElementById("nyProgress")
      .style.width = "0%";

    screen.hidden = false;

    document.body.classList.add("ny-open");

    resizeCanvas();

    document.getElementById("nyClose").focus();

    markSeen();

    if (!reducedMotion && ctx) {

      animationId = requestAnimationFrame(
        drawFireworks
      );

    }

    timer = setTimeout(() => {
      showName(0);
    }, 1200);

  }

  /* =======================================
     CLOSE CELEBRATION
  ======================================= */

  function closeCelebration() {

    active = false;

    clearTimeout(timer);

    if (animationId !== null) {

      cancelAnimationFrame(animationId);
      animationId = null;

    }

    particles = [];

    if (screen) {
      screen.hidden = true;
    }

    document.body.classList.remove("ny-open");

    if (ctx && canvas) {

      ctx.clearRect(
        0, 0,
        canvas.width,
        canvas.height
      );

    }

    previousFocus?.focus();

  }

  /* =======================================
     REPLAY BUTTON
  ======================================= */

  function createReplayButton() {

    if (replayButton) return;

    replayButton = document.createElement("button");

    replayButton.type = "button";
    replayButton.className = "ny-replay";
    replayButton.textContent = "🎆 New Year";

    replayButton.addEventListener(
      "click",
      startCelebration
    );

    document.body.appendChild(replayButton);

  }

  /* =======================================
     DAILY ACTIVATION
  ======================================= */

  function checkNewYear() {

    const enabled = isNewYearWindow();

    if (enabled) {

      createReplayButton();

      replayButton.hidden = false;

      if (!hasSeen() && !active) {
        startCelebration();
      }

    } else {

      if (active) {
        closeCelebration();
      }

      if (replayButton) {
        replayButton.hidden = true;
      }

    }

  }

  /* =======================================
     KEYBOARD ACCESSIBILITY
  ======================================= */

  document.addEventListener("keydown", (event) => {

    if (!active) return;

    if (event.key === "Escape") {

      closeCelebration();

    }

    if (event.key === "Tab") {

      event.preventDefault();

      document.getElementById("nyClose")?.focus();

    }

  });

  /* =======================================
     INITIALIZE
  ======================================= */

  checkNewYear();

  setInterval(checkNewYear, 10000);

  document.addEventListener(
    "visibilitychange",
    () => {

      if (!document.hidden) {
        checkNewYear();
      }

    }
  );

});
