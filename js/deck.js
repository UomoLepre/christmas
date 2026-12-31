// Gioco a mazzo singolo: carte numerate, un indizio e una soluzione da rivelare.
(function () {
  "use strict";
  const { el, store, openQuestion, pickSet, award } = window.Xmas;
  // con più mazzi (window.DECK_SETS) si sceglie dalla testata; ognuno ha la sua "key" e ricorda le sue carte
  const game = window.DECK_SETS ? pickSet(window.DECK_SETS, "Mazzo").game : window.DECK; // { key, cards, revealLabel, qClass, label }
  const st = store(`natale-${game.key}-v1`, { used: {} });
  const used = st.data.used;
  const deck = document.querySelector(".deck");

  game.cards.forEach((q, i) => {
    const card = el("button", { class: "card" + (used[i] ? " used" : ""), type: "button",
      "aria-label": `Carta ${i + 1}: ${q.topic || ""}`,
      onclick() {
        openQuestion({
          label: (game.label ? game.label + " · " : "") + (q.topic || ""),
          q, revealLabel: game.revealLabel, qClass: game.qClass, letterHint: game.letterHint,
          afterReveal(box) { award(box, game.points || 100); },
          onClose(revealed) {
            if (revealed) { used[i] = true; st.save(); card.classList.add("used"); }
            card.focus();
          },
        });
      } }, String(i + 1), el("small", null, q.topic || ""));
    deck.append(card);
  });

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Ricominciare da capo? Le carte tornano tutte coperte.")) st.reset();
  });
})();
