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
    "Emtiaz",
    "SumaiyaE"
  ];

  const dhakaDate = () => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());

    return Object.fromEntries(
      parts.map(p => [p.type, p.value])
    );
  };

  const preview =
    new URLSearchParams(location.search)
      .get("newyear") === "preview";

  const d = dhakaDate();

  const isNewYear =
    Number(d.month) === 1 &&
    Number(d.day) === 1 &&
    Number(d.hour) === 0 &&
    Number(d.minute) < 5;

  if (!preview && !isNewYear) return;

  function startNewYear() {
    if (document.getElementById("ny-celebration")) return;

    const overlay = document.createElement("div");
    overlay.id = "ny-celebration";

    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      zIndex: "999999",
      background: "#05091b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      color: "#fff",
      textAlign: "center",
      overflow: "hidden",
      fontFamily: "Arial, sans-serif"
    });

    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none"
    });

    overlay.appendChild(canvas);

    const label = document.createElement("div");
    Object.assign(label.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "clamp(38px, 9vw, 100px)",
      fontWeight: "bold",
      textShadow: "0 0 25px #ffbf00",
      padding: "20px"
    });

    overlay.appendChild(label);

    const close = document.createElement("button");
    close.textContent = "✕";
    close.setAttribute("aria-label", "Close celebration");

    Object.assign(close.style, {
      position: "absolute",
      top: "20px",
      right: "20px",
      zIndex: "3",
      background: "#222",
      color: "#fff",
      border: "1px solid #fff",
      borderRadius: "50%",
      width: "44px",
      height: "44px",
      cursor: "pointer"
    });

    overlay.appendChild(close);
    document.body.appendChild(overlay);

    const ctx = canvas.getContext("2d");
    let particles = [];
    let frame;
    let timer;
    let burstTimer;
    let index = 0;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function burst() {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.6;
      const hue = Math.random() * 360;

      for (let i = 0; i < 55; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 4;

        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          hue
        });
      }
    }

    function draw() {
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(p => p.life > 0);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life -= 0.015;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle =
          `hsla(${p.hue},100%,65%,${p.life})`;
        ctx.fill();
      });

      frame = requestAnimationFrame(draw);
    }

    function showName() {
      if (index < names.length) {
        label.textContent = names[index];

        if (names[index] === "SumaiyaE") {
          label.style.color = "#ff69b4";
          label.style.textShadow = "0 0 30px #ff1493";
        } else {
          label.style.color = "#ffd700";
        }

        burst();
        index++;
        timer = setTimeout(showName, 1700);
      } else {
        label.textContent = "🎉 Happy New Year! 🎉";
        label.style.color = "#ffd700";
        timer = setTimeout(stop, 10000);
      }
    }

    function stop() {
      clearTimeout(timer);
      clearInterval(burstTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      overlay.remove();
    }

    close.addEventListener("click", stop);
    burstTimer = setInterval(burst, 650);
    draw();
    showName();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startNewYear);
  } else {
    startNewYear();
  }
})();
