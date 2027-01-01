"use strict";

/* =========================================
   EMTIAZ OFFICIAL
   PREMIUM DIGITAL EXPERIENCE
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (id) => document.getElementById(id);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =======================================
     SAFE LOCAL STORAGE
  ======================================= */

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Website still works without storage.
    }
  }

  /* =======================================
     DARK / LIGHT THEME
  ======================================= */

  const themeToggle = $("themeToggle");

  function setTheme(theme) {

    const light = theme === "light";

    document.body.classList.toggle(
      "light-theme",
      light
    );

    if (themeToggle) {

      themeToggle.textContent = light ? "🌙" : "☀️";

      themeToggle.setAttribute(
        "aria-label",
        light
          ? "Switch to dark mode"
          : "Switch to light mode"
      );

      themeToggle.title = light
        ? "Dark mode"
        : "Light mode";
    }

    const themeMeta = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeMeta) {
      themeMeta.content = light
        ? "#f3f6fc"
        : "#050914";
    }

    writeStorage(
      "emtiaz-theme",
      light ? "light" : "dark"
    );
  }

  setTheme(
    readStorage("emtiaz-theme") === "light"
      ? "light"
      : "dark"
  );

  themeToggle?.addEventListener("click", () => {

    setTheme(
      document.body.classList.contains("light-theme")
        ? "dark"
        : "light"
    );

  });

  /* =======================================
     MOBILE NAVIGATION
  ======================================= */

  const menuToggle = $("menuToggle");
  const navMenu = $("navMenu");

  function closeMenu() {

    navMenu?.classList.remove("active");

    menuToggle?.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle?.setAttribute(
      "aria-label",
      "Open navigation menu"
    );
  }

  menuToggle?.addEventListener("click", () => {

    if (!navMenu) return;

    const open = navMenu.classList.toggle("active");

    menuToggle.setAttribute(
      "aria-expanded",
      String(open)
    );

    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );

  });

  navMenu?.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      closeMenu();

      if (link.getAttribute("href")?.startsWith("#")) {

        navMenu.querySelectorAll("a").forEach((item) => {
          item.classList.remove("active");
        });

        link.classList.add("active");
      }

    });

  });

  document.addEventListener("click", (event) => {

    if (!event.target.closest(".navbar")) {
      closeMenu();
    }

  });

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  window.addEventListener("resize", () => {

    if (window.innerWidth > 1100) {
      closeMenu();
    }

  });

  /* =======================================
     ACTIVE NAVIGATION LINK
  ======================================= */

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const navLinks = document.querySelectorAll(
    '.nav-menu a[href^="#"]'
  );

  function updateActiveSection() {

    let current = "home";

    const position = window.scrollY + 150;

    sections.forEach((section) => {

      if (section.offsetTop <= position) {
        current = section.id;
      }

    });

    navLinks.forEach((link) => {

      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );

    });

  }

  /* =======================================
     TYPING ANIMATION
  ======================================= */

  const typingText = $("typingText");

  const roles = [
    "Programmer",
    "Web Developer",
    "Digital Creator",
    "Cybersecurity Learner",
    "AI Enthusiast",
    "Software Developer"
  ];

  if (typingText && !reducedMotion) {

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    typingText.textContent = roles[0];

    function typeRole() {

      const current = roles[roleIndex];

      if (deleting) {

        charIndex--;

        typingText.textContent = current.slice(
          0,
          Math.max(0, charIndex)
        );

        if (charIndex <= 0) {

          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;

          setTimeout(typeRole, 350);

        } else {

          setTimeout(typeRole, 45);

        }

      } else {

        charIndex++;

        typingText.textContent = current.slice(
          0,
          charIndex
        );

        if (charIndex >= current.length) {

          deleting = true;
          setTimeout(typeRole, 2200);

        } else {

          setTimeout(typeRole, 85);

        }

      }

    }

    setTimeout(typeRole, 2200);

  }

  /* =======================================
     LIVE AGE COUNTER
     Birth: 16 August 2006
     Bangladesh time: UTC +06:00
  ======================================= */

  const birthDate = new Date(
    "2006-08-16T00:00:00+06:00"
  );

  const numberFormat = new Intl.NumberFormat("en-US");

  function updateAge() {

    const now = new Date();

    const elapsed = Math.max(
      0,
      now.getTime() - birthDate.getTime()
    );

    const seconds = Math.floor(elapsed / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    // Shift to Bangladesh time for calendar age.
    const bdNow = new Date(
      now.getTime() + 6 * 60 * 60 * 1000
    );

    let years = bdNow.getUTCFullYear() - 2006;

    const month = bdNow.getUTCMonth();
    const day = bdNow.getUTCDate();

    if (month < 7 || (month === 7 && day < 16)) {
      years--;
    }

    const values = {
      ageYears: Math.max(0, years),
      ageDays: days,
      ageHours: hours,
      ageMinutes: minutes,
      ageSeconds: seconds
    };

    Object.entries(values).forEach(([id, value]) => {

      const element = $(id);

      if (element) {
        element.textContent = numberFormat.format(value);
      }

    });

  }

  updateAge();
  setInterval(updateAge, 1000);

  /* =======================================
     BANGLADESH CURRENT YEAR
  ======================================= */

  function updateYear() {

    const year = $("currentYear");

    if (year) {

      year.textContent = new Intl.DateTimeFormat(
        "en-GB",
        {
          timeZone: "Asia/Dhaka",
          year: "numeric"
        }
      ).format(new Date());

    }

  }

  updateYear();
  setInterval(updateYear, 60000);

  /* =======================================
     WELCOME VOICE
     User interaction required by browsers.
  ======================================= */

  const voiceButton = $("welcomeVoiceBtn");
  const voiceStatus = $("voiceStatus");

  const welcomeMessage =
    "Assalamu Alaikum. Welcome to Emtiaz Official. " +
    "This is my personal digital space. " +
    "Explore my projects, skills, family, " +
    "and creative journey. Thank you for visiting.";

  function speakWelcome() {

    if (!("speechSynthesis" in window)) {

      if (voiceStatus) {
        voiceStatus.textContent =
          "Voice is not supported in this browser.";
      }

      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
      welcomeMessage
    );

    speech.lang = "en-US";
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const englishVoice = voices.find(
      (voice) => voice.lang === "en-US"
    );

    if (englishVoice) {
      speech.voice = englishVoice;
    }

    speech.onstart = () => {

      if (voiceStatus) {
        voiceStatus.textContent =
          "Playing welcome message...";
      }

      if (voiceButton) {
        voiceButton.textContent = "⏹ Stop voice";
      }

    };

    function resetVoice() {

      if (voiceButton) {
        voiceButton.textContent =
          "🔊 Hear the welcome message";
      }

      if (voiceStatus) {
        voiceStatus.textContent =
          "You can play the welcome message here.";
      }

    }

    speech.onend = resetVoice;

    speech.onerror = () => {

      resetVoice();

      if (voiceStatus) {
        voiceStatus.textContent =
          "Voice could not play. Check browser speech settings.";
      }

    };

    window.speechSynthesis.speak(speech);

  }

  voiceButton?.addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {
      speakWelcome();
      return;
    }

    if (window.speechSynthesis.speaking) {

      window.speechSynthesis.cancel();

      voiceButton.textContent =
        "🔊 Hear the welcome message";

      if (voiceStatus) {
        voiceStatus.textContent = "Voice stopped.";
      }

    } else {

      speakWelcome();

    }

  });

  /* =======================================
     PROJECT DETAILS MODAL
  ======================================= */

  const modal = $("projectModal");
  const modalTitle = $("projectModalTitle");
  const modalDescription = $("projectModalDescription");
  const modalClose = $("projectModalClose");
  const modalDone = $("modalDone");

  let previousFocus = null;

  function openModal(button) {

    if (!modal) return;

    previousFocus = button;

    if (modalTitle) {
      modalTitle.textContent =
        button.dataset.title || "Project Details";
    }

    if (modalDescription) {
      modalDescription.textContent =
        button.dataset.description || "";
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    modalClose?.focus();
  }

  function closeModal() {

    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    previousFocus?.focus();
  }

  document.querySelectorAll(
    ".project-details-btn"
  ).forEach((button) => {

    button.addEventListener("click", () => {
      openModal(button);
    });

  });

  modalClose?.addEventListener("click", closeModal);
  modalDone?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (event) => {

    if (event.target === modal) {
      closeModal();
    }

  });

  document.addEventListener("keydown", (event) => {

    if (!modal?.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeModal();
    }

    if (event.key === "Tab") {

      const focusable = modal.querySelectorAll(
        "button, a[href], input, textarea"
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {

        event.preventDefault();
        last?.focus();

      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {

        event.preventDefault();
        first?.focus();

      }

    }

  });

  /* =======================================
     CONTACT FORM
     Opens email application.
  ======================================= */

  const contactForm = $("contactForm");

  contactForm?.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = $("contactName")?.value.trim() || "";
    const email = $("contactEmail")?.value.trim() || "";
    const message = $("contactMessage")?.value.trim() || "";

    const status = $("formMessage");

    if (!name || !email || !message) {

      if (status) {
        status.textContent = "Please complete all fields.";
      }

      return;
    }

    const subject = encodeURIComponent(
      "Portfolio message from " + name
    );

    const body = encodeURIComponent(
      "Name: " + name + "\n" +
      "Email: " + email + "\n\n" +
      "Message:\n" + message
    );

    if (status) {
      status.textContent =
        "Opening your email app. Please send the message there.";
    }

    window.location.href =
      "mailto:mdemtiaz36900@gmail.com" +
      "?subject=" + subject +
      "&body=" + body;

  });

  /* =======================================
     SCROLL REVEAL
  ======================================= */

  const revealElements = document.querySelectorAll(
    ".scroll-reveal"
  );

  if (
    "IntersectionObserver" in window &&
    !reducedMotion
  ) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.08
      }
    );

    document.body.classList.add("reveal-ready");

    revealElements.forEach((element) => {
      observer.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

  }

  /* =======================================
     ANIMATED STATISTICS
  ======================================= */

  const stats = document.querySelectorAll(".stat-number");

  function animateStat(element) {

    const target = Number(element.dataset.target) || 0;

    if (reducedMotion) {
      element.textContent = target;
      return;
    }

    const start = performance.now();
    const duration = 1200;

    function frame(time) {

      const progress = Math.min(
        (time - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      element.textContent = Math.round(target * eased);

      if (progress < 1) {
        requestAnimationFrame(frame);
      }

    }

    requestAnimationFrame(frame);

  }

  if ("IntersectionObserver" in window) {

    const statObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            animateStat(entry.target);
            observer.unobserve(entry.target);

          }

        });

      }
    );

    stats.forEach((stat) => {
      statObserver.observe(stat);
    });

  } else {

    stats.forEach(animateStat);

  }

  /* =======================================
     BACK TO TOP
  ======================================= */

  const backToTop = $("backToTop");

  function handleScroll() {

    backToTop?.classList.toggle(
      "show",
      window.scrollY > 400
    );

    updateActiveSection();

  }

  let scrollPending = false;

  window.addEventListener("scroll", () => {

    if (scrollPending) return;

    scrollPending = true;

    requestAnimationFrame(() => {

      handleScroll();
      scrollPending = false;

    });

  }, { passive: true });

  backToTop?.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });

  });

  handleScroll();

});
function updateJummaGreeting() {
    const greeting = document.getElementById(
        "jumma-greeting"
    );

    if (!greeting) return;

    const day = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        weekday: "long"
    }).format(new Date());

    greeting.hidden = day !== "Friday";
}

updateJummaGreeting();

setInterval(updateJummaGreeting, 1000);
