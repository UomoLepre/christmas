// Parti condivise: decorazioni, salvataggio, schermata domanda.
(function () {
  "use strict";

  // tema: "taverna" (predefinito) oppure "blu"
  const THEME_KEY = "natale-tema";
  function theme(set) {
    try {
      if (set) localStorage.setItem(THEME_KEY, set);
      const t = localStorage.getItem(THEME_KEY);
      if (t === "blu") document.documentElement.dataset.theme = "blu";
      else delete document.documentElement.dataset.theme;
      return t === "blu" ? "blu" : "taverna";
    } catch (e) { return "taverna"; }
  }
  theme();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null) n.append(kid);
    return n;
  }

  // ---------- decorazioni ----------
  function lights() {
    const colors = ["#ff3b4e", "#ffcc4d", "#37d68c", "#f4f7ff"];
    const row = el("div", { class: "lights", "aria-hidden": "true" });
    const n = Math.max(12, Math.round(window.innerWidth / 70));
    for (let i = 0; i < n; i++) {
      const b = el("i");
      b.style.setProperty("--c", colors[i % colors.length]);
      b.style.setProperty("--d", `${(i % 4) * -0.6}s`);
      row.append(b);
    }
    document.body.prepend(row);
  }

  function snow() {
    const c = el("canvas", { id: "snow", "aria-hidden": "true" });
    document.body.prepend(c);
    const ctx = c.getContext("2d");
    let w, h, flakes;
    function size() {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      flakes = Array.from({ length: Math.round(w / 16) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1 + Math.random() * 2.6, v: 0.25 + Math.random() * 0.8, p: Math.random() * 6.28,
      }));
    }
    function draw(move) {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(244,247,255,.75)";
      for (const f of flakes) {
        if (move) {
          f.y += f.v; f.p += 0.01; f.x += Math.sin(f.p) * 0.35;
          if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.28); ctx.fill();
      }
    }
    size();
    window.addEventListener("resize", size);
    if (reduced) { draw(false); return; }
    (function loop() { draw(true); requestAnimationFrame(loop); })();
  }

  // ---------- salvataggio ----------
  function store(key, fallback) {
    let data;
    try { data = JSON.parse(localStorage.getItem(key)); } catch (e) { /* ignora */ }
    data = data || fallback;
    return {
      data,
      save() { try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) { /* ignora */ } },
      reset() { try { localStorage.removeItem(key); } catch (e) { /* ignora */ } location.reload(); },
    };
  }

  // ---------- schermata domanda ----------
  const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  let current = null;

  // opts: { label, q, revealLabel, qClass, afterReveal(box, close), onClose(revealed) }
  function openQuestion(opts) {
    if (current) current.close();
    const q = opts.q;
    const multiple = q.type === "multiple" && Array.isArray(q.options);
    let revealed = false;

    const extra = el("div", { class: "clue-actions" });
    const answer = el("p", { class: "answer", hidden: true }, q.answer);
    const fact = q.funFact ? el("p", { class: "fact", hidden: true }, q.funFact) : null;
    const revealBtn = el("button", { class: "btn", type: "button", onclick: reveal }, opts.revealLabel || "Mostra la risposta");
    const box = el("section", { class: "clue", role: "dialog", "aria-modal": "true", "aria-label": opts.label },
      el("button", { class: "ghost clue-close", type: "button", onclick: close }, "Chiudi"),
      el("p", { class: "clue-label" }, opts.label),
      el("h2", { class: "clue-q" + (q.question.length > 110 ? " long" : "") + (opts.qClass ? " " + opts.qClass : "") }, q.question),
      multiple ? el("ol", { class: "opts" }, q.options.map((o, i) =>
        el("li", { class: same(o, q.answer) ? "right" : "" }, el("b", null, "ABCD"[i]), o))) : answer,
      fact,
      el("div", { class: "clue-actions" }, revealBtn),
      extra
    );

    function reveal() {
      if (revealed) return;
      revealed = true;
      box.classList.add("revealed");
      answer.hidden = false;
      if (fact) fact.hidden = false;
      const back = el("button", { class: "btn quiet", type: "button", onclick: close }, "Torna al tabellone");
      revealBtn.replaceWith(back);
      if (opts.afterReveal) opts.afterReveal(extra, close);
      back.focus();
    }
    function close() {
      if (!current) return;
      current = null;
      document.removeEventListener("keydown", keys);
      box.remove();
      if (opts.onClose) opts.onClose(revealed);
    }
    function keys(e) {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== " " && e.key !== "Enter") return;
      if (e.target.closest && e.target.closest("button, input, a")) return;
      e.preventDefault();
      if (revealed) close(); else reveal();
    }

    current = { close };
    document.addEventListener("keydown", keys);
    document.body.append(box);
    revealBtn.focus();
  }

  function themeButton(btn) {
    const label = () => { btn.textContent = theme() === "blu" ? "Passa al tema taverna" : "Passa al tema blu classico"; };
    btn.addEventListener("click", () => { theme(theme() === "blu" ? "taverna" : "blu"); label(); });
    label();
  }

  window.Xmas = { el, store, openQuestion };
  document.addEventListener("DOMContentLoaded", () => {
    snow(); lights();
    const btn = document.getElementById("theme");
    if (btn) themeButton(btn);
  });
})();
