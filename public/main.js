(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // ---- Quote: split into words so each can clear from "smoke" ----
  const quote = document.querySelector("[data-reveal]");
  const words = [];
  if (quote) {
    const text = quote.textContent.trim();
    quote.textContent = "";
    text.split(/\s+/).forEach((word, i, arr) => {
      const span = document.createElement("span");
      span.className = "w";
      span.textContent = word;
      if (/^fire/i.test(word)) span.dataset.fire = "1";
      quote.appendChild(span);
      if (i < arr.length - 1) quote.appendChild(document.createTextNode(" "));
      words.push(span);
    });
  }

  if (reduce) {
    words.forEach(w => w.dataset.fire && w.classList.add("lit-fire"));
  }

  // ---- Scroll-linked effects (hero parallax + quote reveal) ----
  const puffs = [...document.querySelectorAll("[data-speed]")];
  const belief = document.querySelector(".belief");
  const beliefPin = document.querySelector(".belief-pin");

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const vh = window.innerHeight;

      if (y < vh * 1.2) {
        puffs.forEach(el => {
          el.style.transform = `translate3d(0, ${y * parseFloat(el.dataset.speed) * -1}px, 0)`;
        });
      }

      if (belief && words.length) {
        const r = belief.getBoundingClientRect();
        const total = r.height - vh;
        const p = Math.min(1, Math.max(0, -r.top / total));
        beliefPin.style.setProperty("--p", p.toFixed(3));
        // words clear across the first 80% of the pinned scroll
        const span = 0.8 / words.length;
        words.forEach((w, i) => {
          const t = Math.min(1, Math.max(0, (p - i * span) / (span * 3)));
          w.style.setProperty("--t", t.toFixed(3));
          if (w.dataset.fire) w.classList.toggle("lit-fire", t > 0.95);
        });
      }
      ticking = false;
    });
  }

  if (!reduce) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  // ---- Top bar turns solid once past the hero ----
  const bar = document.querySelector(".topbar");
  const hero = document.querySelector(".hero");
  new IntersectionObserver(([e]) => bar.classList.toggle("solid", !e.isIntersecting), { rootMargin: "-60px 0px 0px 0px" }).observe(hero);

  // ---- Story: sticky panel follows the active step ----
  const card = document.querySelector(".panel-card");
  const stat = document.querySelector("[data-panel-stat]");
  const label = document.querySelector("[data-panel-label]");
  const steps = [...document.querySelectorAll(".step")];
  let current = null;

  function activate(step) {
    if (step === current) return;
    current = step;
    steps.forEach(s => s.classList.toggle("active", s === step));
    const fill = (parseFloat(step.dataset.fill) || 0) / 100;
    card.style.setProperty("--fill", fill);
    document.querySelector("[data-panel-fill]").style.setProperty("--fill", fill);
    if (reduce) {
      stat.textContent = step.dataset.stat;
      label.textContent = step.dataset.label;
      return;
    }
    card.classList.add("swap");
    setTimeout(() => {
      stat.textContent = step.dataset.stat;
      label.textContent = step.dataset.label;
      card.classList.remove("swap");
    }, 220);
  }

  if (steps.length && card) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) activate(e.target); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(s => io.observe(s));
    activate(steps[0]);
  }
})();
