(function () {
  "use strict";
  const { el, store, openQuestion, award } = window.Xmas;
  const game = window.LUI_VS_LEI;
  const st = store("natale-lui-vs-lei-v1", { played: {} });
  const played = st.data.played;

  // lui = rispondono i ragazzi (domande "da ragazze"), lei = rispondono le ragazze
  const sides = {
    lui: { deck: game.perLui, who: "i ragazzi" },
    lei: { deck: game.perLei, who: "le ragazze" },
  };

  function draw() {
    const done = {};
    for (const [key, side] of Object.entries(sides)) {
      const root = document.querySelector(`.side[data-side="${key}"]`);
      const deck = root.querySelector(".deck");
      deck.replaceChildren();
      let pts = 0; done[key] = 0;
      side.deck.forEach((q, i) => {
        const id = `${key}-${i}`;
        const res = played[id];
        if (res) done[key]++;
        if (res === "ok") pts++;
        const card = el("button", { class: "card" + (res ? " " + res : ""), type: "button",
          "aria-label": `Domanda ${i + 1} per ${side.who}: ${q.topic || ""}`,
          onclick: () => play(key, q, id) }, String(i + 1), el("small", null, q.topic || ""));
        deck.append(card);
      });
      root.querySelector("output").textContent = String(pts);
    }
    const turn = done.lui <= done.lei ? "lui" : "lei";
    for (const key of Object.keys(sides)) {
      document.querySelector(`.side[data-side="${key}"]`).classList.toggle("turn", key === turn);
    }
  }

  function play(key, q, id) {
    openQuestion({
      label: `Rispondono ${sides[key].who} · ${q.topic || ""}`,
      q,
      afterReveal(box, close) {
        award(box, 100);
        box.append(el("br"));
        const mark = (res) => () => { played[id] = res; st.save(); close(); };
        box.append(
          el("button", { class: "btn on", type: "button", onclick: mark("ok") }, "L'hanno saputa: +1"),
          el("button", { class: "btn no", type: "button", onclick: mark("ko") }, "Sbagliata")
        );
      },
      onClose: draw,
    });
  }

  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Ricominciare da capo? Carte e punteggi vengono azzerati.")) st.reset();
  });

  draw();
})();
