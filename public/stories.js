/* Profilo del portfolio, storie e blocchi delle tessere — M. Teresa Rogani / MTR Design (italiano). */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'M. Teresa Rogani',
    firstName: 'M. TERESA',
    lastName: 'ROGANI',
    location: 'MTR Design',
    timeZone: 'Europe/Rome',
    jobTitle: 'Designer e sviluppatrice front-end',
    knowsAbout: ['UI/UX Design', 'TypeScript', 'Web Audio', 'Motion design', 'CSS'],
    /* Integrazioni opzionali: lascia vuoto per la modalità demo predefinita. */
    githubUsername: '',
    contactEmail: ''
  },

  stories: {
    intro: {
      article: [
        'Sono M. Teresa Rogani: questo è il mio portfolio indipendente dedicato alle mie skill, competenze digitali e sperimentazioni interattive, collegato a MTR Design.',
        'La struttura raccoglie in tredici tessere il modo in cui unisco progettazione visiva, chiarezza d’interfaccia e sviluppo nel browser.',
        'Ogni pannello si apre in una scheda leggibile o in una demo reale: puoi testare un sequencer audio a otto step, osservare una forma d’onda parametrica e valutare la fisica di un rimbalzo.',
        'Per una panoramica rapida apri Lavori scelti oppure esplora la sezione MTR Design per conoscere il legame tra questo spazio personale e lo studio.'
      ],
      blocks: [
        { type: 'title', text: 'Ciao, sono Teresa.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' },
        { type: 'topic', label: 'Lavori scelti', to: 'work' },
        { type: 'fact', text: 'MTR Design' },
        { type: 'topic', label: 'MTR Design', to: 'years' },
        { type: 'topic', label: 'Scrivimi', to: 'hello' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Design + Codice' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Cavo telefonico arancione' }
      ]
    },

    about: {
      article: [
        'Questo spazio nasce per raccontare in modo diretto le mie competenze trasversali, affiancando la visione di MTR Design con un archivio snello e indipendente.',
        'Mi muovo tra progettazione dell’esperienza, tipografia, accessibilità e prototipazione interattiva nel browser, cercando sempre il giusto equilibrio tra cura estetica e resa tecnica.',
        'Preferisco mostrare il funzionamento concreto piuttosto che elencare aggettivi: per questo le schede integrano esempi testabili da tastiera e da touch, senza passaggi superflui.',
        'Puoi navigare liberamente tra le tessere per consultare metodo, strumenti, note tecniche e demo operative.'
      ],
      blocks: [
        { type: 'title', text: 'Chi sono' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'fact', text: 'M. Teresa Rogani' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Laboratorio', to: 'off' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' },
        { type: 'fact', text: 'Portfolio indipendente' },
        { type: 'fact', text: 'MTR Design' }
      ]
    },

    craft: {
      article: [
        'Un buon progetto digitale nasce quando forma, leggibilità e risposta ai comandi lavorano come un unico sistema.',
        'Progettazione dell’interfaccia|Parto da gerarchia visiva, griglie coerenti e tipografia solida affinché ogni schermata sia chiara fin dal primo sguardo, su desktop come su mobile.',
        'Interazione e codice|Traduco le scelte grafiche in componenti fluidi, controllabili anche da tastiera e attenti a contrasto, focus e prestazioni.',
        'Verifica concreta|Ogni prototipo integra solo ciò che serve davvero all’utente, riducendo l’attrito e mantenendo una struttura leggera e semplice da aggiornare.'
      ],
      blocks: [
        { type: 'title', text: 'Metodo' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Prova un ritmo', to: 'tape' },
        { type: 'fact', text: 'Tab + Invio' },
        { type: 'topic', label: 'Note tecniche', to: 'notes' },
        { type: 'topic', label: 'Stack', to: 'stack' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Design + Codice' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' }
      ]
    },

    tape: {
      article: [
        'Pocket Tape è un piccolo laboratorio interattivo che mostra come gestire ritmo e temporizzazione direttamente nel browser.',
        'È un sequencer a otto step basato su onde sinusoidali pure generate con Web Audio: parte immediatamente senza dover scaricare campioni esterni.',
        'Prova ad attivare o disattivare i pad e a regolare i battiti al minuto durante la riproduzione, osservando la barra bianca che segue la scansione degli step.',
        'Separare la coda sonora dall’aggiornamento grafico garantisce una scansione stabile anche quando il browser è impegnato a ridisegnare la pagina.'
      ],
      blocks: [
        { type: 'title', text: 'Pocket Tape' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Come funziona', to: 'notes' },
        { type: 'fact', text: 'Web Audio' },
        { type: 'topic', label: 'Lavori scelti', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'Signal trasforma una formula matematica leggibile in una striscia grafica SVG nitida a qualsiasi risoluzione.',
        'Ognuna delle 52 barre campiona una sinusoide veloce modulata da un coseno più lento, usando il valore assoluto affinché ogni elemento resti specchiato rispetto al centro.',
        'Aumentando il numero di cicli le increspature si infittiscono mentre l’inviluppo esterno conserva il proprio andamento morbido.',
        'È un esempio di visualizzazione essenziale e reattiva: zero dipendenze esterne, pochi nodi SVG e aggiornamento istantaneo.'
      ],
      blocks: [
        { type: 'title', text: 'Signal' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'fact', text: '52 barre' },
        { type: 'topic', label: 'Lavori scelti', to: 'work' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'code', text: 'sin(x × cicli)' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'fact', text: 'SVG' }
      ]
    },

    work: {
      article: [
        'Tre demo interattive pensate per illustrare in modo pratico competenze di progettazione dell’interazione, temporizzazione audio e grafica vettoriale.',
        'Pocket Tape|Sequencer a otto step con Web Audio nativo, gestione dei tempi in anticipo e controllo del tempo in diretta.',
        'Kickflip|Studio sul movimento dedicato a durata del volo e smorzamento dell’atterraggio per confrontare sensazioni fisiche diverse.',
        'Signal|Forma d’onda parametrica a 52 barre SVG controllata da una funzione trigonometrica semplice e immediata.'
      ],
      blocks: [
        { type: 'title', text: 'Lavori scelti' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater in salto' },
        { type: 'topic', label: 'Signal', to: 'wave' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Demo live' },
        { type: 'topic', label: 'Contatti', to: 'hello' }
      ]
    },

    skate: {
      article: [
        'Kickflip isola una domanda frequente nel motion design: perché una transizione breve può sembrare comunque lenta?',
        'Ogni salto dura esattamente 480 millisecondi in aria; ciò che varia è soltanto la quantità di energia residua che sopravvive al contatto con la linea di terra.',
        'Confronta Morbido, Medio e Rigido osservando il decadimento esponenziale dopo l’impatto e la rapidità con cui il rimbalzo si ferma.',
        'Controllare separatamente volo e smorzamento permette di regolare il peso percepito di un elemento senza snaturarne il ritmo.'
      ],
      blocks: [
        { type: 'title', text: 'Kickflip' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater in salto' },
        { type: 'topic', label: 'Leggi la nota', to: 'spring' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Lavori scelti', to: 'work' },
        { type: 'code', text: 'exp(−d × t)' }
      ]
    },

    stack: {
      article: [
        'Una sintesi indicativa delle aree tecniche e progettuali esplorate in questo portfolio collegato a MTR Design.',
        'UI/UX & CSS · 45%|Griglie responsive, gerarchie tipografiche, contrasto, stati di focus leggibili e animazioni misurate con supporto alla riduzione del movimento.',
        'JavaScript & TypeScript · 30%|Logica interattiva pulita, gestione dello stato senza sovrastrutture inutili e integrazioni API lato browser.',
        'Web Audio & SVG · 15% + Strumenti · 10%|Sintesi sonora essenziale, grafica vettoriale parametrica e attenzione a prestazioni e compatibilità.'
      ],
      blocks: [
        { type: 'title', text: 'Competenze' },
        { type: 'meter', value: 45, label: 'UI/UX & CSS' },
        { type: 'meter', value: 30, label: 'JS / TypeScript' },
        { type: 'meter', value: 15, label: 'Web Audio / SVG' },
        { type: 'meter', value: 10, label: 'Prototipazione' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'Lavori scelti', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Aree chiave' }
      ]
    },

    notes: {
      article: [
        'Ritmi stabili nel browser',
        'A 120 battiti al minuto un ottavo dura 125 millisecondi. Affidare il suono a un semplice timer del thread principale espone il ritmo a ritardi ogni volta che la pagina aggiorna il layout.',
        'Se l’audio e la grafica partono nello stesso callback, possono sembrare allineati tra loro pur perdendo regolarità rispetto al tempo reale.',
        'Pocket Tape controlla ogni 25 millisecondi l’orologio hardware Web Audio cercando gli eventi previsti nei prossimi 110 millisecondi: il suono si schedula in anticipo e il pad si illumina al frame disponibile.',
        'Una finestra di anticipo compatta assicura robustezza senza bloccare le modifiche dal vivo fatte dall’utente.'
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
        'Quando un rimbalzo sembra giusto?',
        'Nella percezione di un movimento conta spesso più il modo in cui un elemento si arresta che il tempo totale trascorso in aria.',
        'Separando la curva al punto di contatto, mezzo arco sinusoidale guida il salto mentre un secondo timer governa i rimbalzi tramite decadimento esponenziale.',
        'Le impostazioni Morbido, Medio e Rigido condividono la stessa frequenza di rimbalzo ma variano lo smorzamento, rendendo evidente quanto l’assestamento cambi il carattere dell’interfaccia.',
        'Un parametro chiaro aiuta a confrontare varianti in modo rapido e oggettivo.'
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
        'Tre riferimenti open source utili per approfondire audio nel browser, grafica e tipizzazione rigorosa.',
        'Tone.js|Riferimento chiaro per studiare transport e temporizzazione musicale nel browser, a complemento delle API Web Audio native.',
        'wasm-bindgen|Ponte essenziale per integrare moduli ad alte prestazioni in WebAssembly mantenendo interfacce pulite verso JavaScript.',
        'TypeScript|Strumento fondamentale per rendere espliciti stati, eventi e contratti tra interfaccia e logica applicativa.'
      ],
      blocks: [
        { type: 'title', text: 'Open source' },
        { type: 'external', label: 'Tone.js', href: 'https://github.com/Tonejs/Tone.js' },
        { type: 'wave', f: 5 },
        { type: 'external', label: 'wasm-bindgen', href: 'https://github.com/wasm-bindgen/wasm-bindgen' },
        { type: 'external', label: 'TypeScript', href: 'https://github.com/microsoft/TypeScript' },
        { type: 'topic', label: 'Stack', to: 'stack' },
        { type: 'topic', label: 'Progetti', to: 'work' },
        { type: 'fact', text: 'Riferimenti' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' }
      ],
      configured: {
        article: [
          'I tre repository pubblici aggiornati più di recente.',
          'Ogni scheda apre il codice direttamente su GitHub con la documentazione di progetto.',
          'Per provare subito le demo interattive torna a Lavori scelti.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'wave', f: 5 },
          { type: 'topic', label: 'Stack', to: 'stack' },
          { type: 'topic', label: 'Lavori scelti', to: 'work' },
          { type: 'topic', label: 'Contatti', to: 'hello' },
          { type: 'fact', text: 'Codice sorgente' },
          { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' },
          { type: 'fact', text: 'MTR Design' }
        ]
      }
    },

    years: {
      article: [
        'Questo portfolio nasce come spazio personale e indipendente di M. Teresa Rogani, collegato al percorso creativo e progettuale di MTR Design.',
        'Obiettivo del sito|Offrire una vetrina agile e leggibile dedicata alle competenze operative: struttura visiva, cura tipografica, accessibilità e interazioni nel browser.',
        'Connessione con MTR Design|Le idee esplorate in questi laboratori alimentano identità visive, prototipi digitali e interfacce su misura pensate per comunicare con chiarezza.',
        'Se vuoi confrontarti su un progetto o approfondire le mie competenze, usa la scheda Dimmi ciao per salvare o preparare un messaggio.'
      ],
      blocks: [
        { type: 'title', text: 'MTR Design' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' },
        { type: 'fact', text: 'M. Teresa Rogani' },
        { type: 'topic', label: 'Lavori scelti', to: 'work' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'topic', label: 'Scrivimi', to: 'hello' },
        { type: 'fact', text: 'Spazio indipendente' },
        { type: 'topic', label: 'Stack', to: 'stack' },
        { type: 'wave', f: 5 }
      ]
    },

    off: {
      article: [
        'Accanto ai progetti principali, mi piace coltivare piccoli esperimenti rapidi che tengono allenato l’occhio e l’ascolto.',
        'Griglie editoriali|Esplorazioni ispirate a poster e pubblicazioni stampate, tradotte in layout flessibili che restano leggibili su qualsiasi schermo.',
        'Micro-interazioni|Prove brevi su transizioni, stati di focus e ritmo dei comandi per rendere ogni gesto naturale e prevedibile.',
        'Suono e luce|Riferimenti visivi e sonori che aiutano a dare personalità agli oggetti digitali senza appesantire l’esperienza.'
      ],
      blocks: [
        { type: 'title', text: 'Laboratorio' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Cavo telefonico arancione' },
        { type: 'fact', text: 'Ispirazioni' },
        { type: 'topic', label: 'Suona il loop', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Chi sono', to: 'about' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Lettore Pocket Tape' },
        { type: 'fact', text: 'MTR Design' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' }
      ]
    },

    hello: {
      article: [
        'Raccontami il progetto, la competenza che stai cercando o l’idea su cui vorresti confrontarti.',
        'Per iniziare in modo concreto puoi indicare l’obiettivo principale, i dispositivi di riferimento e le tempistiche desiderate.',
        'Quando il contatto email non è configurato in locale, il modulo lavora in modalità demo e salva una bozza di testo sul tuo dispositivo senza inviare dati all’esterno.',
        'Grazie per aver esplorato il portfolio indipendente di M. Teresa Rogani, collegato a MTR Design.'
      ],
      blocks: [
        { type: 'title', text: 'Dimmi ciao' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Cavo telefonico arancione' },
        { type: 'fact', text: 'MTR Design' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Ritratto creativo rappresentativo del portfolio' },
        { type: 'wave', f: 5 }
      ]
    }
  }
};
