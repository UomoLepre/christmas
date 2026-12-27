// Domande del gioco. Per cambiarle basta modificare questo file.
// Stile e regole: vedi PROFILO_DOMANDE.md
window.JEOPARDY = {
  "categories": [
    {
      "name": "Disney, Pixar & DreamWorks",
      "kind": "disney",
      "questions": [
        {
          "value": 100,
          "type": "multiple",
          "question": "Come si chiama la tigre di Jasmine in Aladdin?",
          "options": [
            "Shere Khan",
            "Rajah",
            "Abu",
            "Iago"
          ],
          "answer": "Rajah",
          "funFact": "Shere Khan è la tigre del Libro della giungla; Abu è la scimmia di Aladdin, Iago il pappagallo di Jafar."
        },
        {
          "value": 200,
          "type": "open",
          "question": "In Shrek 2, come si chiama il regno dei genitori di Fiona?",
          "answer": "Molto Molto Lontano",
          "funFact": "In originale è Far Far Away: una presa in giro di Hollywood, con tanto di scritta sulla collina."
        },
        {
          "value": 300,
          "type": "multiple",
          "question": "Vero o falso: Nemo ha una pinna più piccola dell'altra.",
          "options": [
            "Vero",
            "Falso"
          ],
          "answer": "Vero",
          "funFact": "È la sua \"pinna fortunata\": l'uovo era stato ferito nell'attacco del barracuda, all'inizio del film."
        },
        {
          "value": 400,
          "type": "open",
          "question": "In Toy Story, cosa c'è scritto sotto lo stivale di Woody?",
          "answer": "Andy",
          "funFact": "Ce l'ha scritto Andy, il suo bambino, con il pennarello: così tutti sanno di chi è."
        },
        {
          "value": 500,
          "type": "open",
          "question": "Non è un cane, né un lupo: sa solo cosa non è. Chi è?",
          "options": [
            "Zanna Bianca",
            "Balto",
            "Bolt",
            "Pongo"
          ],
          "answer": "Balto",
          "funFact": "Balto è esistito davvero: nel 1925 corse l'ultima tratta della staffetta che portò il siero contro la difterite a Nome, in Alaska. Il film del 1995 è di Amblimation, lo studio di Spielberg da cui nacque DreamWorks."
        }
      ]
    },
    {
      "name": "Cartoni Animati & Serie TV",
      "kind": "tv",
      "questions": [
        {
          "value": 100,
          "type": "multiple",
          "question": "Come si chiama il cane dei Simpson?",
          "options": [
            "Palla di Neve",
            "Piccolo Aiutante di Babbo Natale",
            "Brian",
            "Pluto"
          ],
          "answer": "Piccolo Aiutante di Babbo Natale",
          "funFact": "Homer lo adotta nel primo episodio della serie, quello di Natale. Palla di Neve è il gatto."
        },
        {
          "value": 200,
          "type": "multiple",
          "question": "In Friends, come si chiama la scimmietta di Ross?",
          "options": [
            "Abu",
            "Marcel",
            "George",
            "Bobo"
          ],
          "answer": "Marcel",
          "funFact": "Abu è la scimmia di Aladdin."
        },
        {
          "value": 300,
          "type": "open",
          "question": "In Breaking Bad, quale soprannome usa Walter White nel mondo della droga?",
          "answer": "Heisenberg",
          "funFact": "È il nome del fisico tedesco del principio di indeterminazione."
        },
        {
          "value": 400,
          "type": "multiple",
          "question": "Nella Casa di Carta i rapinatori hanno nomi di città. Quale di questi NON c'è?",
          "options": [
            "Tokyo",
            "Nairobi",
            "Parigi",
            "Denver"
          ],
          "answer": "Parigi",
          "funFact": "Ci sono anche Berlino, Mosca, Rio, Helsinki, Oslo, Lisbona, Stoccolma e Palermo."
        },
        {
          "value": 500,
          "type": "open",
          "question": "Qual è il secondo nome di Homer Simpson?",
          "answer": "Jay",
          "funFact": "Homer Jay Simpson: la J è un omaggio a Jay Ward, il creatore dei cartoni di Rocky e Bullwinkle."
        }
      ]
    },
    {
      "name": "Natale",
      "kind": "natale",
      "questions": [
        {
          "value": 100,
          "type": "multiple",
          "question": "Quale tra queste è una delle renne di Babbo Natale?",
          "options": [
            "Zampetto",
            "Coda",
            "Freccia",
            "Cannella"
          ],
          "answer": "Freccia",
          "funFact": "Freccia è il nome italiano di Dasher, la prima renna citata nella poesia del 1823."
        },
        {
          "value": 200,
          "type": "open",
          "question": "Quante sono le renne di Babbo Natale?",
          "answer": "9",
          "funFact": "Le prime 8 vengono dalla poesia di Clement C. Moore del 1823. La nona è Rudolph, quella col naso rosso, arrivata nel 1939."
        },
        {
          "value": 300,
          "type": "multiple",
          "question": "In \"Mamma, ho perso l'aereo\", dove va in vacanza la famiglia di Kevin?",
          "options": [
            "New York",
            "Parigi",
            "Londra",
            "Roma"
          ],
          "answer": "Parigi",
          "funFact": "New York è il secondo film, dove Kevin sbaglia aereo."
        },
        {
          "value": 400,
          "type": "open",
          "question": "Da quale santo deriva la figura di Babbo Natale?",
          "options": [
            "San Francesco",
            "San Nicola",
            "San Giuseppe",
            "San Martino"
          ],
          "answer": "San Nicola",
          "funFact": "San Nicola di Myra, vescovo del IV secolo, famoso per i doni ai bambini. Le sue reliquie sono a Bari."
        },
        {
          "value": 500,
          "type": "multiple",
          "question": "In che lingua fu scritta \"Astro del ciel\"?",
          "options": [
            "Latino",
            "Tedesco",
            "Inglese",
            "Italiano"
          ],
          "answer": "Tedesco",
          "funFact": "Nasce come \"Stille Nacht\", in Austria, nel 1818. La versione italiana non è una traduzione: è un testo nuovo."
        }
      ]
    },
    {
      "name": "Giochi",
      "kind": "giochi",
      "questions": [
        {
          "value": 100,
          "type": "multiple",
          "question": "Di che colore è la palla numero 15 nel biliardo?",
          "options": [
            "Nera",
            "Marrone",
            "Arancione",
            "Viola"
          ],
          "answer": "Marrone",
          "funFact": "È la gemella a strisce della 7, marrone piena. La nera è la 8."
        },
        {
          "value": 200,
          "type": "open",
          "question": "In quale gioco si usa la frase \"Come quando fuori piove\" per ricordare l'ordine dei semi?",
          "answer": "Poker (all'italiana)",
          "funFact": "Cuori, Quadri, Fiori, Picche: dal più forte al più debole. Nel Texas Hold'em invece i semi valgono tutti uguale."
        },
        {
          "value": 300,
          "type": "open",
          "question": "Indovinello: ho il cuore spezzato e le farfalle nello stomaco, ma non mi serve un fidanzato: mi serve una mano ferma. Chi sono?",
          "answer": "L'Allegro Chirurgo",
          "funFact": "Cuore spezzato e farfalle nello stomaco sono davvero due dei pezzi da estrarre. In inglese il gioco si chiama Operation, e il paziente ha un nome: Cavity Sam."
        },
        {
          "value": 400,
          "type": "open",
          "question": "Come si chiama la via più costosa del Monopoly?",
          "options": [
            "Viale dei Giardini",
            "Parco della Vittoria",
            "Largo Augusto",
            "Corso Impero"
          ],
          "answer": "Parco della Vittoria",
          "funFact": "I nomi vengono da Milano. Viale dei Giardini, la seconda più cara, era la via dove abitava Emilio Ceretti, che portò il gioco in Italia nel 1936."
        },
        {
          "value": 500,
          "type": "open",
          "question": "Qual è il seme delle carte francesi il cui re sembra suicidarsi?",
          "answer": "Cuori",
          "funFact": "Il re di cuori ha la spada dietro la testa, come se si trafiggesse: in inglese lo chiamano \"suicide king\". È anche l'unico re senza baffi."
        }
      ]
    },
    {
      "name": "A tavola",
      "kind": "tavola",
      "questions": [
        {
          "value": 100,
          "type": "open",
          "question": "Secondo il galateo, dove va messo il cucchiaio per il dolce?",
          "answer": "Sopra il piatto, in orizzontale",
          "funFact": "Il cucchiaio ha il manico verso destra; se c'è anche la forchetta da dolce, sta sotto, col manico verso sinistra."
        },
        {
          "value": 200,
          "type": "open",
          "question": "Quanti ingredienti ha il tiramisù originale, senza contare caffè e cacao?",
          "answer": "4",
          "funFact": "È la ricetta del ristorante Le Beccherie di Treviso, depositata dall'Accademia Italiana della Cucina nel 2010. Niente panna, niente albumi, niente liquore.",
          "bonus": {
            "points": 100,
            "question": "sapete dire quali sono?",
            "answer": "Savoiardi, tuorli, zucchero, mascarpone"
          }
        },
        {
          "value": 300,
          "type": "multiple",
          "question": "Vero o falso: le banane che compriamo sono tutte cloni di un'unica banana.",
          "options": [
            "Vero",
            "Falso"
          ],
          "answer": "Vero",
          "funFact": "Sono quasi tutte Cavendish: non hanno semi e si riproducono per talea, quindi sono geneticamente identiche. Per questo una sola malattia potrebbe spazzarle via, come successe negli anni '50 alla Gros Michel."
        },
        {
          "value": 400,
          "type": "multiple",
          "question": "Secondo l'Artusi, cosa si aggiunge al ragù dei maccheroni alla bolognese per renderlo più delicato?",
          "options": [
            "Latte",
            "Panna",
            "Vino rosso",
            "Zucchero"
          ],
          "answer": "Panna",
          "funFact": "Mezzo bicchiere, alla fine: è nella ricetta n. 87 de \"La scienza in cucina e l'arte di mangiar bene\" (1891). E il pomodoro, nella sua versione, non c'è."
        },
        {
          "value": 500,
          "type": "open",
          "question": "Quali sono i gusti che la lingua sa percepire?",
          "answer": "Dolce, salato, aspro, amaro e umami",
          "funFact": "La famosa mappa con le zone della lingua è un mito: ogni zona sente tutti i gusti. L'umami è il sapore \"saporito\" di parmigiano, brodo e salsa di soia."
        }
      ]
    }
  ]
};
