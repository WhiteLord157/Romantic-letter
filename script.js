// Настрой ответы и текст письма под вас двоих
const CONFIG = {
  // Допустимые ответы (проверка без учёта регистра и лишних пробелов)
  placeAnswers: ["discord", "дискорд"],
  dateAnswers: ["27.11.2026", "27.11", "27 ноября"],

  letterDate: "Тёплый вечер для нас",
  greeting: "Любимая,",
  paragraphs: [
    "Иногда среди обычных дней хочется остановиться и просто сказать тебе, как много ты для меня значишь.",
    "С того самого момента, как мы встретились, рядом с тобой даже самый тихий вечер становится особенным. Мне нравится твоя улыбка, то, как ты смотришь на мир, и как с тобой легко быть собой.",
    "Спасибо тебе за тепло, нежность и за все наши маленькие моменты, которые хочется беречь. Пусть это письмо напоминает тебе, как сильно я тебя ценю."
  ],
  signature: "С любовью, твой котик ❤️"
};

const gateSection = document.getElementById("gate-section");
const envelopeSection = document.getElementById("envelope-section");
const letterSection = document.getElementById("letter-section");
const unlockForm = document.getElementById("unlock-form");
const placeInput = document.getElementById("place-input");
const dateInput = document.getElementById("date-input");
const errorMsg = document.getElementById("error-msg");
const envelope = document.getElementById("envelope");
const replayBtn = document.getElementById("replay-btn");

function normalize(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function matchesAny(input, validList) {
  const clean = normalize(input);
  return validList.some((item) => clean.includes(normalize(item)));
}

unlockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const placeOk = matchesAny(placeInput.value, CONFIG.placeAnswers);
  const dateOk = matchesAny(dateInput.value, CONFIG.dateAnswers);

  if (!placeOk || !dateOk) {
    errorMsg.textContent = "Почти! Попробуй вспомнить точнее ✨";
    return;
  }

  errorMsg.textContent = "";
  gateSection.classList.remove("active");
  setTimeout(() => {
    envelopeSection.classList.add("active");
  }, 250);
});

function openEnvelope() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  launchHeartFirework();

  setTimeout(() => {
    envelopeSection.classList.add("fading");
  }, 850);

  setTimeout(() => {
    envelopeSection.classList.remove("active", "fading");
    renderLetter();
    letterSection.classList.add("active");
  }, 1400);
}

envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openEnvelope();
  }
});

replayBtn.addEventListener("click", () => {
  letterSection.classList.remove("active");
  envelope.classList.remove("open");
  setTimeout(() => {
    envelopeSection.classList.add("active");
  }, 250);
});

function renderLetter() {
  document.getElementById("letter-date").textContent = CONFIG.letterDate;
  document.getElementById("letter-greeting").textContent = CONFIG.greeting;
  document.getElementById("letter-signature").textContent = CONFIG.signature;

  const body = document.getElementById("letter-body");
  body.innerHTML = "";
  CONFIG.paragraphs.forEach((text, index) => {
    const p = document.createElement("p");
    p.textContent = text;
    p.style.animationDelay = `${0.55 + index * 0.45}s`;
    body.appendChild(p);
  });
}

// Лёгкие светлячки на фоне
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let petals = [];

function launchHeartFirework() {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const count = 64;
  const colors = ["#e0536f", "#c93b5b", "#f28aa0", "#e6b88a", "#a82443"];

  for (let i = 0; i < count; i++) {
    const t = (Math.PI * 2 * i) / count;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    const speed = 0.28 + Math.random() * 0.14;
    petals.push({
      x: cx,
      y: cy,
      vx: hx * speed + (Math.random() - 0.5) * 0.8,
      vy: hy * speed + (Math.random() - 0.5) * 0.8,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      alpha: 1,
      color: colors[i % colors.length]
    });
  }
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.8,
    dx: (Math.random() - 0.5) * 0.25,
    dy: -Math.random() * 0.35 - 0.1,
    alpha: Math.random() * 0.55 + 0.2
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.dx;
    p.y += p.dy;

    if (p.y < -10) {
      p.y = canvas.height + 10;
      p.x = Math.random() * canvas.width;
    }
    if (p.x < -10) p.x = canvas.width + 10;
    if (p.x > canvas.width + 10) p.x = -10;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(230, 184, 138, ${p.alpha})`;
    ctx.fill();
  }

  for (let i = petals.length - 1; i >= 0; i--) {
    const pt = petals[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vy += 0.035;
    pt.vx *= 0.985;
    pt.rot += pt.vRot;
    pt.alpha -= 0.011;

    if (pt.alpha <= 0) {
      petals.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);
    ctx.globalAlpha = pt.alpha;
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, pt.size, pt.size * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();
window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});
