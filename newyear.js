/* EMTIAZ OFFICIAL — NEW YEAR */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const getDhakaDate = () => {

    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });

    const parts = {};

    formatter.formatToParts(new Date()).forEach(part => {

      if (part.type !== "literal") {
        parts[part.type] = Number(part.value);
      }

    });

    return parts;

  };

  const dhaka = getDhakaDate();

  const preview = new URLSearchParams(
    window.location.search
  ).get("newyear") === "preview";

  const isNewYear =
    dhaka.month === 1 &&
    dhaka.day === 1 &&
    dhaka.hour === 0 &&
    dhaka.minute < 5;

  if (!preview && !isNewYear) return;

  const year = dhaka.year;

  const storageKey = `emtiaz-newyear-${year}`;

  if (!preview) {

    try {

      if (sessionStorage.getItem(storageKey)) return;

      sessionStorage.setItem(storageKey, "shown");

    } catch (_) {}

  }

  if (document.getElementById("ny-screen")) return;

  const screen = document.createElement("div");

  screen.id = "ny-screen";

  screen.setAttribute("role", "dialog");

  screen.setAttribute("aria-modal", "true");

  screen.setAttribute("aria-label", "Happy New Year");

  screen.innerHTML = `
    <button class="ny-close" type="button"
      aria-label="Close New Year greeting">×</button>

    <div class="ny-content">
      <h1 class="ny-title">Happy New Year</h1>

      <div class="ny-year">${year}</div>

      <div class="ny-name">Emtiaz Official</div>

      <p class="ny-message">
        Wishing you a year filled with happiness,
        success, peace and new opportunities.
      </p>

      <p class="ny-message">
        Thank you for visiting my official website.
      </p>
    </div>
  `;

  document.body.appendChild(screen);

  const previousOverflow = document.body.style.overflow;

  document.body.style.overflow = "hidden";

  const closeButton = screen.querySelector(".ny-close");

  let closed = false;

  const closeScreen = () => {

    if (closed) return;

    closed = true;

    screen.classList.add("ny-hide");

    window.setTimeout(() => {

      screen.remove();

      document.body.style.overflow = previousOverflow;

    }, 1000);

  };

  closeButton?.addEventListener("click", closeScreen);

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") closeScreen();

  });

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!reducedMotion) {

    const colors = [
      "#00d4ff",
      "#8b6cff",
      "#00e6a8",
      "#ffcf67",
      "#ff6b9d",
      "#ffffff"
    ];

    for (let i = 0; i < 70; i++) {

      const particle = document.createElement("span");

      particle.className = "ny-particle";

      particle.style.left = `${Math.random() * 100}%`;

      particle.style.background =
        colors[i % colors.length];

      particle.style.animationDuration =
        `${3 + Math.random() * 4}s`;

      particle.style.animationDelay =
        `${Math.random() * 2}s`;

      screen.appendChild(particle);

    }

  }

  window.setTimeout(closeScreen, 12000);

});
