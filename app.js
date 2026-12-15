(() => {
  "use strict";

  const STORAGE_KEY = "smriti_21st_config_v5";
  const WHATSAPP_NUMBER = "919234926649";
  const TARGET_MIDNIGHT = new Date("2026-12-15T00:00:00").getTime();

  const DEFAULT_REASONS = [
    "The way your smile instantly fixes my worst day, Smriti.",
    "How you look extra adorable when I call you Hina.",
    "Your Rozy energy — sweet, soft, and impossible not to love.",
    "Every random late-night conversation we never want to end.",
    "The way your eyes light up over the smallest surprises.",
    "How safe and calm everything feels when I'm around you.",
    "Your laugh — honestly my favorite sound on Earth.",
    "The dramatic little faces you make when you're pretending to be mad.",
    "How caring you are toward the people you love.",
    "Every single memory we made leading up to your 21st.",
    "Your taste in music (Ghost hits different because of you).",
    "How effortlessly pretty you look without even trying.",
    "The way you hype me up and believe in me.",
    "Your cute stubbornness that I secretly adore.",
    "Every photo of you that I end up staring at twice.",
    "How you turn ordinary days into moments I remember forever.",
    "Your warmth, kindness, and genuine heart.",
    "The way just hearing your voice changes my mood.",
    "Every future birthday we're going to celebrate together.",
    "Because Dec 15, 2005 gave the world its best person.",
    "Simply because you are you — my Smriti, my Hina, my Rozy ❤️"
  ];

  const DEFAULT_CONFIG = {
    name: "Smriti",
    nick: "Hina",
    signoff: "Always yours ❤️",
    gift: "Dinner Date + A Secret Gift Waiting For You Tonight 🌹✨",
    letter:
      "Happy Birthday, Hinaaaa! ❤️🧿\n\n" +
      "I don't even know where to start, because how do I put almost 6 years of love, memories, emotions and everything we've been through into one message? It honestly feels crazy how time flies. Ek time tha jab humne shayad socha bhi nahi hoga ki hum itna lamba safar saath tay karenge, and here we are, almost 6 years later.\n\n" +
      "We've seen so many versions of each other. We've laughed together, fought over stupid things, had misunderstandings, experienced difficult days, sometimes failed to understand each other, and sometimes things weren't as perfect as we wanted them to be. But through all of it, you've remained someone incredibly special in my life.\n\n" +
      "I know I'm not always the easiest person to deal with. Kabhi kabhi main galti karta hoon, tumhe hurt kar deta hoon, ya woh baatein express nahi kar pata jo mere dil mein hoti hain. But please never think that you aren't important to me. You mean so much more than I can explain in words. I know love isn't just about saying beautiful things, it's also about understanding, patience, efforts and choosing each other even on difficult days. And I want to keep learning that with you.\n\n" +
      "I hope this new year of your life brings you all the happiness you've ever wished for. I hope you achieve everything you've been dreaming about, smile a little more, worry a little less, and find a thousand reasons to be happy. You deserve so much love, peace and beautiful things in life. And whenever life gets difficult, I hope you always remember that you don't have to figure out everything alone.\n\n" +
      "And you know what? I don't just want to celebrate your birthday today. I want to celebrate all the little moments that made you YOU, the person I've grown so attached to over these years. I still want more random conversations, stupid jokes, endless teasing, silly fights, late-night talks, future plans and countless birthdays together.\n\n" +
      "Almost 6 years, Hina. And I still want to make more memories with you. I don't know exactly what the future holds, but I genuinely hope we get to experience so much more of it together.\n\n" +
      "Bas ek hi wish hai, keep that beautiful smile alive, take care of yourself, never stop believing in yourself, and never forget how special you are.\n\n" +
      "Once again, HAPPY BIRTHDAY, MERI HINAAAA! ❤️\n\n" +
      "I love you so much. Here's to us, our past, our present and hopefully a beautiful future together. 🫂❤️",
    reasons: DEFAULT_REASONS,
    photos: [
      { src: "photos/us/mem-11.jpg", caption: "Glowing together ✨" },
      { src: "photos/us/mem-14.jpg", caption: "My favorite pout 😘" },
      { src: "photos/us/mem-03.jpg", caption: "Under cherry blossoms 🌸" },
      { src: "photos/us/mem-15.jpg", caption: "Flowers for my flower 💐" },
      { src: "photos/us/mem-06.jpg", caption: "My queen in red ❤️" },
      { src: "photos/us/mem-02.jpg", caption: "Always holding hands 🤍" },
      { src: "photos/us/mem-17.jpg", caption: "Peaceful sunset & you 🌾" },
      { src: "photos/us/mem-22.jpg", caption: "Reaching for blossoms 🌸" },
      { src: "photos/us/mem-04.jpg", caption: "My favorite melody 🎸" },
      { src: "photos/us/sketch-ref.jpg", caption: "The muse behind the sketch 🎧" },
      { src: "photos/us/mem-18.jpg", caption: "Royal lehenga vibes 👑" },
      { src: "photos/us/mem-23.jpg", caption: "Too cute in white 🤍" },
      { src: "photos/us/mem-05.jpg", caption: "Store mirror memories 🛍️" },
      { src: "photos/us/mem-08.jpg", caption: "Wrapped in your arms 🫂" },
      { src: "photos/us/mem-07.jpg", caption: "Matching vibes 🖤" },
      { src: "photos/us/mem-16.jpg", caption: "Anime protagonist energy 🖤❤️" },
      { src: "photos/us/mem-10.jpg", caption: "Every step with you 🌿" },
      { src: "photos/us/mem-01.jpg", caption: "Sleepy cutie + kitty 🐱" },
      { src: "photos/us/mem-09.jpg", caption: "Pretty in blue 💙" },
      { src: "photos/us/mem-19.jpg", caption: "Aquarium explorer 🐠" },
      { src: "photos/us/mem-20.jpg", caption: "Museum adventures 🕊️" },
      { src: "photos/us/mem-21.jpg", caption: "Chaotic peace sign ✌️😂" },
      { src: "photos/us/mem-13.jpg", caption: "Walks I never forget 🌼" },
      { src: "photos/us/mem-12.jpg", caption: "Almost 6 years & forever 🌹" }
    ]
  };

  let config = loadConfig();
  let isPlaying = false;
  let localAudioReady = false;
  let candlesBlown = false;
  let unlockedReasons = new Set();
  let micStream = null;
  let micRaf = null;

  const $ = (id) => document.getElementById(id);

  function loadConfig() {
    let base = structuredClone(DEFAULT_CONFIG);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) base = { ...base, ...JSON.parse(saved) };
    } catch {
      // Ignore storage errors
    }
    if (window.location.hash.startsWith("#gift=")) {
      try {
        const encoded = window.location.hash.slice(6);
        const decoded = JSON.parse(decodeURIComponent(escape(atob(encoded))));
        base = { ...base, ...decoded };
      } catch {
        // Fallback silently
      }
    }
    return base;
  }

  function saveConfig(next) {
    config = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota exceeded
    }
  }

  // --- Smooth 60fps 3D Tilt & Specular Glare ---
  function attachTilt3D(el, maxTilt = 8, baseRotateDeg = 0) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function animate() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      const rotStr = baseRotateDeg ? ` rotate(${baseRotateDeg}deg)` : "";
      el.style.transform = `perspective(1000px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)${rotStr}`;
      if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    function updatePointer(clientX, clientY) {
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      targetY = (px - 0.5) * maxTilt * 2;
      targetX = (0.5 - py) * maxTilt * 2;
      el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
      if (!rafId) rafId = requestAnimationFrame(animate);
    }

    function resetTilt() {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(animate);
    }

    el.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse" || e.buttons > 0) {
        updatePointer(e.clientX, e.clientY);
      }
    });
    el.addEventListener("pointerleave", resetTilt);
    el.addEventListener("pointerup", resetTilt);
  }

  function init3DTilt() {
    document.querySelectorAll(".tilt-3d").forEach((el) => {
      const maxTilt = Number(el.dataset.tilt) || 7;
      attachTilt3D(el, maxTilt);
    });
  }

  // --- Interactive Cute Anime Chibi Mascots ---
  function initAnimeChibis() {
    const quotes = {
      hero: [
        "Happy 21st, Smriti! 🎂",
        "Hina, you're glowing ✨",
        "Born 15·12·2005 🌹",
        "Tap to enter your surprise!"
      ],
      music: [
        "Listening to Ghost 🎧",
        "Justin Bieber for Rozy 💜",
        "Vibe check: 1000/10 ✨",
        "Tap ▶ to spin the vinyl!"
      ],
      love: [
        "Open the letter, Rozy! 💌",
        "Scratch the gold ticket 🎁",
        "21 & deeply loved ❤️",
        "Made just for Smriti ✨"
      ]
    };

    document.querySelectorAll(".anime-figure-wrap").forEach((wrap) => {
      const key = wrap.dataset.chibi || "hero";
      const bubble = wrap.querySelector(".chibi-bubble");
      const list = quotes[key] || quotes.hero;
      let idx = 0;
      let hideTimer = null;

      wrap.addEventListener("click", (e) => {
        e.stopPropagation();
        idx = (idx + 1) % list.length;
        if (bubble) bubble.textContent = list[idx];
        wrap.classList.add("show-bubble");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => wrap.classList.remove("show-bubble"), 2400);
      });
    });
  }

  // --- 3D Parallax Starfield & Floating Rose Petals ---
  function initStarfield() {
    const canvas = $("starfield-canvas");
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];
    let petals = [];
    let pointerX = 0;
    let pointerY = 0;

    window.addEventListener("pointermove", (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 18;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 18;
    });

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(48, Math.floor((canvas.width * canvas.height) / 26000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1.4 + 0.3,
        r: Math.random() * 1.6 + 0.4,
        a: Math.random() * 0.7 + 0.2,
        speed: (Math.random() - 0.5) * 0.015
      }));

      petals = Array.from({ length: 8 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 4 + Math.random() * 5,
        vy: 0.3 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        rot: Math.random() * Math.PI * 2
      }));
    }

    let skipFrame = false;
    function draw() {
      skipFrame = !skipFrame;
      if (skipFrame) {
        if (!reduced) requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        s.a += s.speed;
        if (s.a > 0.95 || s.a < 0.15) s.speed *= -1;
        const sx = s.x + pointerX * s.z;
        const sy = s.y + pointerY * s.z;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 232, 240, ${s.a.toFixed(2)})`;
        ctx.fill();
      }

      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.25;
        p.rot += 0.012;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = "rgba(255, 130, 174, 0.22)";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!reduced) requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  // --- Confetti Burst ---
  function launchConfetti(count = 110) {
    const canvas = $("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = ["#ff6b9d", "#f7d49c", "#f3a6c0", "#c4b5fd", "#fff5eb"];
    const pieces = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4.5,
      vy: 2.5 + Math.random() * 4.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.rot += p.vRot;
        if (p.y < canvas.height + 40) active = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (active && frame < 240) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // --- Audio (Justin Bieber - Ghost) ---
  function initAudio() {
    const audio = $("ghost-audio");
    const vinylDisc = $("vinyl-disc");
    const playBtn = $("vinyl-play-btn");
    const topBtn = $("music-toggle-btn");
    const statusText = $("audio-status-text");
    const spotifyFallback = $("spotify-fallback");
    const musicChibi = document.querySelector(".hero-chibi");

    const markMissing = () => {
      localAudioReady = false;
      spotifyFallback.classList.remove("hidden");
      statusText.textContent = "Use Spotify player below or upload ghost.mp3 in Customize";
    };

    const markReady = () => {
      localAudioReady = true;
      spotifyFallback.classList.add("hidden");
    };

    audio.addEventListener("canplay", markReady);
    audio.addEventListener("error", markMissing);
    if (audio.error) markMissing();
    else if (audio.readyState >= 3) markReady();

    function syncAudioUI() {
      vinylDisc.classList.toggle("spinning", isPlaying);
      if (musicChibi) musicChibi.classList.toggle("bopping", isPlaying);
      const eq = $("eq-bars");
      if (eq) eq.classList.toggle("playing", isPlaying);
      playBtn.textContent = isPlaying ? "❚❚" : "▶";
      $("music-icon").textContent = isPlaying ? "🔊" : "🎵";
      statusText.textContent = isPlaying
        ? "Now playing: Ghost — Justin Bieber 🌹"
        : localAudioReady
          ? "Paused • Tap ▶ to play Ghost"
          : "Tap Spotify below or add ghost.mp3";
    }

    async function toggleAudio(forcePlay = false) {
      if (!localAudioReady && !audio.src.startsWith("blob:")) {
        spotifyFallback.classList.remove("hidden");
        syncAudioUI();
        return;
      }
      if (forcePlay || !isPlaying) {
        try {
          await audio.play();
          isPlaying = true;
        } catch {
          isPlaying = false;
        }
      } else {
        audio.pause();
        isPlaying = false;
      }
      syncAudioUI();
    }

    playBtn.addEventListener("click", () => toggleAudio(false));
    topBtn.addEventListener("click", () => toggleAudio(false));

    return { toggleAudio, syncAudioUI };
  }

  // --- Gate & Countdown ---
  function initGate(audioCtrl) {
    const gate = $("gate-screen");
    const main = $("main-experience");
    const enterBtn = $("enter-btn");
    const cdLabel = $("countdown-label");
    const cdGrid = $("countdown-grid");

    function updateClock() {
      const diff = TARGET_MIDNIGHT - Date.now();
      if (diff <= 0) {
        cdLabel.textContent = "It's December 15 — Happy 21st Birthday! 🎂";
        cdGrid.classList.add("hidden");
        enterBtn.textContent = "✨ Open Your 21st Birthday Surprise";
        return;
      }
      const hrs = Math.floor(diff / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      $("cd-hours").textContent = String(hrs).padStart(2, "0");
      $("cd-mins").textContent = String(mins).padStart(2, "0");
      $("cd-secs").textContent = String(secs).padStart(2, "0");
    }

    updateClock();
    const timer = setInterval(updateClock, 1000);

    enterBtn.addEventListener("click", () => {
      clearInterval(timer);
      document.querySelectorAll(".gate-circle-video").forEach((v) => v.pause());
      gate.classList.add("hidden");
      main.classList.remove("hidden");
      launchConfetti(120);
      initScrollReveal();
      initScratchCard();
    });
  }

  function initScrollReveal() {
    const cards = document.querySelectorAll(".reveal-on-scroll");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((c) => obs.observe(c));
  }

  // --- Stage 1: Cute Meter Gate ---
  function initClearance() {
    const slider = $("beauty-slider");
    const readout = $("beauty-readout");
    const yesBtn = $("accept-spoil-btn");
    const noBtn = $("dodge-no-btn");
    const arena = $("dodge-arena");
    const feedback = $("clearance-feedback");
    const unlockedWrap = $("unlocked-stages");
    let dodgeCount = 0;
    let unlocked = false;

    slider.addEventListener("input", () => {
      const val = Number(slider.value);
      yesBtn.textContent = `${val}% Cute 💖`;
      if (val < 75) {
        readout.textContent = `${val}% — Not working! Move more 😜`;
        feedback.textContent = `${val}% is not working — slide more, more, Hina!`;
      } else if (val < 90) {
        readout.textContent = `${val}% — Still not working! More ✨`;
        feedback.textContent = `${val}% is not working either — push it more, Rozy!`;
      } else if (val < 100) {
        readout.textContent = `${val}% — Almost! More, more 😏`;
        feedback.textContent = `So close! ${val}% is not working — hit 100%!`;
      } else {
        readout.textContent = `100% — Maximum Cutie 💖`;
        feedback.textContent = "100% reached! Now tap 100% Cute 💖 to start!";
      }
    });

    function moveNoButton() {
      if (unlocked) return;
      dodgeCount += 1;
      const maxX = Math.max(60, arena.clientWidth - noBtn.offsetWidth - 16);
      const x = Math.floor(Math.random() * maxX) - maxX / 2.6;
      const y = Math.floor(Math.random() * 88) - 44;
      noBtn.style.transform = `translate(${x}px, ${y}px)`;

      const btnLabels = [
        "Nice try Rozy 😂",
        "Wrong choice Hina 🏃‍♀️",
        "Can't catch me 😜",
        "Still 100% tho 💅",
        "Button disabled 😌",
        "Just tap 100% 💖"
      ];
      const lines = [
        "Nice try, Rozy 😏 that button doesn't work!",
        "Nope, Hina — invalid choice!",
        "Boyfriend policy denies 'I'm not cute' 😌",
        "System locked: only 100% Cute 💖 goes next!"
      ];
      noBtn.textContent = btnLabels[dodgeCount % btnLabels.length];
      feedback.textContent = lines[dodgeCount % lines.length];
    }

    noBtn.addEventListener("mouseenter", moveNoButton);
    noBtn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      moveNoButton();
    }, { passive: false });
    noBtn.addEventListener("click", moveNoButton);

    yesBtn.addEventListener("click", () => {
      const val = Number(slider.value);
      if (val < 100) {
        feedback.textContent = `Nope! ${val}% is not working — slide more, more to 100% 😜`;
        yesBtn.classList.remove("btn-shake");
        void yesBtn.offsetWidth;
        yesBtn.classList.add("btn-shake");
        return;
      }

      readout.textContent = "100% (Maximum Cutie 💖)";
      feedback.textContent = "100% Confirmed! Unlocking your 21st surprise, Rozy 💖✨";
      if (!unlocked) {
        unlocked = true;
        noBtn.classList.add("hidden");
        unlockedWrap.classList.remove("hidden");
        initScrollReveal();
        initScratchCard();
        launchConfetti(100);
        setTimeout(() => {
          $("stage-cake").scrollIntoView({ behavior: "smooth", block: "start" });
        }, 350);
      }
    });
  }

  // --- Stage 2: 3D Cake & 21 Candles ---
  function initCake() {
    const arc = $("candles-arc");
    const cakeStage = $("cake-stage");
    const cake = $("cake-21");
    const lightBtn = $("light-cake-btn");
    const micBtn = $("mic-blow-btn");
    const tapBtn = $("tap-blow-btn");
    const relightBtn = $("relight-btn");
    const status = $("mic-status");
    let candlesLit = false;

    attachTilt3D(cake, 16);
    cakeStage.addEventListener("pointermove", (e) => {
      const rect = cakeStage.getBoundingClientRect();
      const rx = (0.5 - (e.clientY - rect.top) / rect.height) * 20;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 28;
      cake.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    });
    cakeStage.addEventListener("pointerleave", () => {
      cake.style.transform = "rotateX(0deg) rotateY(0deg)";
    });

    arc.innerHTML = "";
    for (let i = 0; i < 21; i++) {
      const stick = document.createElement("div");
      stick.className = "candle-stick unlit";
      const flame = document.createElement("div");
      flame.className = "candle-flame";
      stick.appendChild(flame);
      arc.appendChild(stick);
    }

    lightBtn.addEventListener("click", () => {
      if (candlesLit) return;
      candlesLit = true;
      candlesBlown = false;
      lightBtn.classList.add("hidden");
      status.textContent = "Lighting your 21 candles... 🔥✨";
      document.querySelectorAll(".candle-stick").forEach((c, idx) => {
        setTimeout(() => {
          c.classList.remove("unlit", "blown");
        }, idx * 45);
      });
      setTimeout(() => {
        micBtn.classList.remove("hidden");
        tapBtn.classList.remove("hidden");
        status.textContent = "All 21 candles lit! Now make a wish & blow them out 🎂💨";
      }, 980);
    });

    function stopMic() {
      if (micRaf) cancelAnimationFrame(micRaf);
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
    }

    function blowOutCandles() {
      if (candlesBlown) return;
      candlesBlown = true;
      stopMic();
      document.querySelectorAll(".candle-stick").forEach((c, idx) => {
        setTimeout(() => c.classList.add("blown"), idx * 25);
      });
      status.textContent = "Make a wish... ✨";
      relightBtn.classList.remove("hidden");

      const smoke = $("smoke-overlay");
      if (smoke) {
        smoke.classList.remove("hidden");
        setTimeout(() => smoke.classList.add("hidden"), 2150);
      }

      setTimeout(() => {
        status.textContent = "Wish locked in for 21! Happy Birthday, Smriti 🎂✨";
        launchConfetti(140);
        const afterCake = $("after-cake-stages");
        if (afterCake.classList.contains("hidden")) {
          afterCake.classList.remove("hidden");
          initScrollReveal();
          initScratchCard();
          setTimeout(() => {
            $("stage-reasons").scrollIntoView({ behavior: "smooth", block: "start" });
          }, 300);
        }
      }, 2000);
    }

    tapBtn.addEventListener("click", blowOutCandles);

    relightBtn.addEventListener("click", () => {
      candlesBlown = false;
      candlesLit = true;
      document.querySelectorAll(".candle-stick").forEach((c) => c.classList.remove("blown", "unlit"));
      relightBtn.classList.add("hidden");
      status.textContent = "All 21 candles lit again ✨";
    });

    micBtn.addEventListener("click", async () => {
      if (candlesBlown) return;
      if (!navigator.mediaDevices?.getUserMedia) {
        status.textContent = "Mic not supported here — use Tap to Blow Candles!";
        return;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioCtx.createMediaStreamSource(micStream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        status.textContent = "Listening... blow gently into your mic 💨";

        const detect = () => {
          analyser.getByteFrequencyData(data);
          const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
          if (avg > 42) {
            blowOutCandles();
            return;
          }
          micRaf = requestAnimationFrame(detect);
        };
        detect();
      } catch {
        status.textContent = "Mic permission declined — tap 'Tap to Blow Candles' instead!";
      }
    });
  }

  // --- Stage 3: 21 3D Flip Cards ---
  function renderReasons() {
    const grid = $("reasons-grid");
    const progEl = $("reasons-progress");
    const reasons = config.reasons.slice(0, 21);

    grid.innerHTML = "";
    reasons.forEach((reason, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "flip-card";
      if (unlockedReasons.has(idx)) card.classList.add("is-flipped");

      const inner = document.createElement("div");
      inner.className = "flip-card-inner";

      const cardPhotos = [
        "photos/27061.jpg",
        "photos/27063.jpg",
        "photos/27064.jpg",
        "photos/27065.jpg",
        "photos/27068.jpg",
        "photos/27235.jpg",
        "photos/27615.jpg",
        "photos/28352.jpg",
        "photos/28620.jpg",
        "photos/28623.png",
        "photos/28639.png",
        "photos/28640.png",
        "photos/28760.jpg",
        "photos/thumbbig-1314559.webp",
        "photos/thumbbig-1317019.webp",
        "photos/thumbbig-1335130.webp",
        "photos/thumbbig-1339445.webp",
        "photos/thumbbig-1349016.webp",
        "photos/thumbbig-1357202.webp",
        "photos/thumbbig-1365621.webp",
        "photos/thumbbig-1405220.webp"
      ];
      const front = document.createElement("div");
      front.className = "flip-face flip-front";
      front.innerHTML = `
        <img src="${cardPhotos[idx % cardPhotos.length]}" alt="" class="flip-card-photo" loading="lazy" />
        <span class="flip-front-tap">Tap to flip ✨</span>
      `;

      const back = document.createElement("div");
      back.className = "flip-face flip-back";
      back.textContent = reason;

      inner.append(front, back);
      card.appendChild(inner);

      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        if (flipped) unlockedReasons.add(idx);
        else unlockedReasons.delete(idx);
        progEl.textContent = `${unlockedReasons.size} / ${reasons.length} flipped`;
        if (unlockedReasons.size === reasons.length) launchConfetti(90);
      });

      grid.appendChild(card);
    });

    $("reveal-all-reasons-btn").onclick = () => {
      document.querySelectorAll(".flip-card").forEach((card, idx) => {
        setTimeout(() => card.classList.add("is-flipped"), idx * 35);
        unlockedReasons.add(idx);
      });
      progEl.textContent = `${reasons.length} / ${reasons.length} flipped ✨`;
      launchConfetti(90);
    };
  }

  // --- Stage 4: Tree of Memories ---
  function openLightbox(src, caption) {
    const dlg = $("photo-lightbox");
    if (!dlg) return;
    $("lightbox-img").src = src;
    $("lightbox-img").alt = caption || "Memory";
    $("lightbox-caption").textContent = caption || "";
    dlg.showModal();
  }

  function initLightbox() {
    const dlg = $("photo-lightbox");
    const closeBtn = $("close-lightbox-btn");
    if (!dlg || !closeBtn) return;
    closeBtn.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  }

  function initSketchSection() {
    const btn = $("toggle-sketch-btn");
    const img = $("sketch-display-img");
    if (!btn || !img) return;
    let showingSketch = true;
    btn.addEventListener("click", () => {
      showingSketch = !showingSketch;
      img.src = showingSketch ? "photos/us/sketch.jpg" : "photos/us/sketch-ref.jpg";
      btn.textContent = showingSketch ? "✨ Compare Original Photo" : "✏️ Back to My Sketch";
    });
    img.addEventListener("click", () => {
      openLightbox(
        img.src,
        showingSketch ? "Hand-drawn pencil sketch for Hina ✏️🖤" : "The original photo I drew from 🎧✨"
      );
    });

    const handholdImg = $("handhold-display-img");
    if (handholdImg) {
      handholdImg.addEventListener("click", () => {
        openLightbox(handholdImg.src, "Right where you belong, Rozy 🤍🫂");
      });
    }

    const creatorImg = $("creator-display-img");
    if (creatorImg) {
      creatorImg.addEventListener("click", () => {
        openLightbox(creatorImg.src, "The Creator (Your Favorite Alien Boyfriend 👽💚)");
      });
    }
  }

  function initPhotoMatchGame() {
    const matchGrid = $("match-grid");
    const pairsEl = $("match-pairs");
    const movesEl = $("match-moves");
    const matchStatus = $("match-status");
    const restartBtn = $("restart-match-btn");
    const waMatchBtn = $("wa-match-score-btn");
    if (!matchGrid) return;

    const pairPhotos = [
      "photos/us/mem-14.jpg",
      "photos/us/mem-15.jpg",
      "photos/us/mem-11.jpg",
      "photos/us/mem-03.jpg",
      "photos/us/mem-17.jpg",
      "photos/us/mem-23.jpg"
    ];
    let firstCard = null;
    let lockBoard = false;
    let matchedPairs = 0;
    let moves = 0;

    function buildMatchBoard() {
      firstCard = null;
      lockBoard = false;
      matchedPairs = 0;
      moves = 0;
      pairsEl.textContent = "0 / 6";
      movesEl.textContent = "0";
      matchStatus.textContent = "";
      waMatchBtn.classList.add("hidden");

      const deck = [...pairPhotos, ...pairPhotos].sort(() => Math.random() - 0.5);
      matchGrid.innerHTML = "";

      deck.forEach((src) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "match-card";
        card.dataset.src = src;
        card.innerHTML = `
          <div class="match-inner">
            <div class="match-face match-back">💜</div>
            <div class="match-face match-front"><img src="${src}" alt="Memory pair" loading="lazy" /></div>
          </div>
        `;

        card.addEventListener("click", () => {
          if (lockBoard || card === firstCard || card.classList.contains("is-matched")) return;
          card.classList.add("is-open");

          if (!firstCard) {
            firstCard = card;
            return;
          }

          moves += 1;
          movesEl.textContent = String(moves);

          if (firstCard.dataset.src === card.dataset.src) {
            firstCard.classList.add("is-matched");
            card.classList.add("is-matched");
            matchedPairs += 1;
            pairsEl.textContent = `${matchedPairs} / 6`;
            firstCard = null;
            if (matchedPairs === 6) {
              matchStatus.textContent = `You matched all 6 pairs in ${moves} moves! 🏆✨`;
              waMatchBtn.classList.remove("hidden");
              launchConfetti(110);
            }
          } else {
            lockBoard = true;
            const prev = firstCard;
            setTimeout(() => {
              prev.classList.remove("is-open");
              card.classList.remove("is-open");
              firstCard = null;
              lockBoard = false;
            }, 680);
          }
        });

        matchGrid.appendChild(card);
      });
    }

    buildMatchBoard();
    restartBtn.addEventListener("click", buildMatchBoard);
    waMatchBtn.addEventListener("click", () => {
      openWhatsApp(`I won our Photo Memory Match game in ${moves} moves on my 21st Birthday site! 🃏🏆 — Rozy`);
    });
  }

  function spawnButterflies(clientX, clientY, count = 3) {
    const icons = ["🦋", "✨", "💜", "🦋"];
    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      b.className = "butterfly-spark";
      b.textContent = icons[i % icons.length];
      b.style.left = `${clientX + (Math.random() - 0.5) * 34}px`;
      b.style.top = `${clientY + (Math.random() - 0.5) * 20}px`;
      b.style.setProperty("--bx", `${Math.round((Math.random() - 0.5) * 90)}px`);
      document.body.appendChild(b);
      b.addEventListener("animationend", () => b.remove());
    }
  }

  function renderPolaroids() {
    const tree = $("polaroid-grid");
    tree.innerHTML = "";
    const tilts = [-2.5, 2, -1.8, 2.2, -1.5, 1.8];
    const fallbackIcons = ["✨", "🌹", "🎂", "🎧"];
    const tierSizes = [1, 2, 3, 4, 5, 6, 3];
    let cursor = 0;
    let tierIdx = 0;

    // Add 4 interactive ambient butterflies fluttering around the Memory Tree
    const spots = [
      { top: "6%", left: "12%" },
      { top: "24%", right: "10%" },
      { top: "55%", left: "8%" },
      { top: "78%", right: "12%" }
    ];
    spots.forEach((pos, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ambient-butterfly";
      b.textContent = "🦋";
      b.title = "Tap butterfly!";
      b.style.animationDelay = `${i * 0.7}s`;
      if (pos.top) b.style.top = pos.top;
      if (pos.left) b.style.left = pos.left;
      if (pos.right) b.style.right = pos.right;
      b.addEventListener("click", (e) => {
        spawnButterflies(e.clientX, e.clientY, 5);
      });
      tree.appendChild(b);
    });

    while (cursor < config.photos.length) {
      const count = tierSizes[tierIdx] || 3;
      const slice = config.photos.slice(cursor, cursor + count);
      cursor += count;
      tierIdx += 1;

      const row = document.createElement("div");
      row.className = "tree-tier";

      slice.forEach((item, offset) => {
        const idx = cursor - slice.length + offset;
        const card = document.createElement("div");
        card.className = "polaroid-card tree-leaf";
        card.style.setProperty("--tilt", "0deg");

        const frame = document.createElement("div");
        frame.className = "polaroid-frame";
        if (item.src) {
          const img = document.createElement("img");
          img.src = item.src;
          img.alt = item.caption || "Memory photo";
          img.loading = "lazy";
          frame.appendChild(img);
        } else {
          frame.textContent = fallbackIcons[idx % fallbackIcons.length];
        }

        const cap = document.createElement("p");
        cap.className = "polaroid-caption";
        cap.textContent = item.caption || "Favorite moment";

        card.append(frame, cap);

        card.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "mouse") spawnButterflies(e.clientX, e.clientY, 2);
        });
        card.addEventListener("click", (e) => {
          spawnButterflies(e.clientX, e.clientY, 4);
          if (item.src) openLightbox(item.src, cap.textContent);
        });
        row.appendChild(card);
      });

      tree.appendChild(row);
    }
  }

  function initPhotoUpload() {
    const input = $("quick-photo-input");
    if (!input) return;
    input.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []).slice(0, 8);
      if (!files.length) return;
      const newPhotos = [];
      let done = 0;

      files.forEach((file, idx) => {
        const reader = new FileReader();
        reader.onload = () => {
          newPhotos[idx] = {
            src: reader.result,
            caption: config.photos[idx]?.caption || `Smriti & Us #${idx + 1} ❤️`
          };
          done += 1;
          if (done === files.length) {
            config.photos = newPhotos;
            saveConfig(config);
            renderPolaroids();
            launchConfetti(60);
          }
        };
        reader.readAsDataURL(file);
      });
    });
  }

  // --- Birthday Wish Video (First Stage + Skip/Continue) ---
  function initOurVideo(audioCtrl) {
    const video = $("our-video-player");
    const placeholder = $("our-video-placeholder");
    const input = $("our-video-input");
    const uploadRow = $("video-upload-row");
    const skipBtn = $("skip-video-btn");
    const afterVideo = $("after-video-stages");
    let revealed = false;

    const params = new URLSearchParams(window.location.search);
    if (params.get("gift") === "1" || window.location.hash.startsWith("#gift=")) {
      uploadRow.classList.add("hidden");
    }

    const showPlaceholder = () => {
      video.classList.add("hidden");
      placeholder.classList.remove("hidden");
    };

    const showVideo = () => {
      placeholder.classList.add("hidden");
      video.classList.remove("hidden");
    };

    function proceedAfterVideo() {
      if (!video.paused) video.pause();
      if (!revealed) {
        revealed = true;
        afterVideo.classList.remove("hidden");
        document.querySelectorAll(".hero-bg-video").forEach((v) => {
          v.muted = true;
          v.play().catch(() => {});
        });
        initScrollReveal();
        audioCtrl.toggleAudio(true);
        launchConfetti(80);
      }
      skipBtn.textContent = "✨ Replay or Scroll Down ↓";
      setTimeout(() => {
        $("hero-card").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }

    video.addEventListener("error", showPlaceholder);
    video.addEventListener("loadedmetadata", showVideo);
    if (video.error) showPlaceholder();

    video.addEventListener("play", () => {
      if (isPlaying) audioCtrl.toggleAudio(false);
    });
    video.addEventListener("ended", proceedAfterVideo);
    skipBtn.addEventListener("click", proceedAfterVideo);

    input.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      video.src = URL.createObjectURL(file);
      showVideo();
      video.play().catch(() => {});
    });
  }

  // --- Stage 5: 3D Envelope & Scratch Card ---
  function initEnvelope() {
    const btn = $("envelope-btn");
    const paper = $("letter-paper");
    btn.addEventListener("click", () => {
      const opening = paper.classList.contains("hidden");
      btn.classList.toggle("is-open", opening);
      paper.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(opening));
      if (opening) launchConfetti(70);
    });
  }

  function initScratchCard() {
    const canvas = $("scratch-canvas");
    const resetBtn = $("reset-scratch-btn");
    const waTicketBtn = $("whatsapp-ticket-btn");
    const ctx = canvas.getContext("2d");
    let scratching = false;
    let revealed = false;

    function updateTicketLink() {
      const msg = `Hey! I just scratched my 21st Birthday VIP Ticket 🎁✨\nRevealed: "${config.gift}"\nClaiming this tonight! ❤️ — ${config.name}`;
      waTicketBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    function paintFoil() {
      revealed = false;
      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#f5b8cc");
      grad.addColorStop(0.5, "#f7d49c");
      grad.addColorStop(1, "#e288aa");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#2b1628";
      ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✨ SCRATCH HERE, SMRITI ✨", canvas.width / 2, canvas.height / 2 + 5);
    }

    function scratchAt(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      if (!revealed) {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0;
        for (let i = 3; i < pixels.length; i += 16) {
          if (pixels[i] < 128) transparent += 1;
        }
        if (transparent / (pixels.length / 16) > 0.48) {
          revealed = true;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          resetBtn.classList.remove("hidden");
          updateTicketLink();
          waTicketBtn.classList.remove("hidden");
          launchConfetti(100);
        }
      }
    }

    paintFoil();

    canvas.addEventListener("pointerdown", (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (scratching) scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => {
      scratching = false;
    });
    resetBtn.addEventListener("click", () => {
      resetBtn.classList.add("hidden");
      waTicketBtn.classList.add("hidden");
      paintFoil();
    });
  }

  // --- Stage 6: Mystery Surprises + WhatsApp ---
  function openWhatsApp(text) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function initSurprises() {
    const grid = $("surprise-grid");
    const status = $("surprise-status");
    const sendBtn = $("send-surprises-wa-btn");
    const wishInput = $("custom-wish-input");

    const boxes = [
      { icon: "🍽️", title: "Romantic Dinner Date" },
      { icon: "🍨", title: "Midnight Dessert / Ice Cream" },
      { icon: "🛍️", title: "Gift / Shopping Pick" },
      { icon: "🎬", title: "Cozy Movie & Cuddles" },
      { icon: "🌹", title: "Secret Rose & Surprise" },
      { icon: "✨", title: "One Free Wish (Anything!)" }
    ];
    const revealed = new Set();
    const selected = new Set();

    grid.innerHTML = "";
    boxes.forEach((box, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "surprise-box";
      btn.innerHTML = `
        <span class="surprise-icon">🎁</span>
        <span class="surprise-title">Mystery Box #${idx + 1}</span>
        <span class="surprise-sub">Tap to reveal</span>
      `;

      btn.addEventListener("click", () => {
        if (!revealed.has(idx)) {
          revealed.add(idx);
          selected.add(idx);
          btn.classList.add("is-revealed", "is-selected");
          btn.innerHTML = `
            <span class="surprise-icon">${box.icon}</span>
            <span class="surprise-title">${box.title}</span>
            <span class="surprise-sub">Selected ✓ (tap to toggle)</span>
          `;
          launchConfetti(50);
        } else {
          const isNowSelected = btn.classList.toggle("is-selected");
          if (isNowSelected) {
            selected.add(idx);
            btn.querySelector(".surprise-sub").textContent = "Selected ✓ (tap to toggle)";
          } else {
            selected.delete(idx);
            btn.querySelector(".surprise-sub").textContent = "Tap to select";
          }
        }
        status.textContent = `${selected.size} surprise${selected.size === 1 ? "" : "s"} picked`;
      });

      grid.appendChild(btn);
    });

    sendBtn.addEventListener("click", () => {
      const picks = Array.from(selected).map((i) => `${boxes[i].icon} ${boxes[i].title}`);
      const wish = wishInput.value.trim();
      if (!picks.length && !wish) {
        status.textContent = "Tap at least one Mystery Box or type your wish first! 🎁";
        return;
      }
      const lines = ["Happy 21st! Here are my birthday picks 🎂💖:"];
      if (picks.length) lines.push(...picks.map((p) => `• ${p}`));
      if (wish) lines.push(`\nMy special wish: "${wish}" ✨`);
      lines.push(`\n— Smriti (Rozy 💜)`);
      openWhatsApp(lines.join("\n"));
    });
  }

  // --- Stage 7: Birthday Mini-Games ---
  function initGames() {
    const tabPop = $("tab-pop-btn");
    const tabMatch = $("tab-match-btn");
    const panelPop = $("panel-pop");
    const panelMatch = $("panel-match");

    tabPop.addEventListener("click", () => {
      tabPop.classList.add("active-tab");
      tabMatch.classList.remove("active-tab");
      panelPop.classList.remove("hidden");
      panelMatch.classList.add("hidden");
    });

    tabMatch.addEventListener("click", () => {
      tabMatch.classList.add("active-tab");
      tabPop.classList.remove("active-tab");
      panelMatch.classList.remove("hidden");
      panelPop.classList.add("hidden");
    });

    // Game 1: Heart Pop (30s)
    const arena = $("pop-arena");
    const overlay = $("pop-overlay");
    const overlayMsg = $("pop-overlay-msg");
    const startBtn = $("start-pop-btn");
    const scoreEl = $("pop-score");
    const timeEl = $("pop-time");
    const bestEl = $("pop-best");
    const waPopBtn = $("wa-pop-score-btn");
    let score = 0;
    let best = 0;
    let timeLeft = 30;
    let spawnTimer = null;
    let clockTimer = null;

    function spawnHeart() {
      const target = document.createElement("button");
      target.type = "button";
      target.className = "pop-target";
      const roll = Math.random();
      const pts = roll > 0.85 ? 3 : roll > 0.55 ? 2 : 1;
      target.textContent = pts === 3 ? "🌟" : pts === 2 ? "🌹" : "💖";
      target.style.left = `${12 + Math.random() * 76}%`;
      target.style.bottom = "-20px";

      target.addEventListener("pointerdown", () => {
        score += pts;
        scoreEl.textContent = String(score);
        target.remove();
      });

      target.addEventListener("animationend", () => target.remove());
      arena.appendChild(target);
    }

    function endPopGame() {
      clearInterval(spawnTimer);
      clearInterval(clockTimer);
      arena.querySelectorAll(".pop-target").forEach((el) => el.remove());
      if (score > best) {
        best = score;
        bestEl.textContent = String(best);
      }
      overlayMsg.textContent = `Time's up! You scored ${score} points 💖`;
      startBtn.textContent = "🔄 Play Again";
      overlay.classList.remove("hidden");
      waPopBtn.classList.remove("hidden");
      if (score >= 15) launchConfetti(90);
    }

    startBtn.addEventListener("click", () => {
      score = 0;
      timeLeft = 30;
      scoreEl.textContent = "0";
      timeEl.textContent = "30";
      overlay.classList.add("hidden");
      waPopBtn.classList.add("hidden");
      spawnTimer = setInterval(spawnHeart, 520);
      clockTimer = setInterval(() => {
        timeLeft -= 1;
        timeEl.textContent = String(timeLeft);
        if (timeLeft <= 0) endPopGame();
      }, 1000);
    });

    waPopBtn.addEventListener("click", () => {
      openWhatsApp(`I just scored ${score} points in Heart Pop on my 21st Birthday site! 💖🎂 — Smriti`);
    });

    // Game 2: Memory Match (6 pairs from photos/)
    const matchGrid = $("match-grid");
    const pairsEl = $("match-pairs");
    const movesEl = $("match-moves");
    const matchStatus = $("match-status");
    const restartBtn = $("restart-match-btn");
    const waMatchBtn = $("wa-match-score-btn");
    const pairPhotos = [
      "photos/27061.jpg",
      "photos/27063.jpg",
      "photos/27064.jpg",
      "photos/27065.jpg",
      "photos/27068.jpg",
      "photos/27235.jpg"
    ];
    let firstCard = null;
    let lockBoard = false;
    let matchedPairs = 0;
    let moves = 0;

    function buildMatchBoard() {
      firstCard = null;
      lockBoard = false;
      matchedPairs = 0;
      moves = 0;
      pairsEl.textContent = "0 / 6";
      movesEl.textContent = "0";
      matchStatus.textContent = "";
      waMatchBtn.classList.add("hidden");

      const deck = [...pairPhotos, ...pairPhotos].sort(() => Math.random() - 0.5);
      matchGrid.innerHTML = "";

      deck.forEach((src) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "match-card";
        card.dataset.src = src;
        card.innerHTML = `
          <div class="match-inner">
            <div class="match-face match-back">💜</div>
            <div class="match-face match-front"><img src="${src}" alt="Memory pair" loading="lazy" /></div>
          </div>
        `;

        card.addEventListener("click", () => {
          if (lockBoard || card === firstCard || card.classList.contains("is-matched")) return;
          card.classList.add("is-open");

          if (!firstCard) {
            firstCard = card;
            return;
          }

          moves += 1;
          movesEl.textContent = String(moves);

          if (firstCard.dataset.src === card.dataset.src) {
            firstCard.classList.add("is-matched");
            card.classList.add("is-matched");
            matchedPairs += 1;
            pairsEl.textContent = `${matchedPairs} / 6`;
            firstCard = null;
            if (matchedPairs === 6) {
              matchStatus.textContent = `You matched all 6 pairs in ${moves} moves! 🏆✨`;
              waMatchBtn.classList.remove("hidden");
              launchConfetti(110);
            }
          } else {
            lockBoard = true;
            const prev = firstCard;
            setTimeout(() => {
              prev.classList.remove("is-open");
              card.classList.remove("is-open");
              firstCard = null;
              lockBoard = false;
            }, 680);
          }
        });

        matchGrid.appendChild(card);
      });
    }

    buildMatchBoard();
    restartBtn.addEventListener("click", buildMatchBoard);
    waMatchBtn.addEventListener("click", () => {
      openWhatsApp(`I won the Memory Match game in ${moves} moves on my 21st Birthday site! 🃏🏆 — Rozy`);
    });
  }

  // --- Studio Customization Modal ---
  function applyConfigToDOM() {
    $("display-name").textContent = config.name;
    $("display-nick").textContent = config.nick;
    $("letter-name").textContent = config.name;
    $("letter-body").textContent = config.letter;
    $("letter-signoff").textContent = config.signoff;
    $("scratch-gift-text").textContent = config.gift;
    renderReasons();
    renderPolaroids();
  }

  function initStudio(audioCtrl) {
    const dialog = $("studio-dialog");
    const openBtn = $("open-studio-btn");
    const closeBtn = $("close-studio-btn");
    const toast = $("copy-toast");

    const params = new URLSearchParams(window.location.search);
    if (params.get("gift") === "1" || window.location.hash.startsWith("#gift=")) {
      openBtn.classList.add("hidden");
    }

    openBtn.addEventListener("click", () => {
      $("cfg-name").value = config.name;
      $("cfg-nick").value = config.nick;
      $("cfg-signoff").value = config.signoff;
      $("cfg-gift").value = config.gift;
      $("cfg-letter").value = config.letter;
      $("cfg-reasons").value = config.reasons.join("\n");
      toast.textContent = "";
      dialog.showModal();
    });

    closeBtn.addEventListener("click", () => dialog.close());

    $("cfg-audio").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const audio = $("ghost-audio");
      audio.src = URL.createObjectURL(file);
      localAudioReady = true;
      $("spotify-fallback").classList.add("hidden");
      $("cfg-audio-hint").textContent = `Loaded "${file.name}" for this session!`;
      audioCtrl.toggleAudio(true);
    });

    $("save-studio-btn").addEventListener("click", () => {
      const reasons = $("cfg-reasons")
        .value.split("\n")
        .map((r) => r.trim())
        .filter(Boolean);

      saveConfig({
        ...config,
        name: $("cfg-name").value.trim() || "Smriti",
        nick: $("cfg-nick").value.trim() || "Hina",
        signoff: $("cfg-signoff").value.trim() || "Always yours ❤️",
        gift: $("cfg-gift").value.trim() || DEFAULT_CONFIG.gift,
        letter: $("cfg-letter").value.trim() || DEFAULT_CONFIG.letter,
        reasons: reasons.length ? reasons : DEFAULT_REASONS
      });
      applyConfigToDOM();
      toast.textContent = "Saved! Your changes are live.";
    });

    $("copy-gift-link-btn").addEventListener("click", async () => {
      const sharePayload = {
        name: $("cfg-name").value.trim() || "Smriti",
        nick: $("cfg-nick").value.trim() || "Hina",
        signoff: $("cfg-signoff").value.trim() || "Always yours ❤️",
        gift: $("cfg-gift").value.trim() || DEFAULT_CONFIG.gift,
        letter: $("cfg-letter").value.trim() || DEFAULT_CONFIG.letter,
        reasons: $("cfg-reasons")
          .value.split("\n")
          .map((r) => r.trim())
          .filter(Boolean)
      };
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(sharePayload))));
      const cleanBase = window.location.href.split(/[?#]/)[0];
      const giftUrl = `${cleanBase}?gift=1#gift=${encoded}`;

      try {
        await navigator.clipboard.writeText(giftUrl);
        toast.textContent = "Clean Gift Link copied! (Customize button is hidden for Smriti)";
      } catch {
        toast.textContent = giftUrl;
      }
    });
  }

  function initScrollPopups() {
    const toast = $("scroll-toast");
    if (!toast) return;
    const messages = {
      "stage-cake": "🔥 Light up all 21 candles first, Hina!",
      "stage-reasons": "✨ 21 little reasons just for you!",
      "stage-photos": "🦋 Tap any photo or butterfly!",
      "stage-sketch": "✏️ Drew this just for you...",
      "stage-handhold": "🤍 My favorite place in the world...",
      "stage-letter": "💌 Break the wax seal, Rozy!",
      "stage-surprises": "🎁 Pick your gifts & WhatsApp me!",
      "stage-creator": "😎 Meet the genius behind this!"
    };
    const shown = new Set();
    let hideTimer = null;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !shown.has(e.target.id) && messages[e.target.id]) {
            shown.add(e.target.id);
            toast.textContent = messages[e.target.id];
            toast.classList.add("show");
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => toast.classList.remove("show"), 2000);
          }
        });
      },
      { threshold: 0.35 }
    );

    Object.keys(messages).forEach((id) => {
      const el = $(id);
      if (el) obs.observe(el);
    });

    const shakeBtn = $("shake-tree-btn");
    const tree = $("polaroid-grid");
    if (shakeBtn && tree) {
      shakeBtn.addEventListener("click", () => {
        tree.classList.remove("shaking");
        void tree.offsetWidth;
        tree.classList.add("shaking");
        const rect = tree.getBoundingClientRect();
        for (let i = 0; i < 4; i++) {
          spawnButterflies(rect.left + rect.width * (0.2 + i * 0.2), rect.top + 140, 3);
        }
      });
    }
  }

  function initSmartVideoPlayback() {
    const bgVideos = document.querySelectorAll(".hero-bg-video, .letter-bg-video");
    if (bgVideos.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const v = e.target;
            v.muted = true;
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
          });
        },
        { threshold: 0.35 }
      );
      bgVideos.forEach((v) => obs.observe(v));
    }

    // Pause the heavy 4K wallpaper video briefly while actively scrolling so laptop scrolling stays 60fps
    const mainBgVideo = document.querySelector(".bg-video");
    if (mainBgVideo) {
      let scrollResumeTimer = null;
      window.addEventListener(
        "scroll",
        () => {
          if (!mainBgVideo.paused) mainBgVideo.pause();
          clearTimeout(scrollResumeTimer);
          scrollResumeTimer = setTimeout(() => {
            mainBgVideo.play().catch(() => {});
          }, 180);
        },
        { passive: true }
      );
    }
    // 2026 Scroll Progress Bar & Ambient Cursor Glow
    const progressEl = $("scroll-progress");
    const glowEl = $("cursor-glow");
    if (progressEl) {
      window.addEventListener(
        "scroll",
        () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
          progressEl.style.width = `${pct.toFixed(1)}%`;
        },
        { passive: true }
      );
    }
    if (glowEl) {
      window.addEventListener(
        "pointermove",
        (e) => {
          glowEl.style.setProperty("--mx", `${e.clientX}px`);
          glowEl.style.setProperty("--my", `${e.clientY}px`);
        },
        { passive: true }
      );
    }
  }

  // --- Boot ---
  initStarfield();
  initSmartVideoPlayback();
  init3DTilt();
  initAnimeChibis();
  const audioCtrl = initAudio();
  applyConfigToDOM();
  initGate(audioCtrl);
  initClearance();
  initCake();
  initPhotoUpload();
  initLightbox();
  initSketchSection();
  initOurVideo(audioCtrl);
  initEnvelope();
  initSurprises();
  initScrollPopups();
  initStudio(audioCtrl);
})();
