// La frase nascosta: la squadra chiama un certo numero di consonanti e di vocali, poi prova a leggere la frase.
(function () {
  "use strict";
  const { el, store, openStage, award } = window.Xmas;
  const game = window.FRASE;
  const st = store(`natale-${game.key}`, { used: {}, picked: {}, budget: null });
  if (!st.data.budget) st.data.budget = { c: game.consonants ?? 3, v: game.vowels ?? 1 };
  const budget = st.data.budget;
  const deck = document.querySelector(".deck");

  const VOWELS = "AEIOU", CONSONANTS = "BCDFGHLMNPQRSTVZ";
  // È conta come E: si confronta la lettera senza accento
  const base = (c) => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  const isLetter = (c) => /^[A-Z]$/.test(base(c));

  const cards = game.cards.map((c, i) => {
    const card = el("button", { class: "card" + (st.data.used[i] ? " used" : ""), type: "button",
      "aria-label": `Frase ${i + 1}: ${c.topic || ""}`, onclick: () => play(i) },
      String(i + 1), el("small", null, c.topic || ""));
    deck.append(card);
    return card;
  });

  function play(i) {
    const q = game.cards[i];
    let picked = typeof st.data.picked[i] === "string" ? st.data.picked[i] : "";
    let solved = !!st.data.used[i];
    let finished = false;

    // tabellone: una casella per lettera, raggruppate per parola; la punteggiatura si vede subito
    const tiles = [];
    const board = el("div", { class: "phrase" }, q.answer.split(/\s+/).map((w) =>
      el("span", { class: "pw" }, [...w].map((ch) => {
        if (!isLetter(ch)) return el("span", { class: "pt" }, ch);
        const t = el("span", { class: "lt" }, "\u00a0");
        tiles.push({ t, ch: ch.toUpperCase(), b: base(ch) });
        return t;
      }))));
    const status = el("p", { class: "phrase-status", "aria-live": "polite" }, "\u00a0");

    const usedOf = (set) => [...picked].filter((c) => set.includes(c)).length;
    function stepper(label, key, set) {
      const out = el("output");
      const bump = (d) => () => { budget[key] = Math.max(usedOf(set), Math.min(set.length, budget[key] + d)); draw(); };
      const box = el("div", { class: "stepper" }, el("span", null, label),
        el("button", { type: "button", "aria-label": `Meno ${label.toLowerCase()}`, onclick: bump(-1) }, "−"), out,
        el("button", { type: "button", "aria-label": `Più ${label.toLowerCase()}`, onclick: bump(1) }, "+"));
      return { box, out, key, set };
    }
    const steps = [stepper("Consonanti", "c", CONSONANTS), stepper("Vocali", "v", VOWELS)];
    const keyBtns = {};
    const keyRow = (set, cls) => el("div", { class: "keys " + cls }, [...set].map((c) =>
      (keyBtns[c] = el("button", { type: "button", onclick: () => pick(c) }, c))));
    const keyboard = el("div", { class: "keyboard" },
      el("div", { class: "kb-line" }, steps[0].box, keyRow(CONSONANTS, "cons")),
      el("div", { class: "kb-line" }, steps[1].box, keyRow(VOWELS, "vow")));

    const solveBtn = el("button", { class: "btn", type: "button", onclick() { solved = true; draw(); } }, "Mostra la frase");
    const againBtn = el("button", { class: "btn quiet", type: "button", onclick() { picked = ""; status.textContent = "\u00a0"; draw(); } }, "Ricomincia la frase");
    const actions = el("div", { class: "clue-actions" }, solveBtn, againBtn);
    const endRow = el("div", { class: "clue-actions" });

    function pick(c) {
      if (solved || picked.includes(c)) return;
      const s = steps.find((x) => x.set.includes(c));
      if (!s) return;
      if (usedOf(s.set) >= budget[s.key]) { status.textContent = `${s.box.firstChild.textContent} finite: aumentale con il + oppure provate a leggere la frase.`; return; }
      picked += c;
      const hits = tiles.filter((x) => x.b === c).length;
      status.textContent = hits ? `${c}: ${hits === 1 ? "una volta" : hits + " volte"}` : `Nessuna ${c}`;
      draw();
    }

    function draw() {
      st.data.picked[i] = picked; st.save();
      for (const x of tiles) {
        const on = solved || picked.includes(x.b);
        x.t.textContent = on ? x.ch : "\u00a0";
        x.t.classList.toggle("on", on);
      }
      for (const s of steps) {
        const left = budget[s.key] - usedOf(s.set);
        s.out.textContent = `${left} su ${budget[s.key]}`;
        for (const c of s.set) {
          const b = keyBtns[c], was = picked.includes(c);
          b.disabled = was || left <= 0;
          b.classList.toggle("hit", was && tiles.some((x) => x.b === c));
          b.classList.toggle("miss", was && !tiles.some((x) => x.b === c));
        }
      }
      if ((solved || tiles.every((x) => picked.includes(x.b))) && !finished) {
        finished = solved = true;
        st.data.used[i] = true; st.save();
        cards[i].classList.add("used");
        keyboard.remove(); actions.remove(); status.remove();
        endRow.append(el("button", { class: "btn quiet", type: "button", onclick: () => stage.close() }, "Torna alle frasi"));
        award(endRow, game.points || 100);
        endRow.firstChild.focus();
      }
    }

    const stage = openStage(`La frase nascosta · ${q.topic || ""}`, {
      onClose() { cards[i].focus(); },
      onKey(e) { if (e.key.length === 1 && isLetter(e.key)) pick(base(e.key)); },
    });
    stage.box.append(board, status, keyboard, actions, endRow);
    draw();
    if (!finished) solveBtn.blur();
  }

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Ricominciare da capo? Le frasi tornano tutte coperte.")) st.reset();
  });
})();
