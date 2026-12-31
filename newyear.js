/* EMTIAZ OFFICIAL — ANNUAL NEW YEAR */

(() => {
  "use strict";

  const names = [
    "Abbu",
    "Ammu",
    "Meghla",
    "Eva",
    "Arshi",
    "Sara",
    "Rishat",
    "Fuyad",
    "Emtiaz"
  ];

  const specialName = "SumaiyaE";

  const colors = [
    "#ff305e",
    "#00eaff",
    "#a855ff",
    "#00ff88",
    "#ff48dc",
    "#ffcc33",
    "#4285ff"
  ];

  const duration = 2800;
  const formatter = new Intl.DateTimeFormat(
    "en-GB",
    {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }
  );

  let running = false;
  let timer = null;
  let screen = null;
  let previousFocus = null;
  let previousOverflow = "";

  function dhakaTime() {
    const parts = {};

    formatter.formatToParts(new Date())
      .forEach(part => {
        if (part.type !== "literal") {
          parts[part.type] = Number(part.value);
        }
      });

    return parts;
  }

  function fireworks() {
    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) return;

    if (!screen) return;

    const x = 15 + Math.random() * 70;
    const y = 15 + Math.random() * 55;

    for (let i = 0; i < 28; i++) {
      const spark = document.createElement("i");
      const angle = (i / 28) * Math.PI * 2;
      const distance = 70 + Math.random() * 140;

      spark.className = "ny-particle";
      spark.style.left = x + "%";
      spark.style.top = y + "%";

      spark.style.setProperty(
        "--spark",
        colors[i % colors.length]
      );

      spark.style.setProperty(
        "--dx",
        Math.cos(angle) * distance + "px"
      );

      spark.style.setProperty(
        "--dy",
        Math.sin(angle) * distance + "px"
      );

      screen.appendChild(spark);

      window.setTimeout(() => spark.remove(), 1600);
    }
  }

  function closeShow() {
    window.clearTimeout(timer);
    running = false;

    if (screen) {
      screen.remove();
      screen = null;
    }

    document.body.style.overflow = previousOverflow;

    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
  }

  function startShow(year) {
    if (running) return;

    running = true;
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    screen = document.createElement("div");
    screen.id = "ny-screen";
    screen.setAttribute("role", "dialog");
    screen.setAttribute("aria-modal", "true");
    screen.setAttribute(
      "aria-label", "New Year celebration"
    );

    const close = document.createElement("button");
    close.className = "ny-close";
    close.type = "button";
    close.textContent = "Skip ✕";
    close.addEventListener("click", closeShow);

    const content = document.createElement("div");
    content.className = "ny-content";
    content.setAttribute("aria-live", "polite");

    const progress = document.createElement("div");
    progress.className = "ny-progress";

    screen.append(close, content, progress);
    document.body.appendChild(screen);
    close.focus();

    screen.addEventListener("keydown", event => {
      if (event.key === "Escape") closeShow();

      if (event.key === "Tab") {
        event.preventDefault();
        close.focus();
      }
    });

    const sequence = [
      ...names,
      specialName,
      "Happy New Year " + year
    ];

    let index = 0;

    function next() {
      if (!running || !screen) return;

      if (index >= sequence.length) {
        closeShow();
        return;
      }

      const name = sequence[index];
      const special = name === specialName;
      const finale = index === sequence.length - 1;

      content.replaceChildren();

      const label = document.createElement("div");
      label.className = "ny-label";
      label.textContent = special
        ? "MY SPECIAL PERSON"
        : finale
          ? "WELCOME " + year
          : "A NEW YEAR FOR YOU";

      content.appendChild(label);

      if (special) {
        const crown = document.createElement("div");
        crown.className = "ny-crown";
        crown.textContent = "👑";
        content.appendChild(crown);
      }

      const title = document.createElement("div");
      title.className = "ny-name";

      if (special) {
        title.classList.add("ny-special");
      }

      title.style.setProperty(
        "--ny-color",
        colors[index % colors.length]
      );

      title.textContent = name;
      content.appendChild(title);

      if (special || finale) {
        const message = document.createElement("div");
        message.className = "ny-message";
        message.textContent = special
          ? "My Special Person — SumaiyaE"
          : "Best wishes from Emtiaz Official";

        content.appendChild(message);
      }

      fireworks();

      if (special || finale) {
        window.setTimeout(() => {
          if (running && screen) fireworks();
        }, 650);
      }

      index++;

      timer = window.setTimeout(
        next,
        finale ? 5000 : special ? 4500 : duration
      );
    }

    next();
  }

  function checkNewYear() {
    const t = dhakaTime();

    // Bangladesh time: January 1, 00:00–00:05
    const isNewYear =
      t.month === 1 &&
      t.day === 1 &&
      t.hour === 0 &&
      t.minute < 5;

    if (!isNewYear || running) return;

    const key = "emtiaz-newyear-" + t.year;

    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "shown");
    } catch (_) {}

    startShow(t.year);
  }

  // Preview: website address + ?newyear=preview
  function initialize() {
    const params = new URLSearchParams(
      window.location.search
    );

    if (params.get("newyear") === "preview") {
      startShow(dhakaTime().year + 1);
      return;
    }

    checkNewYear();

    window.setInterval(checkNewYear, 1000);

    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden) checkNewYear();
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", initialize
    );
  } else {
    initialize();
  }
})();
