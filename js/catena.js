// La catena: parole legate una all'altra, da scoprire una lettera alla volta o tutte intere.
(function () {
  "use strict";
  const { el, store, openStage, award } = window.Xmas;
  const game = window.CATENA;
  const st = store(`natale-${game.key}`, { used: {}, shown: {} });
  const deck = document.querySelector(".deck");

  const cards = game.chains.map((c, i) => {
    const card = el("button", { class: "card" + (st.data.used[i] ? " used" : ""), type: "button",
      "aria-label": `Catena ${i + 1}: ${c.topic || ""}`, onclick: () => play(i) },
      String(i + 1), el("small", null, c.topic || ""));
    deck.append(card);
    return card;
  });

  function play(i) {
    const chain = game.chains[i];
    const words = chain.words.map((w) => [...w.toUpperCase()]);
    const n = words.length;
    // quante lettere sono scoperte per ogni parola; la prima e l'ultima si vedono subito
    let shown = st.data.shown[i];
    if (!Array.isArray(shown) || shown.length !== n) {
      shown = st.data.shown[i] = words.map((w, k) => (k === 0 || k === n - 1 ? w.length : 0));
    }
    const full = (k) => shown[k] >= words[k].length;
    const done = () => words.every((w, k) => full(k));
    let dir = 1; // 1 = si scende dall'alto, -1 = si sale dal basso
    let finished = false;

    // la prossima parola ancora coperta: prima nel verso scelto, poi ripartendo dal capo giusto
    function next(from) {
      for (let k = from + dir; k >= 0 && k < n; k += dir) if (!full(k)) return k;
      for (let k = dir > 0 ? 0 : n - 1; k >= 0 && k < n; k += dir) if (!full(k)) return k;
      return -1;
    }
    const fromEnd = () => next(dir > 0 ? -1 : n);
    let active = fromEnd();

    const rows = words.map((w, k) => el("button", { class: "chain-row", type: "button",
      onclick() { if (!full(k)) { active = k; draw(); } } }, w.map(() => el("span", { class: "lt" }))));
    const chainBox = el("div", { class: "chain" }, rows);

    const start = (d) => () => { dir = d; active = fromEnd(); draw(); };
    const topBtn = el("button", { class: "btn quiet", type: "button", onclick: start(1) }, "Parti dall'alto ↓");
    const botBtn = el("button", { class: "btn quiet", type: "button", onclick: start(-1) }, "Parti dal basso ↑");
    const letterBtn = el("button", { class: "btn", type: "button", onclick: letter }, "Una lettera");
    const wordBtn = el("button", { class: "btn", type: "button", onclick: word }, "Tutta la parola");
    const skipBtn = el("button", { class: "btn quiet", type: "button", onclick() { const k = next(active); if (k >= 0) active = k; draw(); } }, "Passa alla prossima");
    const allBtn = el("button", { class: "btn quiet", type: "button", onclick() { words.forEach((w, k) => { shown[k] = w.length; }); draw(); } }, "Mostra tutta la catena");
    const startRow = el("div", { class: "clue-actions" }, topBtn, botBtn, skipBtn);
    const playRow = el("div", { class: "clue-actions" }, letterBtn, wordBtn, allBtn);
    const endRow = el("div", { class: "clue-actions" });

    function letter() {
      if (active < 0) return;
      shown[active]++;
      if (full(active)) active = next(active);
      draw();
    }
    function word() {
      if (active < 0) return;
      shown[active] = words[active].length;
      active = next(active);
      draw();
    }

    function draw() {
      st.save();
      rows.forEach((row, k) => {
        row.classList.toggle("full", full(k));
        row.classList.toggle("active", k === active && !full(k));
        row.setAttribute("aria-label", full(k) ? chain.words[k] : `Parola ${k + 1}, ${words[k].length} lettere, ${shown[k]} scoperte`);
        [...row.children].forEach((t, j) => {
          const on = j < shown[k];
          t.textContent = on ? words[k][j] : "\u00a0";
          t.classList.toggle("on", on);
        });
      });
      topBtn.classList.toggle("on", dir > 0); topBtn.classList.toggle("quiet", dir < 0);
      botBtn.classList.toggle("on", dir < 0); botBtn.classList.toggle("quiet", dir > 0);
      if (done() && !finished) {
        finished = true;
        active = -1;
        st.data.used[i] = true; st.save();
        cards[i].classList.add("used");
        startRow.remove(); playRow.remove();
        endRow.append(el("button", { class: "btn quiet", type: "button", onclick: () => stage.close() }, "Torna alle catene"));
        award(endRow, game.points || 100);
        endRow.firstChild.focus();
      }
    }

    const stage = openStage(`La catena · ${chain.topic || ""}`, {
      onClose() { cards[i].focus(); },
      onKey(e) {
        if (finished) return;
        const k = e.key.toLowerCase();
        if (k === "arrowdown" || k === "arrowup") {
          e.preventDefault();
          const d = k === "arrowdown" ? 1 : -1;
          for (let j = active + d; j >= 0 && j < n; j += d) if (!full(j)) { active = j; break; }
          draw();
        } else if (k === "l") letter();
        else if (k === "p") word();
      },
    });
    stage.box.append(chainBox, startRow, playRow, endRow);
    draw();
    if (!finished) letterBtn.focus();
  }

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Ricominciare da capo? Le catene tornano tutte coperte.")) st.reset();
  });
})();
