"use strict";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Dark and light theme
const themeToggle = document.getElementById("themeToggle");

function setTheme(light) {
  document.body.classList.toggle("light", light);
  themeToggle.textContent = light ? "🌙" : "☀️";

  try {
    localStorage.setItem("emtiaz-theme", light ? "light" : "dark");
  } catch (error) {
    console.log("Theme storage unavailable.");
  }
}

try {
  setTheme(localStorage.getItem("emtiaz-theme") === "light");
} catch (error) {
  setTheme(false);
}

themeToggle.addEventListener("click", () => {
  setTheme(!document.body.classList.contains("light"));
});

// Typing animation
const typingText = document.getElementById("typingText");

const roles = [
  "Programmer",
  "Web Developer",
  "Cyber Expert",
  "Digital Creator",
  "Software Developer",
  "AI Enthusiast"
];

let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    letterIndex++;

    typingText.textContent =
      currentRole.substring(0, letterIndex);

    if (letterIndex >= currentRole.length) {
      deleting = true;
      setTimeout(typeRole, 1600);
      return;
    }

    setTimeout(typeRole, 90);

  } else {
    letterIndex--;

    typingText.textContent =
      currentRole.substring(0, letterIndex);

    if (letterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, 45);
  }
}

typeRole();

// Bangladesh time and live age
const birthDate = new Date("2006-08-16T00:00:00+06:00");

const ageDisplay = document.getElementById("ageDisplay");
const birthdayCountdown =
  document.getElementById("birthdayCountdown");

const dhakaTime = document.getElementById("dhakaTime");

const dayMs = 24 * 60 * 60 * 1000;

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function updateClock() {
  const now = new Date();

  const dhakaParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);

  const parts = {};

  dhakaParts.forEach(part => {
    parts[part.type] = part.value;
  });

  const year = Number(parts.year);

  let age = year - 2006;

  const birthdayThisYear = new Date(
    `${year}-08-16T00:00:00+06:00`
  );

  if (now < birthdayThisYear) {
    age--;
  }

  const lastBirthday = new Date(
    `${2006 + age}-08-16T00:00:00+06:00`
  );

  const nextBirthday = new Date(
    `${2007 + age}-08-16T00:00:00+06:00`
  );

  ageDisplay.textContent =
    `${age} years + ${formatDuration(now - lastBirthday)}`;

  birthdayCountdown.textContent =
    `Next birthday: ${formatDuration(nextBirthday - now)}`;

  dhakaTime.textContent =
    `Dhaka: ${parts.weekday}, ` +
    `${parts.day}/${parts.month}/${parts.year} ` +
    `${parts.hour}:${parts.minute}:${parts.second}`;
}

updateClock();
setInterval(updateClock, 1000);

// Welcome voice
const welcomeVoiceBtn =
  document.getElementById("welcomeVoiceBtn");

const voiceStatus =
  document.getElementById("voiceStatus");

welcomeVoiceBtn.addEventListener("click", () => {

  if (!("speechSynthesis" in window)) {
    voiceStatus.textContent =
      "Voice is not supported in this browser.";
    return;
  }

  window.speechSynthesis.cancel();

  const message = new SpeechSynthesisUtterance(
    "Assalamu Alaikum. Welcome to Emtiaz Official. " +
    "Explore my projects, skills, family and friends."
  );

  message.lang = "en-US";
  message.rate = 0.9;
  message.pitch = 1;

  message.onstart = () => {
    voiceStatus.textContent = "Playing welcome message...";
  };

  message.onend = () => {
    voiceStatus.textContent = "Welcome message finished.";
  };

  message.onerror = () => {
    voiceStatus.textContent = "Voice could not be played.";
  };

  window.speechSynthesis.speak(message);
});

// Footer year
document.getElementById("currentYear").textContent =
  new Date().getFullYear();
