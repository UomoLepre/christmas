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
- **Vero o falso:** affermazione sorprendente ma vera (o credibile ma falsa); due opzioni, Vero e Falso. ✅
- **Bonus:** dopo la risposta, una domanda in più che vale altri punti (es. "quanti sono?" e poi "+100 se li sapete elencare"). Nel file: `"bonus": { "points": 100, "question": "...", "answer": "..." }`. ✅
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
| Disney, Pixar & DreamWorks | confermata (al posto di Storia, scelta dall'utente) |
| Cartoni Animati & Serie TV | confermata |
| Natale | confermata |
| Giochi | confermata (domande dell'utente) |
| A tavola | confermata (galateo e cucina di casa, domande dell'utente) |

**Categorie scartate** (non riproporre):
- Troppo generiche: Musica dal 2000 · Geografia & Bandiere · Cibo dal mondo · Internet & Videogiochi · Scienza & Corpo umano
- Formato non gradito: Prima o dopo? · Loghi & Marchi · Citazioni di film · Pubblicità italiane
- "Da nonni o genitori": Animali incredibili · Italia da scoprire · Chi l'ha inventato? · Record del mondo
- Non gradite: Reality & Trash TV · Cocktail & Aperitivi · Tormentoni estivi · Sanremo
- Scartate nel secondo giro: Modi di dire · Superstizioni · Oggetti di tutti i giorni · Patente & Strada · Sport da bar e da spiaggia · Film cult · Viaggi & Aerei · Simboli & Etichette · Natale nel mondo · Fiabe & Favole · Indovina chi · Mitologia · Anni 2000 · Mondiali 2006 · Harry Potter · Indovinelli · Vero o falso · Numeri · Il primo… · Horror · Coppie famose
- Tolta dal tabellone: Storia (sostituita da Disney)

Tutte e cinque le categorie sono decise. Ordine sul tabellone: Disney, Pixar & DreamWorks · Cartoni Animati & Serie TV · Natale · Giochi · A tavola.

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
4. **A tavola, tutta la colonna** (scritta dall'utente):
   - 100, aperta: secondo il galateo, dove va il cucchiaio per il dolce? → Sopra il piatto, in orizzontale
   - 200, aperta + bonus: quanti ingredienti ha il tiramisù, senza caffè e cacao? → 4; bonus +100 per l'elenco (savoiardi, tuorli, zucchero, mascarpone)
   - 300, vero o falso: le banane che compriamo sono tutte cloni di un'unica banana → Vero (Cavendish)
   - 400, scelta multipla: secondo l'Artusi, cosa va nel ragù per renderlo più delicato? → Panna (trappola: Latte)
   - 500, aperta: quali gusti percepisce la lingua? → Dolce, salato, aspro, amaro, umami

## Jeopardy v6 (sul sito)

| | Disney, Pixar & DreamWorks | Cartoni & Serie TV | Natale | Giochi | A tavola |
|---|---|---|---|---|---|
| 100 | Pergamena del Drago in Kung Fu Panda (vuota, ti riflette) | Cane dei Simpson | Quale renna? (Freccia) | Colore della palla 15 (Marrone) | Galateo: posto del cucchiaio da dolce |
| 200 | Regno dei genitori di Fiona (Molto Molto Lontano) | Scimmietta di Ross (Marcel) | Quante renne (9) | "Come quando fuori piove" (Poker) | Ingredienti del tiramisù (4) + bonus elenco |
| 300 | Vero o falso: Nemo ha una pinna più piccola (Vero) | Soprannome di Walter White | Vacanza in "Mamma, ho perso l'aereo" (Parigi) | Indovinello sagace: Allegro Chirurgo | Vero o falso: banane tutte cloni (Vero) |
| 400 | Cosa c'è scritto sotto lo stivale di Woody (Andy) | Città che non c'è nella Casa di Carta | Santo di Babbo Natale (opzioni su richiesta) | Via più cara del Monopoly (opzioni su richiesta) | Artusi: cosa rende delicato il ragù (Panna) |
| 500 | "Non è un cane, né un lupo: sa solo cosa non è" (Balto; opzioni su richiesta) | Secondo nome di Homer (Jay) | Lingua di "Astro del ciel" (Tedesco) | Re di cuori "suicida" | Gusti della lingua (5, umami compreso) |

Domande scritte da Claude ancora da approvare: Disney 200–400, Cartoni & Serie TV, Natale 300 e 500. Scritte o corrette dall'utente: Disney 100 (Kung Fu Panda) e 500 (Balto), renne, santo, Giochi, A tavola.

## Jeopardy: tabellone 2 (sul sito) ✅

Stesse cinque categorie, domande nuove. **Approvato dall'utente casella per casella il 31/12/2026.** Il tabellone 1 resta com'è: si cambia dalla testata ("Tabellone 1" / "Tabellone 2") e ognuno ricorda le sue caselle. File: `data/jeopardy-2.js`.

| | Disney, Pixar & DreamWorks | Cartoni & Serie TV | Natale | Giochi | A tavola |
|---|---|---|---|---|---|
| 100 | Il topo di Ratatouille (Rémy) | Lumaca di SpongeBob (Gary) | Presepe: quando si mette Gesù Bambino (notte del 24) | Scopa: i quattro punti | Pasta "piccoli vermi" (Vermicelli) |
| 200 | Zoo di Madagascar (Central Park) | Perry l'ornitorinco (opzioni su richiesta) | Spiriti del Natale di Scrooge (3) | I due mazzi del Monopoly | Centilitri in una bottiglia di vino (75) |
| 300 | Drago di Hiccup (Sdentato; trappola Furia Buia) | I tre Pokémon iniziali | Smorfia: la paura (90; opzioni su richiesta) | Indovinello sagace: Tabù | Vero o falso: espresso e caffeina (Falso) |
| 400 | Numero di Saetta McQueen (95) | Furgone di Scooby-Doo (opzioni su richiesta) | Numeri su una cartella della tombola (15) | Facce opposte del dado (7) | Stagionatura minima del Parmigiano (12 mesi; opzioni su richiesta) |
| 500 | Che animale è Shifu (panda rosso; opzioni su richiesta) | Simpson: chi ha cinque dita (Dio; opzioni su richiesta, tutte figure religiose) | Pandoro: stella a 8 punte | Freccette: massimo con una freccetta (60; opzioni su richiesta) | Uova: prima cifra del codice (allevamento) |

**Cosa ha insegnato questo giro** (correzioni dell'utente alla prima stesura di Claude):
- La scala era troppo facile: più domande proposte a 200 o 400 sono scese a 100 (Rémy, vermicelli, briscola). Meglio puntare più in alto.
- "Troppo di nicchia" per il 500 di Cartoni & Serie TV: Los Pollos Hermanos, Fiat 500 di Lupin, lamette dei Peaky Blinders, Drake Ramoray, vero nome di Conan. Il 500 giusto è un dettaglio di una cosa che tutti hanno visto (le dita dei Simpson), non una serie che hanno visto in pochi.
- Piacciono le domande su carte e giochi di casa (scopa, tombola, Monopoly, freccette) e i dettagli di oggetti che si hanno in mano a Natale (pandoro, cartella della tombola).
- Scartate in questo giro (non riproporre): cipolle di Shrek · emozioni di Inside Out · regole del Genio · risate di Monsters & Co. · "Scoiattolo!" di Up · motto degli Stark · forme di Squid Game · razza di Scooby-Doo · waffle di Undici · divorzi di Ross · via dei Simpson · giorno dell'albero · doni dei Magi · Coca-Cola e Babbo Natale · cavallo di Jingle Bells · cane del Grinch · scommessa di "Una poltrona per due" · carte a Uno · tre di briscola · cavallo degli scacchi · Jenga · primiera · calcio balilla · "Buon appetito" · uovo nell'acqua · arachidi legumi · pecorino sull'amatriciana · ingredienti del pesto.

## Riserve (per sostituire al volo le domande scartate)

| Categoria | Domanda | Risposta |
|---|---|---|
| Cartoni & Serie TV | Come si chiama il papà di Nemo? | Marlin |
| Cartoni & Serie TV | In Breaking Bad, che materia insegnava Walter White? | Chimica |
| Natale | In quale paese è nata la tradizione dell'albero di Natale in casa? | Germania |
| Natale | In che lingua fu scritta "Astro del ciel"? (Tedesco · Inglese · Latino · Italiano) | Tedesco, Austria 1818 (trappola: Latino) |


## Natale in emoji

- **Niente canzoni** nelle carte nuove (scelta dell'utente).
- **Il gusto giusto:** simboli classici del Natale, riconoscibili da tutti (Pandoro, Re Magi, Rudolph, slitta, camino, Babbo Natale…). Non film di nicchia, non tradizioni di altri paesi, non cose "da adulti" (cocktail, Capodanno).
- Carte 1–10: rimaste dalla prima versione, nel loro ordine originale.
- Carte 11–24, scelte dall'utente in più giri: Pandoro · I Re Magi · La letterina a Babbo Natale · Rudolph · Le lucine dell'albero · Gli elfi di Babbo Natale · La slitta di Babbo Natale · La cioccolata calda · Il pupazzo di neve · Le palline dell'albero · Il camino · Babbo Natale · Il pacco regalo · Il carbone della Befana.
- **Scartate** (non riproporre): Love Actually, Trappola di cristallo, Gremlins, Una promessa è una promessa, L'amore non va in vacanza, Natale sul Nilo, La vita è meravigliosa, Natale in casa Cupiello, maglione brutto, mutande rosse, Babbo Natale segreto, mercatini, struffoli, vin brulé, zampone e lenticchie, torrone, pan di zenzero, cappelletti, caldarroste, mandarini, cannella, Zio Paperone, Santa Lucia, angelo, bue e asinello, Lo Schiaccianoci, zampognari, countdown di Capodanno, San Silvestro, Vigilia, messa di mezzanotte, ghirlanda, puntale, campane, palla di neve, cappello di Babbo Natale, latte e biscotti, bastoncino di zucchero, stella di Natale, agrifoglio, stella cometa, corona dell'Avvento, trenino, albero di Natale, abete, Polo Nord, Betlemme, sette e mezzo, pattinaggio, scartare i regali, rosso e verde, pigiama coordinato.
- Solo emoji diffuse: niente emoji uscite dopo il 2020, che su PC vecchi si vedono come quadratini.

## Anagrammi

- **Il gusto giusto:** parole di Natale e soprattutto **le cose che si vivono davvero durante le feste** (tredicesima, pranzo di Natale, pisolino, brindisi, petardi, ferie, shopping, saldi, discorso del Presidente). Non parole già usate negli altri giochi.
- **Formato:** lettere mescolate parola per parola, con gli spazi tra le parole; mescolamento "forte" (poche lettere al loro posto). Niente apostrofi.
- **Aiuto:** bottone "Aggiungi una lettera", che scopre la soluzione una lettera alla volta in ordine sparso; l'ultima non si regala. Nel file: `"letterHint": true`.
- Mazzo 1 (24): Stella cometa · Capodanno · Epifania · Tombola · Lenticchie · Pinocchio · Risiko · Tortellini · Pinguino · Pantofole · Tredicesima · Pranzo di Natale · Pisolino · Brindisi · Petardi · Cartolina · Ferie · Shopping · Addobbi · Discorso del Presidente · Saldi · Cotillon · Tavolata · Mezzanotte.
- **Mazzo 2** (24, ✅ approvato dall'utente il 31/12/2026; `data/anagrammi-2.js`, si sceglie dalla testata): Cinepanettone · Abbuffata · Stelle filanti · Scarpetta · Scopone · Bollicine · Digestivo · Oroscopo · Dieta · Bigliettino · Cinquina · Abbiocco · Calzini · Parcheggio · Veglione · Antipasto · Zabaione · Pensierino · Slittino · Calendario · Briciole · Suocera · Insalata russa · Petardi. Petardi è anche nel mazzo 1: l'ha voluta l'utente.
- **Scartate dal mazzo 2** (non riproporre): Scontrino, Stelline, Tovaglia rossa, Telecomando, Fila alle casse, Gruppo di famiglia, Datteri, Maratona di film, Segnaposto, Sveglia. Indicazione che ne ho ricavato io: meglio una parola sola e festosa che frasi lunghe o oggetti qualunque.
- **Scartate:** Torrone, Struffoli, Panforte, Cotechino, Spumante, Mangiatoia, Betlemme, Muschio, Agrifoglio, Vischio, Puntale, Candela, Fiocco di neve, Pettirosso, Settimana bianca, Santo Stefano, Cenone, Zampogna, Buone feste, Cenerentola, Ratatouille, Stranger Things, Squid Game, Scooby Doo, Scarabeo, Cluedo, Parmigiano, Lasagne, Snowboard, Ciaspole, Orso polare, Sciarpa, Piumone, Cappuccetto Rosso, Spiderman, Fisarmonica, Pallavolo, Pompiere, Mongolfiera, Arcobaleno, Melograno, Girasole, Groenlandia, Astronauta, Flamenco, Ombrello, Popcorn, Indigestione, Parenti, Avanzi, Mercante in fiera, Carta regalo, Frutta secca, Capitone, Nevicata, Videochiamata, Lotteria Italia, Regalo riciclato, Buoni propositi, Bilancia.

## La catena

- Sette parole, dall'alto al basso; la prima e l'ultima sono scoperte. Ogni parola si lega alla precedente e alla successiva con un modo di dire o un nome composto che tutti conoscono (albero di Natale → albero maestro → maestro di scuola).
- Catene scritte per il sito, non prese da programmi TV. Si parte da una parola delle feste, poi la catena può andare dove vuole.
- Nel file `data/catena.js`: `"words"` (in ordine) e `"links"` (il legame tra una parola e la successiva, si vede nell'area host).
- Temi attuali (10): Babbo Natale · In giardino · Sotto l'albero · Dolci · Polo Nord · Al calduccio · 6 gennaio · Dopo cena · Capodanno · Al ristorante.
- Scelte dall'utente il 31/12/2026: la 4 (Zucchero → Velo → Sposa → Abito → Sera → Buona → Fortuna) e la 10 (Conto → Corrente → Elettrica → Chitarra → Corda → Salto → Mortale). Le altre otto: ⏳ da approvare.
- **Scartate** (non riproporre): Pan → Oro → Bocca → Lupo → Mare → Frutti → Bosco ("non mi piace proprio") · Magi → Re → Leone → Cuore → Asso → Manica → Vento.

## La frase nascosta

- Una frase coperta con una categoria come indizio. Solo lettere dell'alfabeto italiano (niente J K W X Y); la punteggiatura si vede subito.
- Lettere a disposizione: 3 consonanti e 1 vocale di partenza (`"consonants"`, `"vowels"` in `data/frase.js`), modificabili durante il gioco.
- **Frasi 2-10 scelte dall'utente il 31/12/2026** (categorie comprese): proverbi, modi di dire, scioglilingua, frasi famose. Non a tema Natale: l'utente preferisce frasi che tutti conoscono.
- La categoria non deve mai contenere la parola "Trabocchetto" (richiesta dell'utente): la 5 è diventata "Proverbi", la 9 "Scioglilingua".
- Mazzo attuale: Natale con i tuoi, Pasqua con chi vuoi · Vinsero battaglie grazie alla loro foga · Spaghetti aglio, olio e peperoncino · Tutte le strade portano a Roma · Il lupo perde il pelo ma non il vizio · L'erba del vicino è sempre più verde · Prendere due piccioni con una fava · Veni, vidi, vici · Sopra la panca la capra campa · A caval donato non si guarda in bocca.
- La 1 è di Claude (⏳ da approvare); indizio "Storia" della 2 scelto da Claude, da confermare.
- Scartate (di Claude, tutte a tema feste): panettone con i canditi, maglione con le renne, Epifania, latte e biscotti, bacio sotto il vischio, tombola con i fagioli, pisolino sul divano, battaglia a palle di neve, palestra da gennaio.

## Da non fare

- Le domande della prima versione: troppo scontate o troppo di nicchia (skincare, borse di lusso, ecc.).
- Domande da quiz televisivo per adulti o da libro di scuola elementare.
- Risposte contestabili: se una fonte seria dice il contrario, la domanda si riformula o si cambia (es. "il sale è una spezia": è un minerale).
