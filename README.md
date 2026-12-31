# Il gran quiz di Natale

Giochi a quiz per una serata di Natale tra amici: si collega il PC alla TV, uno clicca e tutti rispondono a voce.

- **Jeopardy** (`jeopardy.html`): 5 categorie × 5 domande, da 100 a 500 punti. Due categorie "da ragazze", due "da ragazzi", una natalizia.
- **Lui vs Lei** (`lui-vs-lei.html`): i ragazzi rispondono alle domande da ragazze, le ragazze a quelle da ragazzi. 16 carte per parte.
- Jeopardy e Anagrammi hanno due versioni: **Tabellone 1 / 2** e **Mazzo 1 / 2**, da scegliere nella testata (o con `?set=1`, `?set=2`). Si apre l'ultima; le vecchie restano in `data/jeopardy.js` e `data/anagrammi.js`, le nuove in `data/jeopardy-2.js` e `data/anagrammi-2.js`.
- **Indovina la domanda** (`indovina-la-domanda.html`): sullo schermo appare la risposta, bisogna trovare la domanda. 24 carte, Natale e cultura pop.
- **Natale in emoji** (`natale-in-emoji.html`): film, canzoni e tradizioni natalizie da indovinare dalle emoji. 24 carte.
- **La catena** (`la-catena.html`): sette parole legate una all'altra, la prima e l'ultima già scoperte. Si sceglie se partire dall'alto o dal basso (o si clicca la parola che si vuole), poi si scopre una lettera alla volta o la parola intera. 10 catene in `data/catena.js`.
- **La frase nascosta** (`la-frase-nascosta.html`): una frase coperta e un indizio. La squadra chiama un numero di consonanti e di vocali (regolabile con − e +), poi prova a leggerla. 10 frasi in `data/frase.js`.
- **Anagrammi di Natale** (`anagrammi.html`): parole natalizie con le lettere mescolate e una sola lettera di aiuto. 24 carte.

## Come si gioca

Apri `index.html` con un doppio click: non serve installare niente. I font arrivano da Google Fonts; senza internet il sito usa quelli di sistema.

- Click su una casella per aprire la domanda.
- `Spazio` mostra la risposta, di nuovo `Spazio` (o `Esc`) torna al tabellone.
- Le squadre si creano nella pagina iniziale (fino a 9): nome, `+`/`−` a passi di 50, "Azzera punteggi" per ricominciare la classifica.
- I punteggi valgono per tutta la serata: ogni gioco mostra le stesse squadre in basso. Dopo la risposta compaiono i bottoni "Punti a": nel Jeopardy valgono quanto la casella, negli altri giochi 100.
- Tutto resta salvato nel browser anche se ricarichi la pagina. "Nuova partita" ricopre le carte di quel gioco, ma non tocca i punteggi delle squadre.

## Area host

Nella home, il bottone "Area host" chiede una password (`admin`) e apre `soluzioni.html`: tutte le domande di tutti i giochi con risposta, opzioni, bonus e curiosità, da tenere aperta sul telefono o su un altro schermo mentre si conduce. Non è una protezione vera, perché le risposte stanno comunque nei file del sito: serve solo a non farle vedere per sbaglio.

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
