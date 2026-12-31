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
  const NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v);
    return n;
  }
  // numeri casuali ma ripetibili: la ghirlanda non cambia a ogni ridimensionamento
  function rng(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const BULBS = ["#ff3b4e", "#ffcc4d", "#37d68c", "#5ab8ff", "#ffe6a8"];
  const BAUBLES = ["#d4142f", "#e6a817", "#0f7b4b", "#c9d3de", "#2563c9", "#b0123f"];
  const BOW = '<svg viewBox="0 0 44 40" width="44" height="40">' +
    '<path d="M20 17 L11 38 L16 35 L19 39 L23 18Z M24 17 L33 38 L28 35 L25 39 L21 18Z" fill="#a80d26" stroke="#5e0716" stroke-width="1.2"/>' +
    '<path d="M22 15 C12 1 1 4 3 12 C5 21 15 19 22 15Z M22 15 C32 1 43 4 41 12 C39 21 29 19 22 15Z" fill="#d4142f" stroke="#5e0716" stroke-width="1.4"/>' +
    '<path d="M8 9 C11 7 15 9 18 13 M36 9 C33 7 29 9 26 13" stroke="#ff6f80" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
    '<rect x="18" y="11" width="8" height="8" rx="3" fill="#e2203f" stroke="#5e0716" stroke-width="1.2"/></svg>';

  // ghirlanda di abete a festoni lungo il bordo alto, con lucine e fiocchi
  function garland() {
    const wrap = el("div", { class: "garland", "aria-hidden": "true" });
    document.body.prepend(wrap);
    const hub = !!document.querySelector(".hub");
    function build() {
      wrap.textContent = "";
      const W = window.innerWidth, top = 8, sag = 38;
      const n = Math.max(3, Math.round(W / 320)), sw = W / n;
      const yAt = (x) => { const t = (((x % sw) + sw) % sw) / sw; return top + sag * 4 * t * (1 - t); };
      const rnd = rng(11);
      const greens = ["#08381d", "#0d5129", "#156c37", "#1f8a49", "#2ea35b"];
      const d = greens.map(() => "");
      for (let x = -10; x <= W + 10; x += 2) {
        const y = yAt(x);
        for (let k = 0; k < 5; k++) {
          const a = rnd() * Math.PI * 2, len = 8 + rnd() * 12;
          const c = Math.min(greens.length - 1, Math.floor(rnd() * greens.length * (k ? 1 : .5)));
          const ox = (rnd() - .5) * 12, oy = (rnd() - .5) * 12;
          d[c] += `M${(x + ox).toFixed(1)} ${(y + oy).toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}`;
        }
      }
      const H = top + sag + 28;
      const s = svg("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}` });
      greens.forEach((g, i) => s.append(svg("path", { d: d[i], stroke: g, "stroke-width": i < 2 ? 3 : 2.2, "stroke-linecap": "round", fill: "none" })));
      wrap.append(s);

      let i = 0;
      for (let j = 0; j < n; j++) {
        for (let k = 1; k <= 6; k++) {
          const x = j * sw + (sw * k) / 7;
          const b = el("i", { class: "bulb" });
          b.style.left = x + "px";
          b.style.top = yAt(x) + 9 + "px";
          b.style.setProperty("--c", BULBS[i % BULBS.length]);
          b.style.setProperty("--d", `${(i % 5) * -0.55}s`);
          b.style.setProperty("--r", `${(rnd() - .5) * 30}deg`);
          wrap.append(b);
          i++;
        }
      }
      for (let j = 0; j <= n; j++) {
        if (hub && j === n - 1) {
          const o = el("span", { class: "orn" });
          o.style.left = j * sw + "px";
          o.style.setProperty("--len", "120px");
          o.style.setProperty("--c", BAUBLES[j % BAUBLES.length]);
          o.style.setProperty("--d", `${-rnd() * 4}s`);
          wrap.append(o);
        }
        const bow = el("span", { class: "bow" });
        bow.innerHTML = BOW;
        bow.style.left = j * sw + "px";
        wrap.append(bow);
      }
    }
    build();
    let timer;
    window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(build, 150); });
  }

  // alberello fatto di palline impilate a triangolo, stella in cima
  function baubleTree(rows, cls, seed) {
    const rnd = rng(seed);
    const t = el("div", { class: "btree " + cls, "aria-hidden": "true" },
      el("span", { class: "star" }, el("i")));
    for (let r = 1; r <= rows; r++) {
      const row = el("div");
      for (let k = 0; k < r; k++) {
        const b = el("b");
        b.style.setProperty("--c", BAUBLES[Math.floor(rnd() * BAUBLES.length)]);
        if (rnd() < .3) { b.className = "glint"; b.style.setProperty("--d", `${-rnd() * 3}s`); }
        row.append(b);
      }
      t.append(row);
    }
    t.append(el("span", { class: "pot" }));
    return t;
  }
  function trees() {
    const hub = document.querySelector(".hub");
    if (hub) {
      document.body.append(baubleTree(7, "big left", 3), baubleTree(7, "big right", 8));
      return;
    }
    const top = document.querySelector(".top");
    if (top) top.prepend(baubleTree(4, "mini", 5));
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

  function letterHint(word) {
    const chars = [...String(word).toUpperCase()];
    const slots = chars.map((c) => (c === " " ? null : el("span", { class: "slot" }, "\u00a0")));
    const order = chars.map((c, i) => i).filter((i) => chars[i] !== " ");
    const rnd = rng([...word].reduce((h, c) => h * 31 + c.charCodeAt(0), 7));
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    // le caselle stanno raggruppate per parola: si va a capo solo tra una parola e l'altra
    const words = [];
    let cur = null;
    chars.forEach((c, i) => {
      if (c === " ") { cur = null; return; }
      if (!cur) { cur = el("span", { class: "word" }); words.push(cur); }
      cur.append(slots[i]);
    });
    const line = el("p", { class: "letter-hint" + (chars.length > 16 ? " long" : ""), "aria-live": "polite" }, words);
    let shown = 0;
    const btn = el("button", { class: "btn quiet", type: "button", onclick() {
      const i = order[shown++];
      slots[i].textContent = chars[i]; slots[i].classList.add("on");
      if (shown >= order.length - 1) btn.remove(); // l'ultima lettera non si regala
      else btn.textContent = `Aggiungi una lettera (${shown})`;
    } }, "Aggiungi una lettera");
    return { line, btn };
  }

  // opts: { label, q, revealLabel, qClass, afterReveal(box, close), onClose(revealed) }
  function openQuestion(opts) {
    if (current) current.close();
    const q = opts.q;
    const hasOpts = Array.isArray(q.options);
    const multiple = q.type === "multiple" && hasOpts;
    // domanda aperta con opzioni: le opzioni compaiono solo se qualcuno le chiede
    const onRequest = q.type === "open" && hasOpts;
    let revealed = false;

    const extra = el("div", { class: "clue-actions" });
    const answer = el("p", { class: "answer", hidden: true }, q.answer);
    const fact = q.funFact ? el("p", { class: "fact", hidden: true }, q.funFact) : null;
    const optsList = hasOpts ? el("ol", { class: "opts", hidden: onRequest }, q.options.map((o, i) =>
      el("li", { class: same(o, q.answer) ? "right" : "" }, el("b", null, "ABCD"[i]), o))) : null;
    const revealBtn = el("button", { class: "btn", type: "button", onclick: reveal }, opts.revealLabel || "Mostra la risposta");
    const hintBtn = onRequest ? el("button", { class: "btn quiet", type: "button", onclick() {
      optsList.hidden = false; hintBtn.remove(); revealBtn.focus();
    } }, "Mostra le opzioni") : null;
    // anagrammi: la parola si scopre una lettera alla volta, in ordine sparso
    const letters = opts.letterHint ? letterHint(q.answer) : null;
    const box = el("section", { class: "clue", role: "dialog", "aria-modal": "true", "aria-label": opts.label },
      el("button", { class: "ghost clue-close", type: "button", onclick: close }, "Chiudi"),
      el("p", { class: "clue-label" }, opts.label),
      el("h2", { class: "clue-q" + (q.question.length > 110 ? " long" : "") + (opts.qClass ? " " + opts.qClass : "") }, q.question),
      hasOpts && (multiple || onRequest) ? optsList : null,
      multiple ? null : answer,
      fact,
      letters ? letters.line : null,
      el("div", { class: "clue-actions" }, hintBtn, letters ? letters.btn : null, revealBtn),
      extra
    );

    // domanda bonus dopo la risposta: { points, question, answer }
    function bonusBlock(b) {
      const pts = b.points || 100;
      const sol = el("p", { class: "bonus-a", hidden: true }, b.answer);
      const show = el("button", { class: "btn quiet", type: "button", onclick() { sol.hidden = false; show.remove(); } }, "Mostra la soluzione");
      const row = el("div", { class: "clue-actions" });
      award(row, pts, "Bonus a");
      box.append(el("div", { class: "bonus" },
        el("p", { class: "bonus-q" }, el("b", null, `Bonus +${pts}: `), b.question),
        el("div", { class: "clue-actions" }, show), sol, row));
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      box.classList.add("revealed");
      answer.hidden = onRequest && !optsList.hidden; // con le opzioni aperte basta evidenziare quella giusta
      if (fact) fact.hidden = false;
      if (hintBtn) hintBtn.remove();
      if (letters) { letters.btn.remove(); letters.line.remove(); }
      const back = el("button", { class: "btn quiet", type: "button", onclick: close }, "Torna al tabellone");
      if (opts.afterReveal) opts.afterReveal(extra, close);
      // se ci sono bottoni dopo la risposta, "Torna al tabellone" va sulla loro riga: serve spazio in altezza
      if (extra.childNodes.length) { revealBtn.parentNode.remove(); extra.prepend(back); }
      else revealBtn.replaceWith(back);
      if (q.bonus) bonusBlock(q.bonus);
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

  // ---------- schermata di gioco libera (catena, frase nascosta) ----------
  // opts: { onClose(), onKey(event) }. Restituisce { box, close }: il gioco ci mette dentro quello che serve.
  function openStage(label, opts) {
    let open = true;
    const box = el("section", { class: "clue stage", role: "dialog", "aria-modal": "true", "aria-label": label },
      el("button", { class: "ghost clue-close", type: "button", onclick: close }, "Chiudi"),
      el("p", { class: "clue-label" }, label));
    function close() {
      if (!open) return;
      open = false;
      document.removeEventListener("keydown", keys);
      box.remove();
      if (opts.onClose) opts.onClose();
    }
    function keys(e) {
      if (e.key === "Escape") { close(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (opts.onKey) opts.onKey(e);
    }
    document.addEventListener("keydown", keys);
    document.body.append(box);
    return { box, close };
  }

  // ---------- più versioni dello stesso gioco (tabellone 1 e 2, mazzo 1 e 2) ----------
  // Si sceglie con ?set=N nell'indirizzo; senza, vale l'ultima. I link per cambiare stanno nella testata.
  function pickSet(list, label) {
    const asked = parseInt(new URLSearchParams(location.search).get("set"), 10);
    const index = asked >= 1 && asked <= list.length ? asked - 1 : list.length - 1;
    const reset = document.getElementById("reset");
    if (reset && list.length > 1) {
      list.forEach((g, i) => reset.before(el("a", { href: `?set=${i + 1}`, class: i === index ? "on" : "",
        "aria-current": i === index ? "page" : false }, `${label} ${i + 1}`)));
    }
    return { game: list[index], index };
  }

  // ---------- squadre: una sola classifica per tutta la serata ----------
  // Si creano dalla home; in ogni gioco si vedono in basso e prendono punti.
  const TEAMS_KEY = "natale-squadre-v1";
  const STEP = 50;
  const MAX_TEAMS = 9;
  function loadTeams() {
    let t;
    try { t = JSON.parse(localStorage.getItem(TEAMS_KEY)); } catch (e) { /* ignora */ }
    if (!Array.isArray(t)) {
      // recupera le squadre create prima nel Jeopardy
      try { const old = JSON.parse(localStorage.getItem("natale-jeopardy-v1")); if (old && Array.isArray(old.teams) && old.teams.length) t = old.teams; } catch (e) { /* ignora */ }
    }
    if (!Array.isArray(t)) t = [{ name: "Squadra 1", score: 0 }, { name: "Squadra 2", score: 0 }];
    return t;
  }
  let teams = loadTeams();
  const bars = [];
  function saveTeams() { try { localStorage.setItem(TEAMS_KEY, JSON.stringify(teams)); } catch (e) { /* ignora */ } }
  function redraw() { bars.forEach((b) => b()); }
  function changed() { saveTeams(); redraw(); }
  // un'altra scheda del browser ha cambiato le squadre
  window.addEventListener("storage", (e) => { if (e.key === TEAMS_KEY) { teams = loadTeams(); redraw(); } });

  function teamsBar(root, editable) {
    function draw() {
      root.replaceChildren();
      root.classList.toggle("many", teams.length > 4);
      const n = teams.length;
      document.documentElement.style.setProperty("--k", n <= 2 ? 1 : n <= 4 ? .92 : n <= 6 ? .85 : .78);
      teams.forEach((t, i) => {
        const bump = (d) => () => { t.score += d; changed(); };
        root.append(el("div", { class: "team" },
          editable
            ? el("input", { value: t.name, "aria-label": "Nome squadra", maxlength: 18,
              oninput(e) { t.name = e.target.value; saveTeams(); } })
            : el("span", { class: "team-name" }, t.name),
          el("button", { type: "button", "aria-label": `Togli ${STEP} a ${t.name}`, onclick: bump(-STEP) }, "−"),
          el("output", null, String(t.score)),
          el("button", { type: "button", "aria-label": `Aggiungi ${STEP} a ${t.name}`, onclick: bump(STEP) }, "+"),
          editable && teams.length > 1 ? el("button", { class: "rm", type: "button", "aria-label": `Elimina ${t.name}`,
            onclick() { if (confirm(`Eliminare ${t.name}?`)) { teams.splice(i, 1); changed(); } } }, "×") : null
        ));
      });
      if (addBtn) {
        const full = teams.length >= MAX_TEAMS;
        addBtn.disabled = full;
        addBtn.textContent = full ? `Massimo ${MAX_TEAMS} squadre` : "Aggiungi squadra";
      }
      if (!editable && !teams.length) {
        root.append(el("a", { href: "index.html" }, "Crea le squadre dalla pagina iniziale"));
      }
    }
    // nella home i comandi stanno fermi accanto al titolo "Squadre", non in coda alle squadre
    let addBtn = null;
    const ctl = editable && document.querySelector(".team-ctl");
    if (ctl) {
      addBtn = el("button", { class: "ghost add", type: "button", onclick() {
        if (teams.length >= MAX_TEAMS) return;
        teams.push({ name: `Squadra ${teams.length + 1}`, score: 0 }); changed();
        const inputs = root.querySelectorAll("input"); inputs[inputs.length - 1].select();
      } });
      ctl.append(addBtn, el("button", { class: "ghost", type: "button", onclick() {
        if (confirm("Azzerare i punteggi di tutte le squadre?")) { teams.forEach((t) => { t.score = 0; }); changed(); }
      } }, "Azzera punteggi"));
    }
    bars.push(draw);
    draw();
  }

  // bottoni "Punti a: ..." nella schermata domanda, dopo la risposta
  function award(box, points, label) {
    if (!teams.length) return;
    const given = new Set();
    box.append(`${label || "Punti a"} (${points}):`);
    teams.forEach((t, i) => {
      const b = el("button", { class: "btn quiet", type: "button", onclick() {
        const on = !given.has(i);
        if (on) given.add(i); else given.delete(i);
        t.score += on ? points : -points;
        b.classList.toggle("on", on);
        b.classList.toggle("quiet", !on);
        changed();
      } }, t.name);
      box.append(b);
    });
  }

  function themeButton(btn) {
    const label = () => { btn.textContent = theme() === "blu" ? "Passa al tema taverna" : "Passa al tema blu classico"; };
    btn.addEventListener("click", () => { theme(theme() === "blu" ? "taverna" : "blu"); label(); });
    label();
  }

  window.Xmas = { el, store, openQuestion, openStage, pickSet, award };
  document.addEventListener("DOMContentLoaded", () => {
    snow(); garland(); trees();
    const bar = document.querySelector(".scores");
    if (bar) teamsBar(bar, !!document.querySelector(".hub"));
    const btn = document.getElementById("theme");
    if (btn) themeButton(btn);
  });
})();
