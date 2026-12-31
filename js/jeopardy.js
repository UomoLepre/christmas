(function () {
  "use strict";
  const { el, store, openQuestion, pickSet, award } = window.Xmas;
  // tabellone 1 = quello originale, tabellone 2 = stesse categorie con domande nuove; ognuno ricorda le sue caselle
  const pick = pickSet([window.JEOPARDY, window.JEOPARDY_2].filter(Boolean), "Tabellone");
  const game = pick.game;
  const st = store(pick.index ? `natale-jeopardy-${pick.index + 1}-v1` : "natale-jeopardy-v2", { used: {} });
  const state = st.data;

  const board = document.querySelector(".board");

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
    openQuestion({
      label: `${cat.name} per ${q.value}`,
      q,
      afterReveal(box) { award(box, q.value); },
      onClose(revealed) {
        if (revealed) { state.used[id] = true; st.save(); tile.classList.add("used"); }
        tile.focus();
      },
    });
  }

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Ricominciare da capo? Le caselle tornano tutte coperte. I punteggi delle squadre restano: si azzerano dalla pagina iniziale.")) st.reset();
  });

  drawBoard();
})();
