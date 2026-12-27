# Profilo delle domande

Regole per scrivere e correggere le domande dei giochi. Si aggiorna man mano che decidiamo insieme.
Stato: **bozza v4**. Le voci con ❓ aspettano una risposta; quelle con ⏳ sono scelte provvisorie, già applicate al sito, da confermare.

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
- **Indovinello:** breve e semplice, descrive la cosa senza nominarla (es. l'Allegro Chirurgo). ✅
- **Aperta con opzioni su richiesta:** la domanda è aperta, ma c'è il tasto "Mostra le opzioni" se nessuno la sa. Nel file: `"type": "open"` più `"options"`. ✅
- **Risposta aperta:** quando la risposta è breve (un numero, un nome, una parola). Se esistono due risposte "giuste", sono scritte tutte e due (es. "8, 9 con Rudolph").
- **Fatti verificati.** Niente leggende spacciate per verità.
- **Fun fact:** una riga dopo la risposta, che aggiunge una curiosità o spiega la trappola. ✅
- **Più risposte valide:** se la risposta dipende da come la si conta, valgono tutte e due. ⏳ (es. renne: 8 o 9)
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
| ❓ categoria 5 | sul sito c'è ancora Musica dal 2000, da sostituire |

**Categorie scartate** (non riproporre):
- Troppo generiche: Musica dal 2000 · Geografia & Bandiere · Cibo dal mondo · Internet & Videogiochi · Scienza & Corpo umano
- Formato non gradito: Prima o dopo? · Loghi & Marchi · Citazioni di film · Pubblicità italiane
- "Da nonni o genitori": Animali incredibili · Italia da scoprire · Chi l'ha inventato? · Record del mondo
- Non gradite: Reality & Trash TV · Cocktail & Aperitivi · Tormentoni estivi · Sanremo

❓ La quinta categoria va trovata nello stesso spirito di Giochi.

## Domande approvate (esempi di riferimento)

1. **Natale, scelta multipla:** "Quale tra queste è una delle renne di Babbo Natale?"
   - Opzioni: Zampetto · Coda · **Freccia** · Cannella (trappola a tema cibo).
   - Risposta: Freccia (in inglese Dasher).
2. **Natale, risposta aperta:** "Quante sono le renne di Babbo Natale?"
   - Risposta: 8, come nella poesia di Clement C. Moore del 1823; 9 contando Rudolph, arrivato nel 1939. Valgono tutte e due.
3. **Giochi, tutta la colonna** (scritta dall'utente):
   - 100, scelta multipla: Di che colore è la palla numero 15 nel biliardo? → Marrone (trappola: Nera, che è la 8)
   - 200, aperta: In quale gioco si usa "Come quando fuori piove" per l'ordine dei semi? → Poker all'italiana
   - 300, indovinello: sono sdraiato, mi operi con una pinzetta, se sbagli mi si accende il naso → L'Allegro Chirurgo
   - 400, aperta con opzioni su richiesta: la via più costosa del Monopoly → Parco della Vittoria (trappola: Viale dei Giardini)
   - 500, aperta: il seme delle carte francesi il cui re "si suicida" → Cuori

## Jeopardy v4 (sul sito)

| | Storia | Cartoni Animati & Serie TV | Natale |
|---|---|---|---|
| 100 | Primo imperatore romano (Augusto; trappola Giulio Cesare) | Cane dei Simpson (Piccolo Aiutante di Babbo Natale; trappola Palla di Neve) | Quale renna? (Freccia; trappola Cannella) |
| 200 | Durata della Guerra dei Cent'anni (116; trappola 100) | Scimmia di Ross in Friends (Marcel; trappola Abu) | Quante renne (8, o 9 con Rudolph) |
| 300 | Caduta dell'Impero romano d'Occidente (476) | Soprannome di Walter White (Heisenberg) | Dove va la famiglia in "Mamma, ho perso l'aereo" (Parigi; trappola New York) |
| 400 | Re d'Italia nel 1946 (Umberto II; trappola Vittorio Emanuele III) | Città che NON c'è nella Casa di Carta (Parigi) | Santo da cui nasce Babbo Natale (San Nicola; trappola San Francesco) |
| 500 | Primo paese col voto alle donne (Nuova Zelanda; trappola Regno Unito) | Secondo nome di Homer (Jay) | Lingua originale di "Astro del ciel" (Tedesco; trappola Latino) |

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
