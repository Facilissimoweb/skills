/* Profilo del portfolio, storie e blocchi secondari delle tessere (in italiano). */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Mina Ko',
    firstName: 'MINA',
    lastName: 'KO',
    location: 'Londra, UK',
    timeZone: 'Europe/London',
    jobTitle: 'Sviluppatrice software',
    knowsAbout: ['Web Audio', 'Rust', 'TypeScript', 'Motion design'],
    /* Integrazioni opzionali: lascia vuoto per la modalità demo predefinita. */
    githubUsername: '',
    contactEmail: ''
  },

  stories: {
    intro: {
      article: [
        'Sono la sviluppatrice che i team chiamano quando un’interfaccia è curata nei dettagli ma sembra ancora leggermente fuori tempo.',
        'Lavoro in autonomia da East London. Quasi ogni giorno mi muovo tra lo schizzo di un designer, la lamentela ostinata di un musicista e un portatile datato che fatica a tenere fluido il browser.',
        'Una volta una percussionista mi ha confessato di dover fissare il tasto di avvio solo per assicurarsi che il tocco fosse stato registrato. Ora testo chiedendo alle persone di far partire un pattern, distogliere lo sguardo e modificarlo alla cieca.',
        'Se mi stai valutando per un progetto, apri prima Pocket Tape. Suona un ritmo, leggi come lo scheduler evita la deriva e osserva il compromesso scelto. La sezione Esperienza raccoglie i prodotti più ampi che ho realizzato.'
      ],
      blocks: [
        { type: 'title', text: 'Ciao, sono Mina.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'topic', label: 'I miei progetti', to: 'work' },
        { type: 'fact', text: 'East London' },
        { type: 'topic', label: 'Esperienza', to: 'years' },
        { type: 'topic', label: 'Scrivimi', to: 'hello' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Bassista. Senza fretta.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Cavo telefonico arancione' }
      ]
    },

    about: {
      article: [
        'Il primo apparecchio che ho smontato è stato un registratore a cassette quattro piste del 1998 le cui note basse slittavano continuamente.',
        'All’inizio davo la colpa alla mia mano sulla tastiera. Poi ho registrato un singolo accordo di synth tenuto fermo, ho alzato completamente le dita e ho sentito l’intonazione oscillare da sola. Ho messo una goccia di vernice su una bobina di plastica e ne ho osservato la rotazione irregolare.',
        'Dopo aver passato luglio a tendere la cinghia di gomma, l’intonazione si è finalmente stabilizzata. Chi non conosceva quel difetto non lo avrebbe notato, ma io lo sentivo subito. Nel mio primo codice audio ho aggiunto di nuovo una leggera manopola di oscillazione.',
        'Quello stesso registratore è ancora su una mensola sopra il monitor. Ci incido gli appunti di studio e, ogni tanto, la sua piccola deriva rimane nel mix.'
      ],
      blocks: [
        { type: 'title', text: 'Primo smontaggio' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'fact', text: 'Deck del 1998' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Registrazioni', to: 'off' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'fact', text: 'Quattro piste' },
        { type: 'fact', text: 'East London' }
      ]
    },

    craft: {
      article: [
        'Al primo soundcheck metto un solo comando davanti alla batterista per vedere se lo preme senza pensarci.',
        'Quando definisco uno strumento, costruisco il ciclo più breve possibile tra l’apertura e il suono. Carico una patch, scelgo una voce e la suono due volte. Collego prima l’audio dal vivo nel browser, poi rifinisco pannelli, cursori e cornice grafica.',
        'Subito dopo metto da parte il trackpad. Seguo lo spostamento del focus da tastiera, verifico che la barra spaziatrice non attivi due volte un pad e controllo l’arresto con una mano sola. Poi ripeto tutto mentre la pagina ridisegna una forma d’onda fitta.',
        'Ogni sprint si chiude con una build suonabile, una breve nota sui compromessi fatti e uno script che copre il caso limite più insidioso. Questo argine permette al design di iterare senza riaprire vecchi bug.'
      ],
      blocks: [
        { type: 'title', text: 'Un solo tocco.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Prova un ritmo', to: 'tape' },
        { type: 'fact', text: 'Tab + Invio' },
        { type: 'topic', label: 'Note sul tempo', to: 'notes' },
        { type: 'topic', label: 'I miei tool', to: 'stack' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Al soundcheck' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' }
      ]
    },

    tape: {
      article: [
        'Volevo un taccuino tascabile per quei brevi istanti tra cogliere un groove per strada e dimenticarlo.',
        'Ho realizzato un sequencer a otto step che gira direttamente nel browser. Il loop iniziale nasce dal suono di un campanello di bicicletta a un incrocio. La riproduzione usa onde sinusoidali pure, così l’audio parte subito senza scaricare campioni.',
        'Prova a spegnere lo step quattro e ad accendere il cinque: l’accento si sposta in avanti di un ottavo. Cambia il tempo durante il loop e segui la barra bianca che scorre sotto i pad.',
        'Il primo prototipo guidava il suono usando i fotogrammi dello schermo, quindi ogni layout pesante faceva inciampare il ritmo. Separare i due orologi ha risolto il problema: i colpi imminenti vengono messi in coda con leggero anticipo, mentre la parte grafica si allinea con naturalezza.'
      ],
      blocks: [
        { type: 'title', text: 'Pocket Tape' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Come funziona', to: 'notes' },
        { type: 'fact', text: 'Web Audio' },
        { type: 'topic', label: 'Tutti i progetti', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'L’anteprima di un brano doveva stare accanto al titolo su uno schermo da telefono, ma tracciare ogni campione creava un blocco unico.',
        'Per questo studio ho sostituito l’audio registrato con una formula prevedibile. Ognuna delle 52 barre campiona un seno veloce moltiplicato per un coseno più lento, usando il valore assoluto affinché ogni barra si specchi con precisione dal centro.',
        'Aumenta il numero di cicli: le increspature rapide si infittiscono lungo la striscia mentre la curva ampia resta stabile grazie all’onda più lenta.',
        'Questo resta uno studio visivo. In un vero editor audio manterrei il picco più alto per ogni fettina, perché campionare un singolo istante può saltare un colpo secco di rullante tra due barre vicine.'
      ],
      blocks: [
        { type: 'title', text: 'Signal' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'fact', text: '52 barre' },
        { type: 'topic', label: 'Tutti i progetti', to: 'work' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'code', text: 'sin(x × cicli)' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'fact', text: 'SVG' }
      ]
    },

    work: {
      article: [
        'Tre esperimenti mirati nel browser che ho progettato e scritto per rispondere a dubbi concreti nati in progetti reali.',
        'Pocket Tape · 2026|Può un sequencer web mantenere un groove stabile mentre l’interfaccia resta carica? Modifica il ritmo dal vivo, poi apri la nota tecnica per vedere la gestione dei due orologi.',
        'Kickflip · 2025|Perché una transizione breve può sembrare comunque lenta? Ho fatto atterrare uno skateboard lungo lo stesso arco in tre modi diversi per valutare gli ultimi fotogrammi.',
        'Signal · 2024|Quanti dettagli audio sopravvivono in una striscia sottile su mobile? Ho distillato due onde incrociate in 52 barre nitide rendendo esplicita la regola di campionamento.'
      ],
      blocks: [
        { type: 'title', text: 'Lavori scelti' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater in salto' },
        { type: 'topic', label: 'Signal', to: 'wave' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: '2024–26' },
        { type: 'topic', label: 'Contatti', to: 'hello' }
      ]
    },

    skate: {
      article: [
        'Io e un designer continuavamo ad accorciare la durata di un’animazione, ma l’oggetto sembrava comunque pesante all’impatto.',
        'Ho costruito questo studio sul movimento per isolare ciò che rende scattante un’azione. Ogni salto dura esattamente 480 millisecondi in aria; cambia soltanto l’energia che sopravvive al contatto con il suolo.',
        'Confronta l’impostazione morbida con quella rigida osservando le ruote mentre toccano la linea. Un seno smorzato definisce ogni rimbalzo e lo smorzamento decide quanto velocemente si esaurisce l’oscillazione residua.',
        'Mantenere l’intero arco di volo riducendo il rimbalzo superfluo ha dato all’atterraggio peso e nitidezza reali, senza affrettare la rotazione in aria che ci piaceva già.'
      ],
      blocks: [
        { type: 'title', text: 'Kickflip' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater in salto' },
        { type: 'topic', label: 'Leggi la nota', to: 'spring' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Tutti i progetti', to: 'work' },
        { type: 'code', text: 'exp(−d × t)' }
      ]
    },

    stack: {
      article: [
        'Queste percentuali rispecchiano un mese tipo dedicato a un campionatore per le prove. La ripartizione cambia in base al livello che richiede attenzione.',
        'TypeScript · 45%|Definisco insieme il routing dei pad, i tasti rapidi e le modifiche di sessione così clic e scorciatoie da tastiera condividono sempre lo stesso percorso di codice.',
        'Rust · 30%|Scrivo in Rust il taglio dei campioni e le routine DSP per avere unit test rapidi, poi espongo al browser un ponte WebAssembly essenziale.',
        'CSS · 15% e Python · 10%|CSS governa la geometria fluida dei pad e gli anelli di focus ben visibili. Piccoli script Python sintetizzano toni di riferimento per verificare la posizione dei picchi disegnati.'
      ],
      blocks: [
        { type: 'title', text: 'Il mio stack' },
        { type: 'meter', value: 45, label: 'TypeScript' },
        { type: 'meter', value: 30, label: 'Rust' },
        { type: 'meter', value: 15, label: 'CSS' },
        { type: 'meter', value: 10, label: 'Python' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'I miei progetti', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Un mese tipo' }
      ]
    },

    notes: {
      article: [
        'Ritmi stabili nel browser',
        'A 120 battiti al minuto un ottavo dura 125 millisecondi. Avevo collegato un timer standard per avviare ogni nota e sembrava impeccabile finché non ho trascinato la finestra.',
        'I timer del thread principale finiscono in coda dietro al lavoro di layout, quindi le note arrivano in ritardo. Evidenziare un pad e attivare il suono nello stesso callback li faceva sembrare sincronizzati anche quando il groove perdeva colpi.',
        'Pocket Tape controlla ogni 25 millisecondi l’orologio hardware dell’audio cercando gli eventi previsti nei prossimi 110 millisecondi. Il suono viene pianificato con precisione al campione mentre l’evidenziazione visiva si aggiorna al primo frame libero.',
        'Perché fermare l’anticipo a 110 ms? Una finestra più ampia resiste a blocchi peggiori, ma congela troppi battiti prima che chi suona possa spegnere un pad. Le modifiche dal vivo devono rispondere subito.'
      ],
      blocks: [
        { type: 'title', text: 'Ritmi stabili' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'fact', text: '125 ms' },
        { type: 'topic', label: 'Suonalo', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Nota successiva', to: 'spring' },
        { type: 'fact', text: '120 bpm' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'Progetti', to: 'work' }
      ]
    },

    spring: {
      article: [
        'Quando un rimbalzo rapido sembra giusto?',
        'Una volta misuravo la velocità del salto dal decollo fino all’ultimo fotogramma fermo. Uno skater che stava provando la demo ha indicato un istante molto precedente: le ruote erano già a terra mentre il movimento indugiava ancora.',
        'Ho diviso la curva esattamente al contatto con il suolo. Mezzo arco di seno guida la tavola in aria; all’impatto parte un secondo timer da zero che scala l’altezza del rimbalzo tramite decadimento esponenziale.',
        'Le modalità morbida e rigida condividono la stessa distanza temporale tra i rimbalzi. Cambia solo l’altezza visibile del secondo salto. Aumentando abbastanza lo smorzamento, il tremolio finale quasi scompare.',
        'Ora confrontiamo i pesi di atterraggio fianco a fianco prima di tagliare la durata del volo, offrendo al designer un solo parametro pulito da valutare.'
      ],
      blocks: [
        { type: 'title', text: 'Atterraggio netto' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater in salto' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Provalo', to: 'skate' },
        { type: 'code', text: 'exp(−d × t)' },
        { type: 'topic', label: 'Prima nota', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'topic', label: 'Progetti', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    github: {
      article: [
        'Tre librerie open source che consulto regolarmente quando progetto audio nel browser o strumenti interattivi.',
        'Tone.js|Studio i meccanismi del suo transport ogni volta che ragiono sulla pianificazione musicale. Pocket Tape chiama direttamente l’orologio nativo Web Audio per mantenere leggero il sorgente a otto step.',
        'wasm-bindgen|Il mio riferimento abituale per passare fettine audio tra Rust e JavaScript in modo pulito, controllando soprattutto dove avvengono le copie in memoria.',
        'TypeScript|Mi affido a union discriminate rigorose così ogni comando di sessione ha un gestore esplicito. I link qui aprono direttamente i repository originali di ciascun progetto.'
      ],
      blocks: [
        { type: 'title', text: 'Open source' },
        { type: 'external', label: 'Tone.js', href: 'https://github.com/Tonejs/Tone.js' },
        { type: 'wave', f: 5 },
        { type: 'external', label: 'wasm-bindgen', href: 'https://github.com/wasm-bindgen/wasm-bindgen' },
        { type: 'external', label: 'TypeScript', href: 'https://github.com/microsoft/TypeScript' },
        { type: 'topic', label: 'Il mio stack', to: 'stack' },
        { type: 'topic', label: 'Progetti', to: 'work' },
        { type: 'fact', text: 'WASM' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' }
      ],
      configured: {
        article: [
          'I tre repository pubblici su cui ho lavorato più di recente.',
          'Ogni scheda apre il codice dal vivo su GitHub, completo di note sull’architettura e comandi locali per avviare la build in autonomia.',
          'Per provare subito le demo interattive qui, apri Lavori scelti. La nota sul tempo spiega il doppio orologio di Pocket Tape e quella sul movimento approfondisce l’atterraggio di Kickflip.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'wave', f: 5 },
          { type: 'topic', label: 'Il mio stack', to: 'stack' },
          { type: 'topic', label: 'I miei progetti', to: 'work' },
          { type: 'topic', label: 'Contatti', to: 'hello' },
          { type: 'fact', text: 'Codice sorgente' },
          { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
          { type: 'fact', text: 'Londra' }
        ]
      }
    },

    years: {
      article: [
        'Cinque anni dedicati a creare strumenti nel browser per musicisti: prima in uno studio di prodotto, ora in modo indipendente.',
        '2024–26 · Sviluppatrice indipendente|In una sala prove il Wi-Fi cadeva continuamente durante le sessioni. Ho progettato un campionatore offline-first con persistenza su IndexedDB, pad tattili e temporizzazione Web Audio. Il nostro test di rilascio era diretto: staccare il cavo, ricaricare la scheda e continuare a suonare.',
        '2021–24 · Front-end engineer|Ho realizzato editor multitraccia per forme d’onda e stanze di ascolto sincronizzate, collaborando con i designer affinché i musicisti potessero delimitare i loop da tastiera e condividere timestamp precisi in diretta.',
        'Nel prossimo progetto mi piacerebbe contribuire a plasmare uno strumento audio o un editor creativo dal primo schizzo d’interazione fino al lancio.'
      ],
      blocks: [
        { type: 'title', text: '21—26' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'fact', text: 'Indipendente' },
        { type: 'topic', label: 'I miei lavori', to: 'work' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Scrivimi', to: 'hello' },
        { type: 'fact', text: 'Londra, UK' },
        { type: 'topic', label: 'Il mio stack', to: 'stack' },
        { type: 'wave', f: 5 }
      ]
    },

    off: {
      article: [
        'Sul bus notturno verso casa mi annoto i suoni della strada che vorrei campionare, anche se i momenti più nitidi svaniscono quasi sempre prima del ritorno.',
        'Lunedì · Mare Street|Un autobus a due piani è passato sopra una grata di ferro vibrante: prima un tonfo sordo, poi uno scatto metallico nitido. Ho aspettato il bus successivo e li ho registrati entrambi.',
        'Mercoledì · Un cavo telefonico|Ho appoggiato un’estremità contro il corpo del basso e ho pizzicato la spirale arancione con una matita. Il pickup ha catturato una lunga risonanza elastica impercettibile a orecchio nudo.',
        'Venerdì · Tre campanelli di bici|Ho battuto il loro ritmo irregolare dentro Pocket Tape tornando a casa. Il synth suona sinusoidi pure, ma quella pausa prima del terzo trillo rispecchia esattamente il mio ricordo.'
      ],
      blocks: [
        { type: 'title', text: 'Fuori orario' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Cavo telefonico arancione' },
        { type: 'fact', text: 'Mare Street' },
        { type: 'topic', label: 'Suona il loop', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Primo smontaggio', to: 'about' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'fact', text: 'East London' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' }
      ]
    },

    hello: {
      article: [
        'Raccontami cosa bisogna suonare o costruire e dove l’interfaccia rallenta chi la usa.',
        'Un buon messaggio iniziale potrebbe essere: “La nostra batterista riesce ad avviare i loop con il mouse, ma ha bisogno di entrambe le mani libere. Possiamo prototipare un pedale prima delle prove di maggio?”',
        'Indica i dispositivi o browser di destinazione, chi fa parte del team e le eventuali tempistiche di lancio. Condividere un primo prototipo o un budget indicativo mi aiuta a proporti un primo passo concreto.',
        'Vivo a Londra e sono disponibile sia per prototipi mirati sia per collaborazioni di sviluppo più lunghe.'
      ],
      blocks: [
        { type: 'title', text: 'Dimmi ciao' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Cavo telefonico arancione' },
        { type: 'fact', text: 'Londra, UK' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'wave', f: 5 }
      ]
    }
  }
};
