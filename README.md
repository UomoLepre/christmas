# Il gran quiz di Natale

Giochi a quiz per una serata di Natale tra amici: si collega il PC alla TV, uno clicca e tutti rispondono a voce.

- **Jeopardy** (`jeopardy.html`): 5 categorie × 5 domande, da 100 a 500 punti. Due categorie "da ragazze", due "da ragazzi", una natalizia.
- **Lui vs Lei** (`lui-vs-lei.html`): i ragazzi rispondono alle domande da ragazze, le ragazze a quelle da ragazzi. 16 carte per parte.

## Come si gioca

Apri `index.html` con un doppio click: non serve installare niente. I font arrivano da Google Fonts; senza internet il sito usa quelli di sistema.

- Click su una casella per aprire la domanda.
- `Spazio` mostra la risposta, di nuovo `Spazio` (o `Esc`) torna al tabellone.
- Dopo la risposta puoi assegnare i punti a una squadra. I punteggi sono facoltativi: nomi modificabili, `+`/`−` per correggere a mano.
- La partita resta salvata nel browser anche se ricarichi la pagina. "Nuova partita" azzera tutto.

## Cambiare le domande

Le domande stanno in `data/jeopardy.js` e `data/lui-vs-lei.js`. Ogni domanda ha questa forma:

```js
{ "value": 300, "type": "multiple", "question": "...", "options": ["A", "B", "C", "D"], "answer": "B", "funFact": "..." }
```

Con `"type": "open"` non servono le `options`. In una domanda a scelta multipla `answer` deve essere uguale a una delle opzioni.

## Metterlo online

Su GitHub: Settings → Pages → Branch `main`, cartella `/ (root)`. Dopo un minuto il sito risponde su `https://uomolepre.github.io/christmas/`.
