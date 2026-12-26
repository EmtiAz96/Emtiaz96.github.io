/* =========================================
   EMTIAZ OFFICIAL — PREMIUM JAVASCRIPT
========================================= */

"use strict";

const $ = (selector) => document.querySelector(selector);

const elements = {
  day: $("#dhakaDay"),
  date: $("#dhakaDate"),
  time: $("#dhakaTime"),
  jumma: $("#jummaSection"),

  ageYears: $("#ageYears"),
  ageDays: $("#ageDays"),
  ageHours: $("#ageHours"),
  ageMinutes: $("#ageMinutes"),
  ageSeconds: $("#ageSeconds"),

  countdownDays: $("#countdownDays"),
  countdownHours: $("#countdownHours"),
  countdownMinutes: $("#countdownMinutes"),
  countdownSeconds: $("#countdownSeconds"),

  currentYear: $("#currentYear"),

  themeToggle: $("#themeToggle"),
  menuToggle: $("#menuToggle"),
  navMenu: $("#navMenu"),

  typingText: $("#typingText"),

  maleVoiceButton: $("#maleVoiceButton"),
  femaleVoiceButton: $("#femaleVoiceButton"),
  voiceButton: $("#voiceButton"),
  voiceStatus: $("#voiceStatus"),

  projectModal: $("#projectModal"),
  modalTitle: $("#modalTitle"),
  modalDescription: $("#modalDescription"),
  modalClose: $("#modalClose"),

  contactForm: $("#contactForm"),
  contactName: $("#contactName"),
  contactEmail: $("#contactEmail"),
  contactMessage: $("#contactMessage"),
  formMessage: $("#formMessage"),

  backToTop: $("#backToTop"),
  scrollProgress: $(".scroll-progress")
};

function setText(element, value) {
  if (element) {
    element.textContent = String(value);
  }
}

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* =========================================
   1. BANGLADESH TIME
========================================= */

const DHAKA_ZONE = "Asia/Dhaka";

const partsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: DHAKA_ZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "long",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23"
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: DHAKA_ZONE,
  day: "2-digit",
  month: "long",
  year: "numeric"
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: DHAKA_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true
});

function getDhakaParts(date = new Date()) {
  const result = {};

  partsFormatter.formatToParts(date).forEach((part) => {
    if (part.type !== "literal") {
      result[part.type] = part.value;
    }
  });

  return {
    year: Number(result.year),
    month: Number(result.month),
    day: Number(result.day),
    weekday: result.weekday,
    hour: Number(result.hour),
    minute: Number(result.minute),
    second: Number(result.second)
  };
}

/*
  Bangladesh time is UTC+6.
  Convert Bangladesh calendar time into a timestamp.
*/

function dhakaToUTC(
  year,
  month,
  day,
  hour = 0,
  minute = 0,
  second = 0
) {
  return Date.UTC(
    year,
    month - 1,
    day,
    hour - 6,
    minute,
    second
  );
}

function updateDhakaClock(now, parts) {
  setText(elements.day, parts.weekday);
  setText(elements.date, dateFormatter.format(now));
  setText(elements.time, timeFormatter.format(now));

  if (elements.jumma) {
    elements.jumma.hidden = parts.weekday !== "Friday";
  }

  if (elements.currentYear) {
    setText(elements.currentYear, parts.year);
  }
}

/* =========================================
   2. LIVE AGE
========================================= */

const BIRTH_YEAR = 2006;
const BIRTH_MONTH = 8;
const BIRTH_DAY = 16;

const birthTimestamp = dhakaToUTC(
  BIRTH_YEAR,
  BIRTH_MONTH,
  BIRTH_DAY
);

function updateAgeCounter(now, parts) {
  let age = parts.year - BIRTH_YEAR;

  const birthdayPassed =
    parts.month > BIRTH_MONTH ||
    (
      parts.month === BIRTH_MONTH &&
      parts.day >= BIRTH_DAY
    );

  if (!birthdayPassed) {
    age--;
  }

  const elapsed = Math.max(
    0,
    now.getTime() - birthTimestamp
  );

  const totalSeconds = Math.floor(elapsed / 1000);
  const totalDays = Math.floor(totalSeconds / 86400);

  const hours = Math.floor(
    (totalSeconds % 86400) / 3600
  );

  const minutes = Math.floor(
    (totalSeconds % 3600) / 60
  );

  const seconds = totalSeconds % 60;

  setText(elements.ageYears, Math.max(0, age));

  setText(
    elements.ageDays,
    totalDays.toLocaleString("en-US")
  );

  setText(elements.ageHours, hours);
  setText(elements.ageMinutes, minutes);
  setText(elements.ageSeconds, seconds);
}

/* =========================================
   3. BIRTHDAY COUNTDOWN
========================================= */

function updateBirthdayCountdown(now, parts) {
  let birthdayYear = parts.year;

  let nextBirthday = dhakaToUTC(
    birthdayYear,
    BIRTH_MONTH,
    BIRTH_DAY
  );

  if (now.getTime() >= nextBirthday) {
    birthdayYear++;

    nextBirthday = dhakaToUTC(
      birthdayYear,
      BIRTH_MONTH,
      BIRTH_DAY
    );
  }

  const difference = Math.max(
    0,
    nextBirthday - now.getTime()
  );

  const totalSeconds = Math.floor(difference / 1000);

  const days = Math.floor(totalSeconds / 86400);

  const hours = Math.floor(
    (totalSeconds % 86400) / 3600
  );

  const minutes = Math.floor(
    (totalSeconds % 3600) / 60
  );

  const seconds = totalSeconds % 60;

  setText(elements.countdownDays, days);
  setText(elements.countdownHours, hours);
  setText(elements.countdownMinutes, minutes);
  setText(elements.countdownSeconds, seconds);
}

function updatePersonalTime() {
  const now = new Date();
  const parts = getDhakaParts(now);

  updateDhakaClock(now, parts);
  updateAgeCounter(now, parts);
  updateBirthdayCountdown(now, parts);
}

updatePersonalTime();

setInterval(updatePersonalTime, 1000);

/* =========================================
   4. DARK / LIGHT THEME
========================================= */

const THEME_KEY = "emtiaz-theme";

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Theme still works without storage.
  }
}

function applyTheme(theme) {
  const isLight = theme === "light";

  document.body.classList.toggle(
    "light-theme",
    isLight
  );

  if (elements.themeToggle) {
    elements.themeToggle.textContent =
      isLight ? "☀" : "☾";

    elements.themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }

  const themeColor = document.querySelector(
    'meta[name="theme-color"]'
  );

  if (themeColor) {
    themeColor.content = isLight ? "#f2f5ff" : "#080b16";
  }
}

applyTheme(getSavedTheme() === "light" ? "light" : "dark");

if (elements.themeToggle) {
  elements.themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.contains(
      "light-theme"
    );

    const nextTheme = isLight ? "dark" : "light";

    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}

/* =========================================
   5. MOBILE NAVIGATION
========================================= */

function closeMobileMenu() {
  if (!elements.navMenu || !elements.menuToggle) {
    return;
  }

  elements.navMenu.classList.remove("active");

  elements.menuToggle.setAttribute(
    "aria-expanded",
    "false"
  );

  elements.menuToggle.setAttribute(
    "aria-label",
    "Open navigation"
  );

  elements.menuToggle.textContent = "☰";
}

if (elements.menuToggle && elements.navMenu) {
  elements.menuToggle.addEventListener("click", () => {
    const isOpen = elements.navMenu.classList.toggle(
      "active"
    );

    elements.menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    elements.menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    elements.menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  elements.navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", (event) => {
    if (
      !elements.navMenu.contains(event.target) &&
      !elements.menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1050) {
      closeMobileMenu();
    }
  });
}

/* =========================================
   6. TYPING ANIMATION
========================================= */

const typingWords = [
  "Programmer",
  "Web Developer",
  "Cyber Expert",
  "Digital Creator",
  "Technology Enthusiast",
  "Future Software Developer"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function runTypingAnimation() {
  if (!elements.typingText || reducedMotion) {
    return;
  }

  const word = typingWords[wordIndex];

  characterIndex += deleting ? -1 : 1;

  elements.typingText.textContent = word.substring(
    0,
    characterIndex
  );

  let delay = deleting ? 45 : 95;

  if (!deleting && characterIndex === word.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    delay = 350;
  }

  setTimeout(runTypingAnimation, delay);
}

runTypingAnimation();

/* =========================================
   7. VOICE GREETING
========================================= */

let selectedVoiceType = "male";
let availableVoices = [];
let currentUtterance = null;
let greetingPlaying = false;

const speechSupported =
  "speechSynthesis" in window &&
  "SpeechSynthesisUtterance" in window;

function loadAvailableVoices() {
  if (speechSupported) {
    availableVoices = window.speechSynthesis.getVoices();
  }
}

if (speechSupported) {
  loadAvailableVoices();

  window.speechSynthesis.addEventListener(
    "voiceschanged",
    loadAvailableVoices
  );
}

function findGreetingVoice(type) {
  const englishVoices = availableVoices.filter((voice) =>
    voice.lang.toLowerCase().startsWith("en")
  );

  const pool = englishVoices.length
    ? englishVoices
    : availableVoices;

  const maleHints = [
    "david", "daniel", "james", "alex", "mark", "guy"
  ];

  const femaleHints = [
    "zira", "samantha", "victoria", "karen", "jenny", "susan"
  ];

  const hints = type === "male" ? maleHints : femaleHints;

  return pool.find((voice) =>
    hints.some((hint) =>
      voice.name.toLowerCase().includes(hint)
    )
  ) || pool[0] || null;
}

function stopGreeting() {
  if (!speechSupported) {
    return;
  }

  currentUtterance = null;
  greetingPlaying = false;

  window.speechSynthesis.cancel();

  setText(elements.voiceButton, "▶ Play Welcome Greeting");
  setText(elements.voiceStatus, "Greeting stopped.");
}

function selectVoice(type) {
  if (greetingPlaying) {
    stopGreeting();
  }

  selectedVoiceType = type;

  const isMale = type === "male";

  if (elements.maleVoiceButton) {
    elements.maleVoiceButton.classList.toggle(
      "active",
      isMale
    );

    elements.maleVoiceButton.setAttribute(
      "aria-pressed",
      String(isMale)
    );
  }

  if (elements.femaleVoiceButton) {
    elements.femaleVoiceButton.classList.toggle(
      "active",
      !isMale
    );

    elements.femaleVoiceButton.setAttribute(
      "aria-pressed",
      String(!isMale)
    );
  }

  setText(
    elements.voiceStatus,
    isMale
      ? "Male voice selected. Press play to listen."
      : "Female voice selected. Press play to listen."
  );
}

function playWelcomeGreeting() {
  if (!speechSupported) {
    setText(
      elements.voiceStatus,
      "Voice greeting is not supported on this browser."
    );

    return;
  }

  loadAvailableVoices();

  const voice = findGreetingVoice(selectedVoiceType);
  const parts = getDhakaParts();

  let greeting = "Welcome to Emtiaz Official website.";

  if (parts.weekday === "Friday") {
    greeting += " Jummah Mubarak.";
  }

  const utterance = new SpeechSynthesisUtterance(greeting);

  utterance.lang = voice ? voice.lang : "en-US";
  utterance.rate = 1;
  utterance.pitch = selectedVoiceType === "male" ? 0.9 : 1.1;
  utterance.volume = 1;

  if (voice) {
    utterance.voice = voice;
  }

  currentUtterance = utterance;
  greetingPlaying = true;

  setText(elements.voiceButton, "■ Stop Greeting");
  setText(elements.voiceStatus, "Playing welcome greeting...");

  utterance.onend = () => {
    if (currentUtterance !== utterance) {
      return;
    }

    currentUtterance = null;
    greetingPlaying = false;

    setText(elements.voiceButton, "▶ Play Welcome Greeting");
    setText(elements.voiceStatus, "Greeting finished.");
  };

  utterance.onerror = () => {
    if (currentUtterance !== utterance) {
      return;
    }

    currentUtterance = null;
    greetingPlaying = false;

    setText(elements.voiceButton, "▶ Play Welcome Greeting");

    setText(
      elements.voiceStatus,
      "Voice could not be played. Please try again."
    );
  };

  window.speechSynthesis.speak(utterance);
}

if (elements.maleVoiceButton) {
  elements.maleVoiceButton.addEventListener(
    "click",
    () => selectVoice("male")
  );
}

if (elements.femaleVoiceButton) {
  elements.femaleVoiceButton.addEventListener(
    "click",
    () => selectVoice("female")
  );
}

if (elements.voiceButton) {
  elements.voiceButton.addEventListener("click", () => {
    if (greetingPlaying) {
      stopGreeting();
    } else {
      playWelcomeGreeting();
    }
  });
}

selectVoice("male");

/* =========================================
   8. PROJECT DETAILS MODAL
========================================= */

let lastFocusedElement = null;

function openProjectModal(title, description) {
  if (!elements.projectModal) {
    return;
  }

  lastFocusedElement = document.activeElement;

  setText(elements.modalTitle, title);
  setText(elements.modalDescription, description);

  elements.projectModal.hidden = false;
  document.body.style.overflow = "hidden";

  if (elements.modalClose) {
    elements.modalClose.focus();
  }
}

function closeProjectModal() {
  if (!elements.projectModal || elements.projectModal.hidden) {
    return;
  }

  elements.projectModal.hidden = true;
  document.body.style.overflow = "";

  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    openProjectModal(
      button.dataset.title || "Project Details",
      button.dataset.description || "No details available."
    );
  });
});

if (elements.modalClose) {
  elements.modalClose.addEventListener(
    "click",
    closeProjectModal
  );
}

if (elements.projectModal) {
  elements.projectModal.addEventListener("click", (event) => {
    if (event.target === elements.projectModal) {
      closeProjectModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
    closeMobileMenu();
  }

  if (
    event.key === "Tab" &&
    elements.projectModal &&
    !elements.projectModal.hidden
  ) {
    event.preventDefault();

    if (elements.modalClose) {
      elements.modalClose.focus();
    }
  }
});

/* =========================================
   9. CONTACT FORM
========================================= */

/*
  GitHub Pages is a static hosting service.

  This form opens the visitor's email application.
  It does not directly send or store messages.
*/

if (elements.contactForm) {
  elements.contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = elements.contactName?.value.trim() || "";
    const email = elements.contactEmail?.value.trim() || "";
    const message = elements.contactMessage?.value.trim() || "";

    if (!name || !email || !message) {
      setText(elements.formMessage, "Please complete all fields.");
      return;
    }

    if (!elements.contactForm.checkValidity()) {
      elements.contactForm.reportValidity();
      return;
    }

    const subject = encodeURIComponent(
      "Website message from " + name
    );

    const body = encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\n\nMessage:\n" + message
    );

    const mailtoLink =
      "mailto:mdemtiaz36900@gmail.com" +
      "?subject=" + subject +
      "&body=" + body;

    setText(
      elements.formMessage,
      "Opening your email application..."
    );

    window.location.href = mailtoLink;
  });
}

/* =========================================
   10. SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
  ".scroll-reveal"
);

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.classList.remove("reveal-ready");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -20px 0px"
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal-ready");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

/* =========================================
   11. SCROLL PROGRESS & BACK TO TOP
========================================= */

function handleScroll() {
  const scrollTop =
    window.scrollY ||
    document.documentElement.scrollTop;

  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = scrollHeight > 0
    ? Math.min(100, (scrollTop / scrollHeight) * 100)
    : 0;

  if (elements.scrollProgress) {
    elements.scrollProgress.style.width = progress + "%";
  }

  if (elements.backToTop) {
    elements.backToTop.classList.toggle(
      "visible",
      scrollTop > 400
    );
  }
}

window.addEventListener("scroll", handleScroll, {
  passive: true
});

window.addEventListener("resize", handleScroll);

handleScroll();

if (elements.backToTop) {
  elements.backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  });
}

/* =========================================
   12. IMAGE FALLBACK
========================================= */

document.querySelectorAll("img").forEach((image) => {
  function handleImageError() {
    image.classList.add("image-unavailable");

    image.style.backgroundColor = "var(--surface-solid)";
    image.style.borderColor = "var(--border)";

    image.alt = image.alt || "Image unavailable";
  }

  image.addEventListener("error", handleImageError);

  if (image.complete && image.naturalWidth === 0) {
    handleImageError();
  }
});

/* =========================================
   EMTIAZ OFFICIAL — SCRIPT COMPLETE
========================================= */
