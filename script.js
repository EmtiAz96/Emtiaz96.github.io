/* Emtiaz Official — JavaScript */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    // Bangladesh time
    const timeZone = "Asia/Dhaka";

    function setText(ids, value) {
        ids.forEach(id => {
            const element = $(id);
            if (element) element.textContent = value;
        });
    }

    function updateClock() {
        const now = new Date();

        const date = now.toLocaleDateString("en-GB", {
            timeZone,
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const time = now.toLocaleTimeString("en-GB", {
            timeZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

        setText(["date", "currentDate"], date);
        setText(["clock", "currentTime", "time"], time);

        setText(
            ["datetime", "dateTime", "date-time"],
            date + " | " + time
        );

        const day = now.toLocaleDateString("en-US", {
            timeZone,
            weekday: "long"
        });

        const friday = day === "Friday";

        setText(
            ["jummah", "friday-message", "jummah-message"],
            friday ? "Jummah Mubarak ❤️" : ""
        );
    }

    // Age and birthday countdown
    const birth = new Date(
        "2006-08-16T00:00:00+06:00"
    );

    function updateAge() {
        const now = new Date();

        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone,
            year: "numeric",
            month: "numeric",
            day: "numeric"
        }).formatToParts(now);

        const get = type =>
            Number(parts.find(p => p.type === type).value);

        const year = get("year");
        const month = get("month");
        const day = get("day");

        let age = year - 2006;

        if (month < 8 || (month === 8 && day < 16)) {
            age--;
        }

        setText(["age", "ageCounter"], age + " Years");

        const seconds = Math.max(
            0,
            Math.floor((now - birth) / 1000)
        );

        const days = Math.floor(seconds / 86400);
        const hours = Math.floor(seconds / 3600) % 24;
        const minutes = Math.floor(seconds / 60) % 60;
        const secs = seconds % 60;

        setText(
            ["age-counter"],
            `${days} Days ${hours} Hours ` +
            `${minutes} Minutes ${secs} Seconds`
        );

        let nextBirthday = new Date(
            `${year}-08-16T00:00:00+06:00`
        );

        if (now >= nextBirthday) {
            nextBirthday = new Date(
                `${year + 1}-08-16T00:00:00+06:00`
            );
        }

        const remaining = Math.max(
            0,
            Math.floor((nextBirthday - now) / 1000)
        );

        const d = Math.floor(remaining / 86400);
        const h = Math.floor(remaining / 3600) % 24;
        const m = Math.floor(remaining / 60) % 60;
        const s = remaining % 60;

        setText(
            ["countdown", "birthday-countdown"],
            `${d}d ${h}h ${m}m ${s}s`
        );
    }

    // Dark and light mode
    function toggleTheme() {
        const light = document.body.classList.toggle(
            "light-mode"
        );

        try {
            localStorage.setItem(
                "emtiaz-theme",
                light ? "light" : "dark"
            );
        } catch (error) {
            console.log("Theme storage unavailable");
        }
    }

    try {
        if (localStorage.getItem("emtiaz-theme") === "light") {
            document.body.classList.add("light-mode");
        }
    } catch (error) {
        console.log("Theme storage unavailable");
    }

    window.toggleTheme = toggleTheme;
    window.toggleMode = toggleTheme;
    window.toggleDarkMode = toggleTheme;

    const themeButtons = document.querySelectorAll(
        "#theme-toggle, #themeToggle, #darkModeToggle"
    );

    themeButtons.forEach(button => {
        if (!button.hasAttribute("onclick")) {
            button.addEventListener("click", toggleTheme);
        }
    });

    // Voice system
    function speak(text, voiceType = "female") {
        if (!("speechSynthesis" in window)) return;

        window.speechSynthesis.cancel();

        const message = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();

        const englishVoices = voices.filter(
            voice => voice.lang.startsWith("en")
        );

        if (englishVoices.length) {
            message.voice = voiceType === "male"
                ? englishVoices[0]
                : englishVoices[englishVoices.length - 1];
        }

        message.lang = "en-US";
        message.rate = 0.9;
        message.pitch = voiceType === "male" ? 0.8 : 1.2;

        window.speechSynthesis.speak(message);
    }

    window.speak = speak;

    window.maleVoice = function () {
        speak("Welcome to Emtiaz Official.", "male");
    };

    window.femaleVoice = function () {
        speak("Welcome to Emtiaz Official.", "female");
    };

    window.speakMale = window.maleVoice;
    window.speakFemale = window.femaleVoice;

    // Smooth navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.getElementById(
                link.getAttribute("href").slice(1)
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Start
    function updateAll() {
        updateClock();
        updateAge();
    }

    updateAll();
    setInterval(updateAll, 1000);
});
