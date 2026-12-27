# Il gran quiz di Natale

Giochi a quiz per una serata di Natale tra amici: si collega il PC alla TV, uno clicca e tutti rispondono a voce.

- **Jeopardy** (`jeopardy.html`): 5 categorie × 5 domande, da 100 a 500 punti. Due categorie "da ragazze", due "da ragazzi", una natalizia.
- **Lui vs Lei** (`lui-vs-lei.html`): i ragazzi rispondono alle domande da ragazze, le ragazze a quelle da ragazzi. 16 carte per parte.
- **Indovina la domanda** (`indovina-la-domanda.html`): sullo schermo appare la risposta, bisogna trovare la domanda. 24 carte, Natale e cultura pop.
- **Natale in emoji** (`natale-in-emoji.html`): film, canzoni e tradizioni natalizie da indovinare dalle emoji. 24 carte.
- **Anagrammi di Natale** (`anagrammi.html`): parole natalizie con le lettere mescolate e una sola lettera di aiuto. 24 carte.

## Come si gioca

Apri `index.html` con un doppio click: non serve installare niente. I font arrivano da Google Fonts; senza internet il sito usa quelli di sistema.

- Click su una casella per aprire la domanda.
- `Spazio` mostra la risposta, di nuovo `Spazio` (o `Esc`) torna al tabellone.
- Dopo la risposta puoi assegnare i punti a una squadra. I punteggi sono facoltativi: nomi modificabili, `+`/`−` per correggere a mano, a passi di 50.
- La partita resta salvata nel browser anche se ricarichi la pagina. "Nuova partita" azzera tutto.

## Aspetto

Il tema predefinito riprende i quiz show di riferimento: lavagna scura, cornice e numeri oro, sfondo caldo da taverna. Addobbi su tutte le pagine: ghirlanda di abete con lucine e fiocchi, alberelli fatti di palline, neve e agrifoglio sui tabelloni. Dalla pagina iniziale si può passare al tabellone blu classico; la scelta resta salvata.

## Cambiare le domande

Le domande stanno nei file della cartella `data/`, uno per gioco. Ogni domanda ha questa forma:

```js
{ "value": 300, "type": "multiple", "question": "...", "options": ["A", "B", "C", "D"], "answer": "B", "funFact": "..." }
```

Con `"type": "open"` non servono le `options`. In una domanda a scelta multipla `answer` deve essere uguale a una delle opzioni.

## Metterlo online

Su GitHub: Settings → Pages → Branch `main`, cartella `/ (root)`. Dopo un minuto il sito risponde su `https://uomolepre.github.io/christmas/`.
