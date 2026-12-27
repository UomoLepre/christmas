// Bottone "Area host" della home: password semplice, poi la pagina con tutte le soluzioni.
// Non è una protezione vera (chiunque può leggere i file): serve solo a non far vedere le risposte per sbaglio.
(function () {
  "use strict";
  const PASSWORD = "admin";
  const dlg = document.getElementById("host-dlg");
  const pw = document.getElementById("host-pw");
  const err = document.getElementById("host-err");
  document.getElementById("host").addEventListener("click", () => {
    pw.value = ""; err.hidden = true; dlg.showModal(); pw.focus();
  });
  document.getElementById("host-cancel").addEventListener("click", () => dlg.close("cancel"));
  dlg.addEventListener("close", () => {
    if (dlg.returnValue !== "ok") return;
    if (pw.value.trim() === PASSWORD) {
      try { sessionStorage.setItem("natale-host", "1"); } catch (e) { /* ignora */ }
      location.href = "soluzioni.html";
    } else {
      err.hidden = false; dlg.showModal(); pw.select();
    }
  });
})();
