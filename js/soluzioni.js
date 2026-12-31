// Pagina dell'host: tutte le domande con le soluzioni, gioco per gioco.
(function () {
  "use strict";
  const { el } = window.Xmas;
  const main = document.querySelector(".sol");
  const nav = document.querySelector(".sol-nav");

  function section(id, title, ...content) {
    nav.append(el("a", { href: "#" + id }, title));
    main.append(el("section", { id, class: "sol-game" }, el("h2", null, title), ...content));
  }

  // dettagli sotto la risposta: opzioni (giusta evidenziata), bonus, curiosità
  function extras(q) {
    const out = [];
    if (Array.isArray(q.options)) {
      const label = q.type === "open" ? "Opzioni su richiesta: " : "Opzioni: ";
      out.push(el("p", { class: "sol-opts" }, label,
        q.options.flatMap((o, i) => [i ? " · " : "", o === q.answer ? el("b", null, o) : o])));
    }
    if (q.bonus) out.push(el("p", { class: "sol-bonus" }, `Bonus +${q.bonus.points || 100}: ${q.bonus.question} → `, el("b", null, q.bonus.answer)));
    if (q.funFact) out.push(el("p", { class: "sol-fact" }, q.funFact));
    return out;
  }

  function table(head, rows) {
    return el("table", { class: "sol-table" },
      el("thead", null, el("tr", null, head.map((h) => el("th", null, h)))),
      el("tbody", null, rows));
  }

  // Jeopardy: una tabella per categoria
  for (const [id, title, jeo] of [["jeopardy", "Jeopardy 1", window.JEOPARDY], ["jeopardy-2", "Jeopardy 2", window.JEOPARDY_2]]) {
    if (!jeo) continue;
    section(id, title, ...jeo.categories.map((c) => el("div", { class: "sol-cat" },
      el("h3", null, c.name),
      table(["Punti", "Domanda", "Risposta"], c.questions.map((q) => el("tr", null,
        el("td", { class: "sol-num" }, String(q.value)),
        el("td", null, q.question),
        el("td", null, el("strong", null, q.answer), extras(q))))))));
  }

  // Lui vs Lei: due mazzi
  const lvl = window.LUI_VS_LEI;
  if (lvl) {
    const deck = (title, cards) => el("div", { class: "sol-cat" }, el("h3", null, title),
      table(["#", "Argomento", "Domanda", "Risposta"], cards.map((q, i) => el("tr", null,
        el("td", { class: "sol-num" }, String(i + 1)), el("td", null, q.topic || ""),
        el("td", null, q.question), el("td", null, el("strong", null, q.answer), extras(q))))));
    section("lui-vs-lei", "Lui vs Lei",
      deck("Rispondono i ragazzi", lvl.perLui), deck("Rispondono le ragazze", lvl.perLei));
  }

  // mazzi a carte numerate
  const decks = [
    ["indovina", "Indovina la domanda", window.SOL_INDOVINA, ["#", "Argomento", "Sullo schermo", "Domanda da indovinare"]],
    ["emoji", "Natale in emoji", window.SOL_EMOJI, ["#", "Categoria", "Emoji", "Soluzione"]],
    ["anagrammi", "Anagrammi 1", window.SOL_ANAGRAMMI, ["#", "Categoria", "Lettere", "Parola"]],
    ["anagrammi-2", "Anagrammi 2", window.SOL_ANAGRAMMI_2, ["#", "Categoria", "Lettere", "Parola"]],
  ];
  for (const [id, title, d, head] of decks) {
    if (!d) continue;
    section(id, title, table(head, d.cards.map((q, i) => el("tr", null,
      el("td", { class: "sol-num" }, String(i + 1)), el("td", null, q.topic || ""),
      el("td", { class: id === "emoji" ? "sol-emoji" : "" }, String(q.question).split("\n")[0]),
      el("td", null, el("strong", null, q.answer), extras(q))))));
  }

  // La catena: le parole in ordine e il legame tra una e l'altra
  const cat = window.CATENA;
  if (cat) {
    section("catena", "La catena", table(["#", "Tema", "Catena", "Legami"], cat.chains.map((c, i) => el("tr", null,
      el("td", { class: "sol-num" }, String(i + 1)), el("td", null, c.topic || ""),
      el("td", null, el("strong", null, c.words.join(" → "))),
      el("td", null, (c.links || []).join(" · "))))));
  }

  // La frase nascosta
  const fr = window.FRASE;
  if (fr) {
    section("frase", "La frase nascosta", table(["#", "Indizio", "Frase"], fr.cards.map((q, i) => el("tr", null,
      el("td", { class: "sol-num" }, String(i + 1)), el("td", null, q.topic || ""),
      el("td", null, el("strong", null, q.answer))))));
  }

  document.getElementById("logout").addEventListener("click", () => {
    try { sessionStorage.removeItem("natale-host"); } catch (e) { /* ignora */ }
    location.href = "index.html";
  });
})();
