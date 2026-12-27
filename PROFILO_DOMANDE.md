# Profilo delle domande

Regole per scrivere e correggere le domande dei giochi. Si aggiorna man mano che decidiamo insieme.
Stato: **v5**. Le voci con ❓ aspettano una risposta; quelle con ⏳ sono scelte provvisorie, già applicate al sito, da confermare.

## Pubblico

- Serata tra amici, PC collegato alla TV, si risponde a voce.
- **Ragazzi e ragazze di 20-30 anni**, gruppo misto. ✅
- Niente roba da nerd di internet (meme, videogiochi di nicchia), niente roba "da genitori o nonni" (curiosità da enciclopedia, record, invenzioni, geografia scolastica). ✅

## Stile

- **Né scontate né impossibili.** La risposta deve far dire "ma certo!" o "lo sapevo!", non "e chi lo sa".
- **Curiosità con un appiglio.** Si parte da qualcosa che tutti conoscono (le renne, Babbo Natale) e si chiede il dettaglio che pochi ricordano.
- **Il tema non va consumato.** Nella categoria Natale si possono fare una o due domande sulle renne, non cinque. Si gira su tradizioni, cibo, film, canzoni, storia del Natale.

## Il gusto giusto (dal modello dell'utente) ✅

- **Cose che tutti hanno vissuto o toccato con mano:** giochi da tavolo, carte, biliardo, l'infanzia, frasi che si dicono a tavola. Non nozioni da libro.
- **Angolazione furba:** si chiede il dettaglio a cui nessuno ha mai fatto caso (il colore della 15, il re di cuori che "si suicida", la frase per ricordare i semi).
- **Si indovina anche ragionando o ricordando una scena**, non serve aver studiato.

## Formato

- **Scelta multipla:** 4 opzioni.
  - Una è giusta.
  - Una è una **trappola**: sembra ovvia o carina, ma è sbagliata (es. un nome a tema cibo tipo "Cannella" tra le renne).
  - Le altre due sono plausibili.
- **Indovinello:** breve e **sagace**: un doppio senso o un gioco di parole, non una descrizione piatta. ✅
  - No: "sono sdraiato, mi operi con una pinzetta, se sbagli mi si accende il naso".
  - Sì: "ho il cuore spezzato e le farfalle nello stomaco, ma non mi serve un fidanzato: mi serve una mano ferma".
- **Aperta con opzioni su richiesta:** la domanda è aperta, ma c'è il tasto "Mostra le opzioni" se nessuno la sa. Nel file: `"type": "open"` più `"options"`. ✅
- **Risposta aperta:** quando la risposta è breve (un numero, un nome, una parola). Se esistono due risposte "giuste", sono scritte tutte e due (es. "8, 9 con Rudolph").
- **Fatti verificati.** Niente leggende spacciate per verità.
- **Fun fact:** una riga dopo la risposta, che aggiunge una curiosità o spiega la trappola. ✅
- **Una sola risposta giusta:** anche quando si potrebbe contare in due modi, si sceglie una risposta (es. renne: 9, Rudolph compreso). ✅
- **Mix per categoria:** ⏳ circa 3 domande a scelta multipla e 2 aperte.

## Difficoltà nel Jeopardy

**Più difficile della prima scala** ✅: anche le 100 non devono essere scontate.

| Valore | Chi la sa |
|---|---|
| 100 | la maggior parte, ma serve pensarci |
| 200 | metà del gruppo |
| 300 | qualcuno |
| 400 | uno o due |
| 500 | serve ragionare o avere fortuna |

## Jeopardy: categorie

| Categoria | Stato |
|---|---|
| Storia | confermata |
| Cartoni Animati & Serie TV | confermata |
| Natale | confermata |
| Giochi | confermata (domande dell'utente) |
| A tavola | confermata (cibo di casa visto di sbieco) |

**Categorie scartate** (non riproporre):
- Troppo generiche: Musica dal 2000 · Geografia & Bandiere · Cibo dal mondo · Internet & Videogiochi · Scienza & Corpo umano
- Formato non gradito: Prima o dopo? · Loghi & Marchi · Citazioni di film · Pubblicità italiane
- "Da nonni o genitori": Animali incredibili · Italia da scoprire · Chi l'ha inventato? · Record del mondo
- Non gradite: Reality & Trash TV · Cocktail & Aperitivi · Tormentoni estivi · Sanremo

Tutte e cinque le categorie sono decise. Ordine sul tabellone: Storia · Cartoni Animati & Serie TV · Natale · Giochi · A tavola.

## Domande approvate (esempi di riferimento)

1. **Natale, scelta multipla:** "Quale tra queste è una delle renne di Babbo Natale?"
   - Opzioni: Zampetto · Coda · **Freccia** · Cannella (trappola a tema cibo).
   - Risposta: Freccia (in inglese Dasher).
2. **Natale, risposta aperta:** "Quante sono le renne di Babbo Natale?"
   - Risposta: 8, come nella poesia di Clement C. Moore del 1823; 9 contando Rudolph, arrivato nel 1939. **Risposta giusta: 9** (decisione dell'utente).
3. **Giochi, tutta la colonna** (scritta dall'utente):
   - 100, scelta multipla: Di che colore è la palla numero 15 nel biliardo? → Marrone (trappola: Nera, che è la 8)
   - 200, aperta: In quale gioco si usa "Come quando fuori piove" per l'ordine dei semi? → Poker all'italiana
   - 300, indovinello: ho il cuore spezzato e le farfalle nello stomaco, ma non mi serve un fidanzato: mi serve una mano ferma → L'Allegro Chirurgo
   - 400, aperta con opzioni su richiesta: la via più costosa del Monopoly → Parco della Vittoria (trappola: Viale dei Giardini)
   - 500, aperta: il seme delle carte francesi il cui re "si suicida" → Cuori

## Jeopardy v5 (sul sito)

| | Storia | Cartoni & Serie TV | Natale | Giochi | A tavola |
|---|---|---|---|---|---|
| 100 | Primo imperatore romano (Augusto) | Cane dei Simpson | Quale renna? (Freccia) | Colore della palla 15 (Marrone) | Formaggio della carbonara (Pecorino; trappola Parmigiano) |
| 200 | Durata Guerra dei Cent'anni (116) | Scimmietta di Ross (Marcel) | Quante renne (9) | "Come quando fuori piove" (Poker) | Da chi prende il nome la Margherita |
| 300 | Caduta Impero d'Occidente (476) | Soprannome di Walter White | Vacanza in "Mamma, ho perso l'aereo" (Parigi) | Indovinello: Allegro Chirurgo | Bucatini vs spaghetti (il buco) |
| 400 | Re d'Italia nel 1946 (Umberto II) | Città che non c'è nella Casa di Carta | Santo di Babbo Natale (San Nicola; opzioni su richiesta) | Via più cara del Monopoly (opzioni su richiesta) | Colore delle olive nere acerbe (opzioni su richiesta) |
| 500 | Primo voto alle donne (Nuova Zelanda) | Secondo nome di Homer (Jay) | Lingua di "Astro del ciel" (Tedesco) | Re di cuori "suicida" | Quale frutto è una bacca (Banana; trappola Fragola) |

Domande scritte da Claude ancora da approvare: tutte tranne le due sulle renne e la colonna Giochi.

## Riserve (per sostituire al volo le domande scartate)

| Categoria | Domanda | Risposta |
|---|---|---|
| Storia | In che anno Colombo arrivò in America? | 1492 |
| Storia | Chi scoprì la penicillina? (Fleming · Pasteur · Curie · Koch) | Fleming (trappola: Pasteur) |
| Cartoni & Serie TV | Come si chiama il papà di Nemo? | Marlin |
| Cartoni & Serie TV | In Breaking Bad, che materia insegnava Walter White? | Chimica |
| Natale | In quale paese è nata la tradizione dell'albero di Natale in casa? | Germania |
| Natale | In che lingua fu scritta "Astro del ciel"? (Tedesco · Inglese · Latino · Italiano) | Tedesco, Austria 1818 (trappola: Latino) |


## Da non fare

- Le domande della prima versione: troppo scontate o troppo di nicchia (skincare, borse di lusso, ecc.).
- Domande da quiz televisivo per adulti o da libro di scuola elementare.
