(function () {
  "use strict";
  const { el, store, openQuestion } = window.Xmas;
  const game = window.JEOPARDY;
  const st = store("natale-jeopardy-v1", {
    used: {},
    teams: [{ name: "Squadra 1", score: 0 }, { name: "Squadra 2", score: 0 }],
  });
  const state = st.data;

  const board = document.querySelector(".board");
  const scores = document.querySelector(".scores");

  function drawBoard() {
    board.replaceChildren();
    game.categories.forEach((cat, c) => {
      board.append(el("div", { class: "cat", "data-kind": cat.kind }, cat.name));
      cat.questions.forEach((q, r) => {
        const id = `${c}-${r}`;
        const tile = el("button", {
          class: "tile" + (state.used[id] ? " used" : ""), type: "button",
          "aria-label": `${cat.name}, ${q.value} punti`,
          onclick: () => play(cat, q, id, tile),
        }, String(q.value));
        board.append(tile);
      });
    });
  }

  function play(cat, q, id, tile) {
    const given = new Set();
    openQuestion({
      label: `${cat.name} per ${q.value}`,
      q,
      afterReveal(box) {
        if (!state.teams.length) return;
        box.append("Punti a:");
        state.teams.forEach((t, i) => {
          const b = el("button", { class: "btn quiet", type: "button", onclick() {
            const on = !given.has(i);
            if (on) given.add(i); else given.delete(i);
            t.score += on ? q.value : -q.value;
            b.classList.toggle("on", on);
            b.classList.toggle("quiet", !on);
            st.save(); drawScores();
          } }, t.name);
          box.append(b);
        });
      },
      onClose(revealed) {
        if (revealed) { state.used[id] = true; st.save(); tile.classList.add("used"); }
        tile.focus();
      },
    });
  }

  function drawScores() {
    scores.replaceChildren();
    state.teams.forEach((t, i) => {
      const bump = (d) => () => { t.score += d; st.save(); drawScores(); };
      scores.append(el("div", { class: "team" },
        el("input", { value: t.name, "aria-label": "Nome squadra", maxlength: 18,
          oninput(e) { t.name = e.target.value; st.save(); } }),
        el("button", { type: "button", "aria-label": `Togli 100 a ${t.name}`, onclick: bump(-100) }, "−"),
        el("output", null, String(t.score)),
        el("button", { type: "button", "aria-label": `Aggiungi 100 a ${t.name}`, onclick: bump(100) }, "+"),
        state.teams.length > 1 ? el("button", { class: "rm", type: "button", "aria-label": `Elimina ${t.name}`,
          onclick() { state.teams.splice(i, 1); st.save(); drawScores(); } }, "×") : null
      ));
    });
    if (state.teams.length < 6) {
      scores.append(el("button", { class: "ghost", type: "button", onclick() {
        state.teams.push({ name: `Squadra ${state.teams.length + 1}`, score: 0 }); st.save(); drawScores();
      } }, "Aggiungi squadra"));
    }
  }

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Ricominciare da capo? Caselle e punteggi vengono azzerati.")) st.reset();
  });

  drawBoard();
  drawScores();
})();
