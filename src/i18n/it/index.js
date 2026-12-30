import faq from './faq.js'
import assistant from './assistant.js'
import seo from './seo.js'
import legal from './legal.js'

export default {
  ...faq,
  ...assistant,
  ...seo,
  ui: {
    google: 'Continua con Google',
    email: 'Oppure usa l’email',
    navigation: 'Navigazione principale',
    openMenu: 'Apri menu',
    closeMenu: 'Chiudi menu',
    mobileNav: 'Navigazione mobile',
    language: 'Lingua',
    ai: 'IA',
    tryNow: 'Prova ora',
    openApp: 'Apri Slay',
    copyTransaction: 'Copia ID transazione',
    cancelPlan: 'Annulla abbonamento',
    notFound: 'Pagina non trovata',
    home: 'Torna alla home',
    sessionExpired: 'Sessione scaduta. Accedi di nuovo.',
    unknownError: 'Errore sconosciuto',
    connectionError: 'Connessione al server assente',
    loginError: 'Accesso non riuscito',
    registerError: 'Registrazione non riuscita',
    openError: 'Impossibile aprire Slay',
    imageAlt: 'App Slay con il gestore e l’elenco dei progetti',
  },
  legal,
  routes: {
    faq: 'FAQ',
    pricing: 'Prezzi',
    contacts: 'Contattaci',
    terms: 'Termini di servizio',
    privacyPolicy: 'Informativa sulla privacy',
    refundPolicy: 'Politica di rimborso',
    feature: 'Funzionalità',
    download: 'Scarica',
  },
  buttons: {
    download: 'Scarica',
    downloadFor: 'Scarica per',
    login: 'Accedi',
    logout: 'Esci',
    signUp: 'Registrati',
    profile: 'Profilo',
    edit: 'Modifica',
    save: 'Salva',
    cancel: 'Annulla',
    send: 'Inviare',
    delete: 'Eliminare',
    start: 'Inizia la prova gratuita',
    choose: 'Scegli {data}',
    renew: 'Rinnova {data}',
    confirm: 'Conferma',
    continue: 'Continua',
    explore: 'Esplora la sezione {data}',
  },
  inputData: {
    firstName: 'Nome',
    email: 'Email',
    password: 'Password',
    passwordConfirmation: 'Conferma la password',
    name: 'Nome',
    message: 'Messaggio',
    agreeTos: 'Ho letto e accetto i',
    agreePrivacy: 'l’Informativa sulla privacy',
  },
  validation: {
    required: 'Questo campo è obbligatorio',
    notValid: 'Questo campo non è valido',
    passwordMismatch: 'Le password non corrispondono',
    minLength: 'La lunghezza minima è di {min} caratteri',
  },
  pages: {
    home: {
      title: {
        note: 'Launcher intelligente',
        title: 'Apri l’intero ambiente di sviluppo in pochi secondi',
        description: 'Tieni progetti, app, commenti, password e risposte accessibili in un unico posto. Inizia a lavorare senza perdere tempo a cercare strumenti, link e credenziali.',
        list: [
          {
            title: 'Gestione dei progetti',
            description: 'Mantieni organizzati i progetti del team, i link e il contesto. Passa da un ambiente di lavoro all’altro senza perdere il filo.'
          },
          {
            title: 'Accessi salvati',
            description: 'Conserva in sicurezza password, credenziali e link importanti. Trova ciò che ti serve senza cercare nelle chat.'
          },
          {
            title: 'Routine semplificata',
            description: 'Riduci le configurazioni ripetitive e i continui passaggi da uno strumento all’altro. Dedica meno tempo alla preparazione e più al lavoro.'
          },
          {
            title: 'Avvio immediato',
            description: 'Apri insieme gli strumenti, le app e le schede giuste. Inizia la giornata senza dover ricreare ogni volta la configurazione.'
          },
        ],
      },
      workspace: {
        note: 'Controllo dell’ambiente di lavoro',
        title: 'Tutto ciò che serve al tuo progetto, sempre a portata di mano',
        description: 'Smetti di cercare progetti, riaprire strumenti e copiare comandi da vecchie note. Slay mantiene organizzato il tuo ambiente di lavoro e lo rende pronto all’uso da un unico posto.',
        society: {
          title: 'Ideale per:',
          list: [
            {
              title: 'Sviluppatori',
              description: 'Avvia l’intero ambiente di sviluppo con un solo clic.'
            },
            {
              title: 'Tester QA',
              description: 'Passa più velocemente tra ambienti di test e progetti.'
            },
            {
              title: 'Responsabili di progetto',
              description: 'Mantieni organizzati risorse, link e documentazione dei progetti.'
            },
            {
              title: 'Ingegneri DevOps',
              description: 'Gestisci strumenti, credenziali e ambienti senza configurazioni ripetitive.'
            },
          ],
        }
      },
      distinction: {
        note: 'Costo del flusso di lavoro',
        title: 'Quanto ti costa un flusso di lavoro frammentato?',
        description: 'Invece di pagare separatamente launcher, gestori di password, client SSH e strumenti da riga di comando, scegli un unico ambiente di lavoro che li riunisca tutti.',
        competitors: {
          title: 'Il conto del tuo flusso di lavoro attuale',
          subtitle: 'Totale: $155–$371/anno',
          list: [
            {
              title: 'Client SSH/SFTP',
              price: '$120/anno'
            },
            {
              title: 'Archivio password',
              price: '$36/anno'
            },
            {
              title: 'Terminale smart',
              price: '$180/anno'
            },
            {
              title: 'Avvio spazio',
              price: '$60/anno'
            },
            {
              title: 'Setup manuale',
              price: 'ogni settimana'
            },
            {
              title: 'Cambio contesto',
              price: 'ogni giorno'
            },
          ],
        },
        features: {
          title: 'Spazio Slay',
          subtitle: 'al mese',
          list: [
            {
              title: 'Progetti',
            },
            {
              title: 'App',
            },
            {
              title: 'Comandi',
            },
            {
              title: 'Credenziali',
            },
            {
              title: 'Server',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Database',
            },
          ],
        }
      },
      subsequence: {
        note: 'Flusso di lavoro con un clic',
        title: 'Quanti passaggi servono prima di iniziare davvero a lavorare?',
        description: 'Ogni progetto parte da cartelle, app, credenziali, server, comandi e contesto. Slay trasforma tutta questa configurazione in un unico avvio dell’ambiente di lavoro.',
        before: {
          note: 'Prima di Slay',
          badge: 'Da ripetere ogni mattina',
          list: [
            {
              title: 'Trovare la cartella del progetto',
            },
            {
              title: 'Aprire l’IDE corretto',
            },
            {
              title: 'Avviare le app necessarie',
            },
            {
              title: 'Cercare le credenziali',
            },
            {
              title: 'Connettersi tramite SSH/SFTP',
            },
            {
              title: 'Eseguire i comandi salvati',
            },
            {
              title: 'Riaprire note e contesto',
            },
          ],
        },
        after: {
          note: 'Con Slay',
          title: 'Avvia l’ambiente di lavoro',
          subtitle: '1 avvio dell’ambiente di lavoro',
          list: [
            {
              title: 'Progetti',
            },
            {
              title: 'App',
            },
            {
              title: 'Comandi',
            },
            {
              title: 'Credenziali',
            },
            {
              title: 'Server',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Contesto',
            },
          ],
        }
      },
      aliases: {
        note: 'Comandi intelligenti',
        title: 'Alias dei comandi',
        description: 'I comandi lunghi non dovrebbero essere tenuti a memoria. Se li copi spesso da note, cronologia del terminale o README, probabilmente la routine richiede già troppa attenzione. In Slay puoi salvarli come alias brevi ed eseguirli quando ti servono.',
        before: {
          badge: 'Da ripetere ogni giorno',
          description: 'сd /Users /find /var/log -type f -name \'*.log\' -mtime +30 -exec gzip -9 {} \\; && tar -czvf /backup/logs_$(date +%Y%m%d).tar.gz /var/log/*.gz | tee -a /var/log/backup.log | mail -s "Backup done $(date +%Y-%m-%d)" admin@example.com && echo \'Done\' >> /var/log/cron.log'
        },
        after: {
          badge: 'Più semplice ogni giorno',
          description: 'Slay_build_linux',
        },
      },
      passwords: {
        note: 'Credenziali di progetto',
        title: 'Gestore di password',
        subtitle: 'Gli accessi al progetto sono troppo spesso sparsi tra chat, note e browser',
        description: 'Password, chiavi API, account di test e accessi a pannelli di amministrazione e servizi diventano rapidamente difficili da gestire. Slay conserva i dati sensibili vicino al progetto e li protegge con una password principale e la crittografia.',
        list: [
          {
            icon: 'shield',
            title: 'Crittografia AES-256-GCM affidabile',
            subtitle: 'Massima protezione delle credenziali grazie a standard di crittografia avanzati.'
          },
          {
            icon: 'lock',
            title: 'Protezione con password principale',
            subtitle: 'I tuoi dati sono crittografati con una password principale unica, conosciuta solo da te.'
          },
          {
            icon: 'folder',
            title: 'Struttura gerarchica delle cartelle',
            subtitle: 'Organizza password e dati sensibili in pratiche cartelle e sottocartelle.'
          },
          {
            icon: 'verified_user',
            title: 'Archiviazione sicura di qualsiasi informazione',
            subtitle: 'Conserva non solo password, ma anche note, chiavi API e altri dati sensibili.'
          },
        ]
      },
      cta: {
        title: 'Gestione dei server',
        description: 'Gli accessi al progetto sono troppo spesso sparsi tra chat, note e browser. Cercare le credenziali, aprire il client, connettersi, raggiungere la cartella corretta e trasferire un file è una routine ripetitiva. Slay semplifica la connessione al server e la gestione dei file del progetto da un unico ambiente di lavoro.',
        banner: {
          title: 'Pronto a smettere di perdere tempo ancora prima di iniziare a lavorare?',
          subtitle: 'Inizia a usare Slay oggi',
        },
      },
    },
    features: {
      projectsManager: {
        title: 'Gestione progetti',
        subtitle: 'La ricerca di un progetto non dovrebbe far parte dello sviluppo',
        description: 'Non dovresti ricordare dove è archiviato ogni progetto né cercarlo tra i progetti recenti del tuo IDE. Slay tiene tutto il tuo lavoro a portata di mano.',
        list: [
          {
            title: 'AGGIUNGI I TUOI PROGETTI',
            description: 'Aggiungi le cartelle dei progetti a Slay e organizzale per profilo. Non dovrai più cercare la directory giusta prima di iniziare a lavorare.',
          },
          {
            title: 'SCEGLI IL TUO IDE',
            description: 'Aggiungi le applicazioni che usi per aprire le cartelle dei progetti — VS Code, WebStorm, PhpStorm, Cursor o qualsiasi altro editor. Conservale nell’elenco “Apri con” e scegli lo strumento giusto quando avvii un progetto da Slay.',
          },
          {
            title: 'CREA PROFILI DI LAVORO',
            description: 'Raggruppa i progetti per cliente, team o flusso di lavoro. Cambia profilo quando cambia il contesto e tieni a portata di mano i progetti, le applicazioni, i comandi e gli accessi necessari.',
          },
          {
            title: 'IMPOSTAZIONI DEL PROGETTO',
            description: 'Imposta l’applicazione preferita per ogni progetto. Scegli una volta l’IDE o l’editor e Slay aprirà automaticamente il progetto con quell’applicazione la volta successiva.',
          },
        ],
        cta: {
          title: 'Accesso ai progetti',
          description: 'Connettiti al server giusto senza reinserire indirizzi IP, porte o password. Mantieni cartelle di progetto, dati di accesso, comandi salvati e connessioni ai server in un unico ambiente di lavoro. Rinomina i progetti in Slay in base al tuo flusso di lavoro: le cartelle originali sul computer rimarranno invariate.'
        }
      },
      launcherWorkspace: {
        title: 'Avvio dell’ambiente di lavoro',
        note: "IL TUO AMBIENTE DI LAVORO, PRONTO CON UN CLIC",
        description: 'Salva le applicazioni che usi per ogni flusso di lavoro. Cambia profilo, avvia la selezione salvata e inizia a lavorare senza riconfigurare tutto.',
        home: {
          start: 'INIZIO DELLA GIORNATA DI LAVORO',
          end: 'Un clic<br> per iniziare',
        },
        about: {
          title: 'Aggiungi le applicazioni che usi già',
          description: 'Trascina applicazioni e collegamenti in Slay. Nomi, percorsi e icone disponibili vengono aggiunti automaticamente al profilo attivo.',
          note: 'AGGIUNGI APPLICAZIONI',
          step1: 'PASSAGGIO 1 — TRASCINA',
          step2: 'PASSAGGIO 2 — PRONTO',
          list: [
            {
              title: 'Nessuna configurazione manuale',
            },
            {
              title: 'Aggiunte al profilo attivo',
            },
            {
              title: 'Pronte per essere selezionate o avviate',
            },
          ],
        },
        steps: {
          title: 'Configura una volta. <br>Avvia con un clic.',
          description: 'Scegli le applicazioni che usi in ogni sessione. Slay ricorda la tua selezione, così il tuo ambiente di lavoro abituale è pronto ogni volta che torni.',
          note: 'AMBIENTE DI LAVORO CON UN CLIC',
          extra: 'Niente ricerche nei menu. Niente avvio delle stesse applicazioni una alla volta.',
          list: [
            {
              title: 'Scegli le applicazioni di tutti i giorni',
            },
            {
              title: 'Slay ricorda la tua selezione',
            },
            {
              title: 'Fai clic su Open Selected',
            },
          ],
        },
        profiles: {
          title: 'Cambia profilo. <br>Cambia ambiente di lavoro.',
          description: 'Ogni profilo conserva il proprio elenco di applicazioni e la selezione salvata. Passa da un flusso di lavoro all’altro senza riconfigurare gli stessi strumenti.',
          note: 'PROFILI',
          list: [
            {
              title: 'APP DEL PROFILO + SELEZIONE QUOTIDIANA SALVATA',
            },
            {
              title: 'APP DEL PROFILO + SELEZIONE QUOTIDIANA SALVATA',
            },
            {
              title: 'APP DEL PROFILO + SELEZIONE QUOTIDIANA SALVATA',
            },
          ],
        },
        essential: {
          title: 'Avvia l’essenziale. <br>Tieni il resto a portata di mano.',
          description: 'Le applicazioni selezionate si avviano insieme con Open Selected. Lascia deselezionati gli strumenti che usi occasionalmente e avviali singolarmente quando ti servono.',
          note: 'STRUMENTI QUOTIDIANI E OCCASIONALI',
          list: [
            {
              title: 'PRONTI PER OGNI SESSIONE',
              subtitle: 'Mantieni selezionati gli strumenti di tutti i giorni e avvia l’intera selezione insieme.'
            },
            {
              title: 'DISPONIBILI QUANDO SERVONO',
              subtitle: 'Avvia gli strumenti che usi occasionalmente uno alla volta con il pulsante Play.'
            },
          ],
        },
        platforms: {
          title: 'Il tuo ambiente di lavoro, sulla tua piattaforma',
          description: 'Crea e avvia la tua selezione di applicazioni su Windows, macOS e Ubuntu.',
        },
        cta: {
          title: 'Ogni ambiente di lavoro a un clic di distanza',
          subtitle: 'Crea un profilo per ogni modo di lavorare e tieni pronte le applicazioni giuste per ogni sessione.',
        }
      },
      consoleAliases: {
        title: 'Alias della console',
        note: 'Esegui i comandi dal terminale',
        description: 'Assegna un nome chiaro ai comandi ricorrenti in Slay, poi eseguili dal terminale senza riscrivere ogni volta il comando completo. Salva un comando una volta. Eseguilo da qualsiasi terminale.',
        home: {
          subtitle: 'Gestisci in Slay → Esegui nel terminale',
        },
        about: {
          title: 'Smetti di ricostruire i comandi a memoria',
          description: 'I lunghi comandi SSH, i percorsi dei progetti e le catene di comandi possono essere difficili da ricordare e facili da digitare male. Salva il comando esatto una volta e riutilizzalo con un nome che riconosci.',
          note: 'MENO COSE DA RICORDARE',
          before: 'INSERIMENTO MANUALE',
          after: 'CON GLI ALIAS DELLA CONSOLE',
          notice: 'Salva il comando completo una volta. Poi eseguilo per nome.'
        },
        steps: {
          title: 'Da comando ricorrente ad alias riutilizzabile',
          note: 'COME FUNZIONA',
          list: [
            {
              title: 'Salva un comando',
              description: 'Seleziona «Aggiungi nuovo alias» in Slay, assegna all’alias un nome facile da ricordare e inserisci il comando esatto da eseguire.',
              extra: {
                btn: 'Aggiungi nuovo alias',
                title: 'Nome: start-dev',
                subtitle: 'Comando',
                code: 'cd ~/Projects/shop/frontend && npm run dev',
              },
            },
            {
              title: 'Eseguilo dal terminale',
              description: 'Usa la CLI di Slay e il nome dell’alias invece di inserire di nuovo il comando completo.',
              code: 'slay run start-dev',
            },
            {
              title: 'Hai dimenticato il nome? Sceglilo dall’elenco',
              description: 'slay alias list mostra tutti i tuoi alias con i relativi comandi: scegli quello giusto con le frecce e premi Invio.',
              code: 'slay alias list',
            },
          ],
        },
        management: {
          title: 'Trova facilmente i comandi ricorrenti',
          description: 'Crea, cerca, modifica, copia ed elimina i comandi salvati da un unico elenco organizzato in Slay.',
          note: 'RICERCA PER NOME: MOBILE',
          listContent: [
            {
              title: 'GESTIONE DEI COMANDI',
            },
            {
              title: 'I TUOI ALIAS SALVATI',
            },
          ],
          list: [
            {
              title: 'Cerca gli alias per nome',
              icon: 'search',
            },
            {
              title: 'Modifica i nomi degli alias e i comandi',
              icon: 'edit',
            },
            {
              title: 'Copia un nome o il comando completo',
              icon: 'content_copy',
            },
            {
              title: 'Elimina gli alias che non ti servono più',
              icon: 'delete',
            },
          ],
        },
        tasks: {
          title: 'Un nome per ogni attività ripetitiva',
          description: 'Salva i comandi per le attività ricorrenti di sviluppo e amministrazione, poi richiama ciascuno con un nome facile da ricordare.',
          note: 'LE TUE ATTIVITÀ RICORRENTI',
          notice: 'Gli esempi mostrano alias creati dagli utenti, non modelli integrati in Slay.',
          list: [
            {
              title: 'AVVIA IL PROGETTO',
              icon: 'code',
              command: 'start-dev',
              saved: 'cd ~/Projects/shop/frontend && npm run dev',
              code: 'slay run start-dev',
            },
            {
              title: 'MIGRAZIONI IN DOCKER',
              icon: 'storage',
              command: 'migrate',
              saved: 'cd ~/Projects/shop && docker compose exec app php artisan migrate',
              code: 'slay run migrate',
            },
            {
              title: 'VERSIONE DI NODE.JS',
              icon: 'swap_horiz',
              command: 'node 20',
              saved: 'nvm use 20',
              code: 'slay run node 20',
            },
            {
              title: 'LOG DAL SERVER',
              icon: 'dns',
              command: 'prod-logs',
              saved: 'ssh deploy@shop.example.com "tail -f /var/www/shop/storage/logs/laravel.log"',
              code: 'slay run prod-logs',
            },
          ],
        },
        arguments: {
          title: 'Aggiungi argomenti quando servono',
          description: 'Tutto ciò che scrivi dopo il nome dell’alias viene aggiunto alla fine del comando salvato.',
          subtitle: 'Un solo alias per ogni caso: artisan migrate, artisan tinker, artisan queue:work — cambiano solo gli argomenti.',
          note: 'ARGOMENTI',
          content: {
            before: 'COMANDO SALVATO · ALIAS ARTISAN',
            after: 'ESECUZIONE CON ARGOMENTI',
            result: 'COSA VIENE ESEGUITO',
          },
        },
        commands: {
          title: 'Concatena i passaggi che ripeti',
          description: 'Salva una sequenza di comandi del terminale con un unico nome. L’operatore && esegue il passo successivo solo se il precedente è riuscito: se la build fallisce, nessun file viene caricato sul server.',
          note: 'CATENE DI COMANDI',
          subtitle: 'Gli strumenti usati da un comando salvato devono essere già installati e disponibili nel terminale dell’utente.',
          notice: 'Se un alias cambia la cartella o l’ambiente del terminale corrente (cd, nvm use, export), serve l’integrazione con la shell di Slay. L’app desktop la installa automaticamente: dopo l’installazione apri una volta una nuova finestra del terminale. La sintassi delle catene dipende dalla shell: Windows PowerShell 5.1 non ha &&.',
          card: {
            title: 'COMANDO SALVATO',
            command: "cd ~/Projects/shop && npm run build && scp -r dist deploy{'@'}staging.shop.example.com:/var/www/shop/",            list: [
              {
                title: 'Alias',
                command: 'release-staging',
              },
              {
                title: 'Esegui',
                command: 'slay run release-staging',
              },
            ],
          },
        },
        search: {
          title: 'Non ricordi il nome? L’elenco è a portata di mano.',
          description: 'slay alias list mostra tutti gli alias del profilo CLI corrente insieme ai loro comandi. Scegli quello giusto con le frecce e premi Invio. Hai sbagliato il nome in slay run? L’elenco si apre da solo.',
          notice: 'Scegli tra gli alias disponibili nel profilo CLI corrente.',
          note: 'ELENCO DEGLI ALIAS NEL TERMINALE',
        },
        profiles: {
          title: 'Separa i gruppi di comandi per profilo',
          description: 'Gli alias della console usano il profilo selezionato nella CLI di Slay. Cambia profilo nella CLI per accedere ai comandi salvati per un altro contesto.',
          notice: 'L’app desktop e la CLI di Slay selezionano i profili in modo indipendente.',
          note: 'PROFILI CLI',
          list: [
            {
              title: 'LAVORO: SHOP',
              command: 'slay run start-dev',
              subtitle: 'ESEMPI DI ALIAS IN QUESTO PROFILO CLI',
              commandsList: ['start-dev', 'migrate', 'artisan', 'prod-logs'],
            },
            {
              title: 'PROGETTO PERSONALE',
              command: 'slay run start',
              subtitle: 'ESEMPI DI ALIAS IN QUESTO PROFILO CLI',
              commandsList: ['start', 'test', 'deploy', 'db-shell'],
            },
          ],
          switchCommand: 'slay profile use "Progetto personale"',
          listCommands: ['slay profile', 'slay profile list', 'slay profile use "nome-profilo"'],
        },
        faq: {
          title: 'Domande frequenti',
          note: 'DOMANDE COMUNI',
          list: [
            {
              title: 'Che cos’è un alias della console?',
              description: 'Un alias della console è un comando del terminale salvato con un nome. Gestisci gli alias in Slay e li esegui tramite lo strumento da riga di comando di Slay.',
            },
            {
              title: 'Come eseguo un alias?',
              description: 'Digita slay run <nome-alias> nel terminale. I nomi con spazi funzionano con o senza virgolette e maiuscole e minuscole non contano.',
            },
            {
              title: 'Posso eseguire un alias senza tenere aperto Slay?',
              description: 'Sì. Basta accedere una volta all’app Slay, poi puoi chiudere la finestra. La CLI riceve gli alias dal server di Slay, quindi serve una connessione a Internet.',
            },
            {
              title: 'Cosa faccio se non ricordo il nome di un alias?',
              description: 'Esegui slay alias list e scegli l’alias con le frecce. Se sbagli il nome in slay run, l’elenco si apre da solo.',
            },
            {
              title: 'Un alias può accettare argomenti aggiuntivi?',
              description: 'Sì. Tutto ciò che scrivi dopo il nome dell’alias, opzioni comprese, viene aggiunto alla fine del comando salvato. Le eccezioni sono --print-command e -h/--help, gestite da Slay stesso.',
            },
            {
              title: 'Un alias può contenere più comandi?',
              description: 'Sì. Un alias può memorizzare una catena di comandi. La sintassi e il comportamento dipendono dagli strumenti e dalla shell usati dal comando.',
            },
            {
              title: 'Un alias può cambiare la directory corrente?',
              description: 'Sì, tramite l’integrazione con la shell di Slay. L’app desktop la installa automaticamente; dopo l’installazione apri una volta una nuova finestra del terminale.',
            },
            {
              title: 'Gli alias sono collegati ai profili?',
              description: 'Sì. Gli alias disponibili nella CLI di Slay provengono dal profilo attualmente selezionato nella CLI. L’app desktop e la CLI selezionano i profili in modo indipendente.',
            },
            {
              title: 'Posso vedere un comando prima di eseguirlo?',
              description: 'Sì. slay run <nome-alias> --print-command mostra il comando preparato senza eseguirlo.',
            },
            {
              title: 'Funziona nel terminale del mio IDE?',
              description: 'Sì. Gli alias funzionano nel terminale integrato di VS Code, PhpStorm e altri IDE: basta aprire una nuova scheda del terminale.',
            },
            {
              title: 'Posso creare un alias dal terminale?',
              description: 'No. Gli alias si creano, modificano ed eliminano nell’app Slay; la CLI li esegue.',
            },
            {
              title: 'Quali shell sono supportate?',
              description: 'zsh, bash, PowerShell, cmd e Git Bash su macOS, Windows e Linux. Scrivi ogni alias con la sintassi della shell da cui lo esegui.',
            },
          ],
        },
        cta: {
          title: 'Tieni i comandi ricorrenti a portata di mano',
          subtitle: 'Salva i comandi che vuoi riutilizzare ed eseguili per nome dal terminale.',
          command: 'slay run your-next-command'
        }
      },
      passwords: {
        title: 'Password',
        note: 'PASSWORD · ARCHIVIO CIFRATO',
        home: {
          title: 'Tieni le tue credenziali in ordine e al sicuro',
          description: 'Conserva nomi utente, password, segreti e dati di accesso in un archivio cifrato. Organizzali per profilo, cartella, progetto, cliente o uso personale.',
          list: [
            {
              title: 'Crittografia sul tuo dispositivo',
              icon: 'lock'
            },
            {
              title: 'Organizzazione su misura',
              icon: 'folder'
            },
            {
              title: 'Copia senza mostrare la password',
              icon: 'near_me'
            },
            {
              title: 'Integrazione con SSH/SFTP',
              icon: 'dns'
            },
          ]
        },
        security: {
          title: 'Una sola password principale protegge il tuo archivio',
          description: 'La password principale è distinta da quella del tuo account Slay. Serve a cifrare e decifrare l’archivio in locale sul tuo dispositivo.',
          note: 'SICUREZZA',
          safety: {
            title: 'Crittografia prima del salvataggio',
            description: 'Nomi utente, URL, password, segreti e descrizioni vengono cifrati sul tuo dispositivo prima di essere salvati. Slay non può leggerne il contenuto in chiaro.',
            list: ['Il tuo dispositivo', 'Dati cifrati', 'Server Slay'],
            notice: {
              title: 'COME VENGONO SALVATE LE CARTELLE',
              description: 'I nomi delle cartelle e la loro gerarchia vengono salvati in chiaro sui server di Slay.'
            },
          },
          features: {
            title: 'Una password per tutti i profili',
            list: ['Almeno 8 caratteri', 'Da inserire due volte durante la configurazione', 'Una sola password principale per tutti i profili', 'Distinta dalla password del tuo account Slay'],
            notice: {
              title: 'Hai dimenticato la password principale? Usa il codice di recupero',
              description: 'Quando crei la password principale, Slay ti invia un codice di recupero via email. Usalo per impostare una nuova password principale e accedere di nuovo all’archivio esistente.'
            }
          },
          notice: {
            title: 'CONSERVA LA PASSWORD E IL CODICE',
            description: 'Se perdi sia la password principale sia il codice di recupero, nessuno, nemmeno Slay, può recuperare l’archivio.'
          }
        },
        steps: {
          title: 'Dalla configurazione alla credenziale che cerchi',
          note: 'COME FUNZIONA',
          list: [
            {
              title: 'Sblocca il tuo archivio',
              description: 'Inserisci la password principale per accedere alle voci cifrate.'
            },
            {
              title: 'Aggiungi e organizza',
              description: 'Salva un nome utente, un URL, una password o un segreto e aggiungi una descrizione, se vuoi.'
            },
            {
              title: 'Trova e copia',
              description: 'Cerca la voce e copia il dato che ti serve senza mostrare la password.'
            },
          ],
          notice: {
            title: 'Tutti i dati di accesso in un solo posto',
            description: 'Tieni i dati di accesso personali e di lavoro in un unico archivio cifrato, così non devi cercarli tra note, documenti, messaggi e file.',
            path: 'Note / Documenti / Messaggi / File',
            code: 'Slay Passwords'
          }
        },
        organize: {
          title: 'Organizza le credenziali come preferisci',
          description: 'Dividi le credenziali per profilo e usa cartelle e sottocartelle all’interno di ciascun profilo. Usa la ricerca per trovare la voce o la cartella che ti serve.',
          note: 'ORGANIZZAZIONE E RICERCA',
          types: [
            {
              title: 'Profili',
              description: 'Lavoro · Progetto del cliente · Personale'
            },
            {
              title: 'Cartelle e sottocartelle',
              description: 'Staging · Produzione · Server · Personale'
            },
            {
              title: 'Voci',
              description: 'API di staging · Database · Accesso SSH'
            },
          ],
          examples: [
            {
              title: 'Cartelle e sottocartelle',
              description: 'Esplora le sottocartelle e gestiscile direttamente nell’archivio.'
            },
            {
              title: 'Un profilo per ogni gruppo di credenziali',
              list: ['Lavoro', 'Progetto del cliente', 'Personale']
            },
            {
              title: 'Cerca tra i dati delle voci',
              description: 'Cerca per nome, URL, nome utente o descrizione.'
            },
          ],
          contexts: [
            {
              title: 'Credenziali dedicate a ogni contesto',
              description: [
                'Ogni profilo di lavoro di Slay conserva le proprie voci. Una sola password principale sblocca l’archivio in tutti i profili dello stesso account Slay.',
                'Usa cartelle e sottocartelle per organizzare le voci per progetto, cliente, ambiente o uso personale.'
              ]
            },
            {
              title: 'Cerca per nome, URL, nome utente o descrizione',
              description: [
                'Puoi cercare in tutte le cartelle del profilo corrente. La ricerca per cartella ti aiuta a orientarti nella struttura dell’archivio.',
                'La ricerca non esamina il contenuto delle password.'
              ]
            },
          ],
          instructions: [
            {
              title: 'Copia senza mostrare la password',
              description: 'Copia la password nascosta direttamente negli appunti.'
            },
            {
              title: 'Mostra la password quando serve',
              description: 'Usa l’icona a forma di occhio quando vuoi vedere la password.'
            },
            {
              title: 'Cerca senza esporre i segreti',
              description: 'La ricerca non include il contenuto delle password.'
            },
          ],
        },
        integration: {
          title: 'Usa le credenziali salvate per SSH/SFTP',
          description: 'Salva una password o una passphrase mentre crei una connessione SSH/SFTP oppure riutilizza una credenziale già salvata nella sezione «Password».',
          note: 'INTEGRAZIONE SSH/SFTP',
          notice: 'I file delle chiavi private SSH restano sul tuo computer. Slay conserva solo i percorsi locali dei file.',
          connectionsList: ['Password', 'Server'],
          list: [
            {
              title: 'Salva le credenziali mentre ti connetti',
              steps: ['Crea una connessione SSH/SFTP', 'Salva la credenziale nella sezione «Password»', 'Scegli una cartella'],
            },
            {
              title: 'Riutilizza le credenziali già salvate',
              steps: ['Voce già salvata', 'Crea una connessione SSH/SFTP', 'Seleziona la credenziale salvata'],
            },
          ]
        },
        faq: {
          title: 'Domande frequenti',
          note: 'DOMANDE E RISPOSTE',
          description: 'Come funziona il tuo archivio cifrato in Slay.',
          list: [
            {
              title: 'Cosa posso conservare nella sezione «Password»?',
              description: 'Puoi salvare nomi utente, URL, password, segreti e dati di accesso. Assegna un nome a ogni voce e aggiungi una descrizione se ti serve. Organizza le credenziali personali e di lavoro in un unico archivio cifrato.',
            },
            {
              title: 'Slay può leggere le password che ho salvato?',
              description: 'No. Nomi utente, URL, password, segreti e descrizioni vengono cifrati sul tuo dispositivo prima di essere salvati. Slay non può leggerne il contenuto in chiaro.',
            },
            {
              title: 'Che cos’è la password principale?',
              description: 'Serve a cifrare e decifrare l’archivio in locale. È distinta dalla password del tuo account Slay, contiene almeno 8 caratteri e sblocca l’archivio in tutti i profili del tuo account.',
            },
            {
              title: 'Cosa faccio se dimentico la password principale?',
              description: 'Usa il codice di recupero che hai ricevuto via email quando hai creato la password principale. Potrai impostarne una nuova e recuperare l’accesso all’archivio. Se perdi sia la password principale sia il codice di recupero, nessuno può recuperare l’archivio.',
            },
            {
              title: 'Posso copiare una password senza mostrarla?',
              description: 'Sì. Puoi copiare la password nascosta direttamente negli appunti. Usa l’icona a forma di occhio quando vuoi vedere la password.',
            },
            {
              title: 'Come funzionano i profili e le cartelle nella sezione «Password»?',
              description: 'Ogni profilo di lavoro ha le proprie voci. Usa cartelle e sottocartelle per organizzare le credenziali per progetto, cliente, ambiente o uso personale. Una sola password principale sblocca l’archivio in tutti i profili.',
            },
            {
              title: 'Le chiavi private SSH vengono caricate sul server?',
              description: 'No. I file delle chiavi private SSH restano sul tuo computer. Slay conserva solo i percorsi locali. Puoi salvare password e passphrase nella sezione «Password».',
            },
          ],
        },
        cta: {
          title: 'Tieni a portata di mano le credenziali che ti servono',
          subtitle: 'Conserva e organizza le credenziali di lavoro, dei progetti, dei server e quelle personali nel tuo archivio cifrato in Slay.',
        },
      },
      servers: {
        title: 'Server',
        home: {
          title: 'Connettiti ai server di sviluppo direttamente da Slay',
          note: 'SERVER · SSH E SFTP',
          description: 'Salva le connessioni SSH, apri un terminale, gestisci i file remoti, trasferisci dati e configura l’inoltro delle porte nello stesso ambiente di lavoro.',
          list: [
            {
              icon: 'lock',
              title: 'Connessioni SSH salvate',
            },
            {
              icon: 'folder',
              title: 'Terminale integrato',
            },
            {
              icon: 'near_me',
              title: 'Accesso ai file via SFTP',
            },
            {
              icon: 'dns',
              title: 'Inoltro automatico delle porte',
            },
          ],
        },
        workspace: {
          title: 'Terminale, file e inoltro delle porte in un’unica connessione',
          note: 'AMBIENTE DI LAVORO DEL SERVER',
          description: 'Una connessione salvata riunisce tutti gli strumenti per lo sviluppo remoto nello stesso ambiente di lavoro.',
          list: [
            {
              title: 'Terminale SSH',
              description: 'Esegui comandi tramite la connessione SSH salvata.',
            },
            {
              title: 'Gestore file SFTP',
              description: 'Sfoglia e gestisci i file sul server remoto.',
            },
            {
              title: 'Trasferimento di file',
              description: 'Carica i file e segui ogni trasferimento nella coda.',
            },
            {
              title: 'Inoltro delle porte',
              description: 'Accedi ai servizi remoti tramite una porta su localhost.',
            },
          ],
        },
        steps: {
          title: 'Dal salvataggio della connessione al lavoro sul server',
          note: 'COME FUNZIONA',
          list: [
            {
              title: 'Aggiungi un server',
              description: 'Salva il nome del server, l’host, la porta e il nome utente per la prossima sessione.',
            },
            {
              title: 'Scegli il metodo di autenticazione',
              description: 'Usa una password salvata, crea una credenziale collegata o scegli una chiave privata locale.',
            },
            {
              title: 'Connettiti e inizia a lavorare',
              description: 'Apri la connessione per usare il terminale, sfogliare i file, trasferire dati e inoltrare le porte.',
            },
          ],
        },
        starts: {
          title: 'Prepara l’accesso al server per la prossima sessione',
          note: 'AGGIUNGI UN SERVER',
          description: 'Salva la connessione una volta e riaprila ogni volta che ti serve un ambiente remoto.',
          list: [
            {
              title: 'Assegna un nome alla connessione',
              description: 'Dai al server un nome riconoscibile per trovare facilmente l’ambiente giusto.',
            },
            {
              title: 'Inserisci l’indirizzo',
              description: 'Inserisci l’host, la porta SSH e il nome utente sul server.',
            },
            {
              title: 'Scegli il metodo di autenticazione',
              description: 'Nel campo dell’autenticazione, seleziona «Password» o «Chiave privata».',
            },
          ],
        },
        server: {
          title: 'Lavora sul server in un unico ambiente',
          note: 'STRUMENTI PER LAVORARE SUI SERVER',
          description: 'Controlla i progetti remoti, trasferisci file e accedi ai servizi da un unico ambiente di lavoro in Slay.',
          list: [
            {
              title: 'Controlla un progetto remoto',
              description: 'Sfoglia le cartelle remote, trova i file che ti servono e apri un terminale usando la stessa connessione salvata.',
              note: 'ESPLORA',
              space: 'SFTP e terminale',
            },
            {
              title: 'Invia i file a destinazione',
              description: 'Carica file locali, segui l’avanzamento del trasferimento o sposta dati direttamente tra due server connessi.',
              note: 'TRASFERISCI',
              space: 'Caricamenti e trasferimenti tra server',
            },
            {
              title: 'Accedi a un servizio remoto',
              description: 'Accedi a un servizio remoto tramite localhost. Le regole di inoltro salvate si attivano automaticamente quando ti connetti.',
              note: 'ACCEDI',
              space: 'Inoltro automatico delle porte',
            },
          ],
        },
        safety: {
          title: 'Scegli come connetterti',
          description: 'Usa una password salvata o una chiave locale, con una passphrase facoltativa. La chiave resta sul tuo computer e Slay ne salva solo il percorso.',
          list: ['Password salvata', 'Chiave privata locale'],
        },
        terminal: {
          title: 'Apri il terminale dalla connessione salvata',
          description: 'Apri il terminale SSH dalla connessione salvata al server oppure passaci mentre sfogli i file remoti. Tieni i dettagli della connessione a portata di mano mentre usi la riga di comando.',
          note: 'TERMINALE INTEGRATO',
          notice: {
            icon: 'terminal',
            title: 'Dai file ai comandi',
            description: 'Seleziona «Apri terminale» nella barra degli strumenti SFTP per continuare a lavorare sullo stesso server.',
          },
        },
        sftp: {
          title: 'Sfoglia e gestisci i file del server tramite SFTP',
          description: 'Torna alla cartella precedente, aggiorna l’elenco e consulta il percorso corrente. Copia il percorso direttamente dal campo, apri il terminale, carica o cerca file e scegli quali colonne mostrare nella tabella.',
          note: 'GESTORE FILE SFTP',
        },
        loads: {
          title: 'Carica i file e segui l’avanzamento del trasferimento',
          description: 'Seleziona i file locali e inviali alla cartella remota corrente. Nella coda dei trasferimenti puoi controllare l’avanzamento, la velocità e il tempo rimanente oppure annullare un trasferimento in corso.',
          note: 'CARICAMENTO DEI FILE',
          list: ['Seleziona i file locali', 'Segui la coda dei trasferimenti'],
        },
        transfers: {
          title: 'Trasferisci dati direttamente tra server connessi',
          description: 'Trascina un file o una cartella da una finestra del server all’altra. Entrambe le connessioni devono rimanere aperte fino alla fine del trasferimento. I file passano direttamente tra i server senza essere salvati sul tuo computer.',
          note: 'TRASFERIMENTI TRA SERVER',
          list: ['Server di origine · connesso', 'Server di destinazione · connesso'],
        },
        ports: {
          title: 'Accedi ai servizi remoti tramite localhost',
          description: 'Salva le regole di inoltro nelle impostazioni del server. Si attivano automaticamente quando viene stabilita la connessione.',
          note: 'INOLTRO DELLE PORTE',
          notice: {
            title: 'Pronto all’uso quando ti connetti',
            description: 'Associa la porta del servizio remoto a una porta su localhost. Quando ti riconnetti al server salvato, Slay attiva automaticamente le sue regole di inoltro.',
          },
          list: ['Servizio remoto', 'Server SSH', 'Porta su localhost'],
        },
        profiles: {
          title: 'I server giusti per ogni profilo',
          description: 'Ogni profilo di Slay ha i propri server salvati e le relative credenziali. Passa da un profilo all’altro per avere a portata di mano gli accessi che ti servono.',
          note: 'PROFILI',
          list: [
            {
              title: 'I server sono salvati nel profilo',
              description: 'Raggruppa le connessioni per profilo per tenere insieme gli ambienti che usi nello stesso contesto.',
            },
            {
              title: 'Le credenziali sono associate al profilo',
              description: 'Quando aggiungi un server, scegli le credenziali della sezione «Password» associate al profilo attivo.',
            },
          ],
        },
        verification: {
          title: 'Verifica i cambiamenti inattesi della chiave del server',
          description: 'Se la chiave del server cambia, la connessione viene bloccata fino alla verifica e all’approvazione della nuova impronta digitale. Controlla l’identità del server prima di consentire di nuovo l’accesso.',
          note: 'VERIFICA DELLA CHIAVE DEL SERVER',
          list: [
            {
              title: 'Connessione bloccata',
              description: 'Slay interrompe la connessione quando la chiave del server è diversa da quella salvata.',
            },
            {
              title: 'Verifica l’impronta digitale',
              description: 'Verifica la nuova impronta digitale con il proprietario del server o tramite una fonte attendibile.',
            },
            {
              title: 'Approva la modifica e riconnettiti',
              description: 'Approva la nuova chiave solo dopo aver verificato la modifica.',
            },
          ],
          notice: {
            title: 'VERIFICA NECESSARIA',
            description: 'La connessione rimane bloccata finché non verifichi e approvi la nuova impronta digitale del server.',
          },
        },
        faq: {
          title: 'Domande frequenti',
          note: 'DOMANDE COMUNI',
          description: 'Come funziona l’accesso ai server in Slay.',
          list: [
            {
              title: 'Quali dati servono per aggiungere un server?',
              description: 'Inserisci il nome del server, l’host, la porta SSH e il nome utente. Poi scegli l’autenticazione con password o con chiave privata.',
            },
            {
              title: 'Quali metodi di autenticazione sono supportati?',
              description: 'Usa una password salvata, crea una nuova credenziale collegata nella sezione «Password» oppure scegli un file di chiave privata sul tuo computer. Se serve, indica la passphrase della chiave.',
            },
            {
              title: 'Slay carica le chiavi SSH private?',
              description: 'La chiave privata resta sul tuo computer. Slay salva solo il percorso del file locale.',
            },
            {
              title: 'Posso usare una credenziale salvata nella sezione «Password»?',
              description: 'Sì. Seleziona l’autenticazione con password e scegli una credenziale salvata nella sezione «Password». Puoi anche creare una nuova credenziale, salvarla in quella sezione e collegarla al server.',
            },
            {
              title: 'Quando si attiva l’inoltro delle porte?',
              description: 'Le regole di inoltro salvate si attivano automaticamente quando viene stabilita la connessione al server.',
            },
            {
              title: 'Posso trasferire file tra server?',
              description: 'Sì. Puoi trasferire dati tra due server connessi. Entrambe le connessioni devono rimanere aperte fino alla fine del trasferimento.',
            },
            {
              title: 'Perché il cambiamento della chiave del server può bloccare la connessione?',
              description: 'Una modifica inattesa della chiave può indicare che ti stai connettendo a un server diverso. Slay blocca la connessione finché non verifichi e approvi la nuova impronta digitale.',
            },
          ],
        },
        cta: {
          title: 'Tieni a portata di mano l’accesso ai server',
          subtitle: 'Connettiti ai server, sfoglia i file remoti, trasferisci dati e accedi ai servizi tramite l’inoltro delle porte in un unico ambiente di lavoro Slay.',
        },
      },
      database: {
        title: 'Database',
        home: {
          title: 'Un’unica app per lavorare con i tuoi database',
          description: 'Connettiti ai database, esegui query, esplora i dati e verifica le modifiche direttamente nel tuo ambiente di lavoro Slay.',
          note: 'DATABASE',
        },
        workflow: {
          title: 'I tuoi server e le tue password sono già disponibili nel client per database',
          description: 'Usa le connessioni SSH e le credenziali che hai già salvato in Slay senza doverle configurare di nuovo.',
          note: 'UN’UNICA APP',
          list: [
            {
              title: 'Riutilizza le password salvate',
              description: 'Connettiti con le credenziali custodite nell’archivio cifrato del gestore di password.',
              note: 'PASSWORD',
              link: 'passwords',
            },
            {
              title: 'Connettiti tramite i tuoi server',
              description: 'Accedi ai database con le connessioni SSH, le chiavi e le passphrase già salvate.',
              note: 'SERVER',
              link: 'servers',
            },
            {
              title: 'Tieni separati gli ambienti di lavoro',
              description: 'Organizza le connessioni ai database, le password e i server per profilo.',
              note: 'PROFILI',
            },
          ],
        },
        steps: {
          title: 'Dalla connessione alla prima query',
          note: 'COME FUNZIONA',
          list: [
            {
              title: 'Aggiungi un database',
              description: 'Scegli il tipo di database e inserisci i parametri di connessione.'
            },
            {
              title: 'Connettiti in modo sicuro',
              description: 'Usa le credenziali salvate e, se necessario, attiva un tunnel SSH.'
            },
            {
              title: 'Inizia a lavorare con i dati',
              description: 'Esegui query, esplora le tabelle e gestisci la struttura del database.'
            },
          ],
        },
        starts: {
          title: 'Salva la connessione una volta e riaprila con un clic',
          note: 'NUOVA CONNESSIONE',
          description: 'Organizza le connessioni ai database per averle sempre a portata di mano.',
          list: [
            {
              title: 'Scegli il driver',
              description: 'Seleziona il sistema di database che usi.',
              icon: 'database',
            },
            {
              title: 'Incolla l’URL di connessione',
              description: 'Per velocizzare la configurazione, usa un URL di connessione in un formato supportato.',
              icon: 'link',
            },
            {
              title: 'Associa una password salvata',
              description: 'Usa le credenziali salvate nel gestore di password di Slay.',
              icon: 'key',
            },
          ],
        },
        supports: {
          title: 'Un solo client per tutti i tuoi database',
          note: 'DATABASE SUPPORTATI',
          description: 'Connettiti ai database che usi già senza passare da un’app all’altra.',
          notice: 'Qui sopra trovi le versioni testate. Slay supporta le connessioni SRV e i replica set di MongoDB, oltre a Redis Cluster.',
          list: [
            {
              title: 'Database relazionali',
              subList: [
                {
                  title: 'PostgreSQL',
                  version: '12–18',
                },
                {
                  title: 'MySQL',
                  version: '5.7 e 8.0',
                },
                {
                  title: 'MariaDB',
                  version: '10.6 e 11.4',
                },
                {
                  title: 'SQL Server',
                  version: '2017–2025',
                },
                {
                  title: 'SQLite',
                  version: 'File di database locali',
                },
              ],
            },
            {
              title: 'Documenti e ricerca',
              subList: [
                {
                  title: 'MongoDB',
                  version: '6 e 7',
                },
                {
                  title: 'Elasticsearch',
                  version: '8',
                },
                {
                  title: 'OpenSearch',
                  version: '2',
                },
              ],
            },
            {
              title: 'Archivi chiave-valore',
              subList: [
                {
                  title: 'Redis',
                  version: '7',
                },
                {
                  title: 'Valkey',
                  version: '8',
                },
              ],
            },
          ],
        },
        safety: {
          title: 'Accedi ai database tramite i tuoi server SSH',
          description: [
            'Se il database non è raggiungibile direttamente dal computer, usa una connessione SSH salvata. Attiva SSL/TLS se il database lo supporta.',
            'Slay apre e chiude il tunnel insieme alla connessione. Con SSL/TLS puoi verificare il certificato e il nome host.',
          ],
          list: [
            {
              icon: 'computer',
              title: 'Slay',
            },
            {
              icon: 'dns',
              title: 'Server SSH',
            },
            {
              icon: 'database',
              title: 'Database',
            },
          ],
        },
        sql: {
          title: 'Scrivi, verifica ed esegui le query',
          description: 'Slay evidenzia la sintassi del dialetto SQL scelto, suggerisce completamenti in base allo schema corrente e rileva gli errori prima dell’esecuzione. Premi ⌘+Enter per eseguire l’istruzione su cui si trova il cursore.',
          note: 'CONSOLE SQL',
          notice: {
            title: 'Controlla il piano di esecuzione',
            description: 'Usa EXPLAIN per vedere il piano della query ed EXPLAIN ANALYZE per misurare il tempo di esecuzione. Slay ti avvisa se la query modifica i dati.',
            icon: 'account_tree',
          },
          flow: {
            title: 'Lavora da tastiera',
            description: 'Usa le scorciatoie per concentrarti sui dati senza passare al mouse.',
            list: [
              {
                title: 'Esegui la query',
                icons: ['keyboard_command_key'],
                texts: ['Enter']
              },
              {
                title: 'Formatta SQL',
                icons: ['keyboard_command_key', 'keyboard_option_key'],
                texts: ['L'],
              },
              {
                title: 'Commenta il codice',
                icons: ['keyboard_command_key'],
                texts: ['/'],
              },
            ]
          }
        },
        grid: {
          title: 'Visualizza e modifica i dati nella griglia',
          description: 'Visualizza da 100 a 5.000 righe per pagina. Copia le celle come istruzioni SQL INSERT o in formato CSV, TSV, JSON o Markdown. Puoi esportare l’intero risultato in CSV o JSON.',
          note: 'GRIGLIA DEI DATI',
          list: [
            {
              title: 'Modifica nelle celle',
              icon: 'edit',
            },
            {
              title: 'Ordinamento e filtri',
              icon: 'filter_list',
            },
            {
              title: 'Ricerca',
              icon: 'search',
            },
            {
              title: 'Esportazione dei dati',
              icon: 'download',
            },
          ]
        },
        sqlPreview: {
          title: 'Controlla il codice SQL prima di applicare le modifiche',
          note: 'ANTEPRIMA SQL',
          description: [
            'Prima di modificare la struttura del database o i dati di una tabella, esamina il codice SQL generato. Puoi verificare quali istruzioni verranno eseguite prima di confermare.',
            'In PostgreSQL, SQL Server e SQLite le modifiche avvengono in un’unica transazione. Se un’istruzione fallisce, tutte le modifiche vengono annullate.'
          ],
        },
        diagram: {
          title: 'Scopri la struttura del tuo database',
          note: 'DIAGRAMMA DELLE RELAZIONI',
          description: [
            'Esplora la struttura del database e le relazioni tra le tabelle sul diagramma.',
            'Visualizza tabelle, colonne e chiavi esterne e, se vuoi, anche gli indici. Puoi cambiare lo zoom, spostarti nel diagramma o aprire una tabella direttamente da lì.'
          ],
        },
        sqlBeyond: {
          title: 'Oltre il client SQL',
          description: 'Lavora con documenti, archivi chiave-valore, motori di ricerca e file di database locali usando strumenti specifici per ogni tipo di database.',
          note: 'OLTRE SQL',
          list: [
            {
              title: 'MongoDB',
              description: 'Visualizza i documenti in tabelle o in JSON, usa la console in stile mongosh e gestisci indici e utenti.',
            },
            {
              title: 'Redis e Valkey',
              description: 'Cerca le chiavi per prefisso, modifica i valori, imposta il tempo di vita (TTL) e usa Pub/Sub.',
            },
            {
              title: 'Elasticsearch e OpenSearch',
              description: 'Controlla lo stato e le dimensioni degli indici, esamina i documenti JSON e usa la console REST.',
            },
            {
              title: 'SQLite',
              description: 'Apri un file di database locale direttamente dal progetto, senza un server di database separato né una password.',
            },
          ]
        },
        import: {
          title: 'Trasferisci i dati e confronta gli schemi',
          description: [
            'Confronta gli schemi e genera uno script SQL di migrazione. Puoi aprirlo e controllarlo nella console prima di eseguirlo.',
            'Puoi confrontare solo gli schemi della stessa connessione. I backup programmati non sono ancora disponibili.',
          ],
          note: 'IMPORTAZIONE, ESPORTAZIONE E CONFRONTO',
          list: [
            {
              title: 'Esporta in uno script SQL',
              description: 'Esporta la struttura, i dati o entrambi. Inserisci DROP prima di CREATE solo se vuoi eliminare e ricreare gli oggetti esistenti durante l’importazione.',
              icon: 'download',
            },
            {
              title: 'Crea dump dei database',
              description: 'Usa pg_dump o mysqldump per creare un dump completo. Entrambi gli strumenti funzionano anche tramite un tunnel SSH.',
              icon: 'database',
            },
            {
              title: 'Importa SQL e CSV',
              description: 'Esegui uno script SQL in un’unica transazione o carica i dati di un file CSV in una tabella esistente.',
              icon: 'upload',
            },
            {
              title: 'Confronta gli schemi',
              description: 'Confronta tabelle, colonne, chiavi e indici per vedere quali oggetti verrebbero aggiunti o modificati e quali sono in più.',
              icon: 'compare_arrows',
            },
          ]
        },
        security: {
          title: 'I tuoi dati, sempre sotto controllo',
          description: 'Proteggi i database dalle modifiche accidentali e mantieni riservati i dati e le query.',
          note: 'SICUREZZA E PRIVACY',
          readMode: {
            title: 'Proteggi il database di produzione dalle modifiche accidentali',
            description: [
              'Attiva la modalità di sola lettura per esplorare i database senza rischiare di modificare i dati per errore.',
              'Seleziona Read-only nella scheda Options. Le query vengono eseguite in transazioni di sola lettura e la griglia non consente modifiche.',
            ],
            note: 'SOLA LETTURA',
            notice: {
              title: 'Gestione manuale delle transazioni',
              description: 'In modalità «Tx: manual» le modifiche vengono salvate solo quando selezioni Commit. Per annullarle, seleziona Rollback.',
            },
            list: [
              'La tua query',
              'Transazione di sola lettura',
              'Database di produzione'
            ],
          },
          privacy: {
            title: 'Le tue query non passano mai dai server di Slay',
            note: 'PRIVACY',
            list: [
              {
                title: 'Connessioni dirette',
                description: 'Connettiti al database direttamente o tramite il tuo tunnel SSH.',
                icon: 'link',
              },
              {
                title: 'Impostazioni cifrate',
                description: 'Slay sincronizza solo le impostazioni di connessione. Usa la chiave del tuo archivio per cifrare host, porta, nome utente e riferimento alla password.',
                icon: 'key',
              },
              {
                title: 'Console e cronologia delle query in locale',
                description: 'I file delle console e la cronologia delle query restano su questo computer.',
                icon: 'computer',
              },
            ],
            notice: {
              description: 'I server di Slay non ricevono né memorizzano il testo delle query, i dati delle tabelle o i risultati.',
              list: [
                {
                  title: 'Il tuo dispositivo',
                  icon: 'computer',
                },
                {
                  title: 'Il tuo database',
                  icon: 'database',
                },
              ]
            }
          }
        },
        faq: {
          title: 'Domande frequenti',
          note: 'DOMANDE E RISPOSTE',
          description: 'Cosa sapere per lavorare con i database in Slay.',
          list: [
            {
              title: 'Quali database supporta Slay?',
              description: 'Slay supporta PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB, Redis, Valkey, Elasticsearch e OpenSearch. Oracle, ClickHouse e altri database non sono ancora supportati.',
            },
            {
              title: 'Le mie query o i miei dati vengono inviati ai server di Slay?',
              description: 'No. Slay si connette al database dal tuo computer, direttamente o tramite il tuo tunnel SSH. Vengono sincronizzate solo le impostazioni di connessione cifrate.',
            },
            {
              title: 'Dove viene salvata la password del database?',
              description: 'Nel gestore di password. La connessione conserva solo un riferimento alla password. Basta cambiarla una volta per aggiornarla in tutte le connessioni che la usano.',
            },
            {
              title: 'Posso connettermi a un database raggiungibile solo da un server?',
              description: 'Sì. Attiva il tunnel SSH e scegli un server salvato. Inserisci l’indirizzo a cui il server può raggiungere il database, di solito 127.0.0.1.',
            },
            {
              title: 'Come posso proteggere un database di produzione?',
              description: 'Attiva Read-only nelle opzioni di connessione oppure scegli «Tx: manual» per salvare le modifiche solo quando selezioni Commit.',
            },
            {
              title: 'Posso esportare i dati o un intero database?',
              description: 'Sì. Puoi copiare le celle in SQL, CSV, TSV, JSON o Markdown, esportare i risultati in CSV o JSON e salvare lo schema come script SQL. Per un dump completo usa pg_dump o mysqldump.',
            },
            {
              title: 'Quali funzioni non sono ancora disponibili?',
              description: 'L’esportazione in .xlsx, il salvataggio del diagramma come immagine, il confronto tra schemi di connessioni diverse e i backup programmati.',
            },
          ],
        },
        cta: {
          title: 'Lavora con i tuoi database in Slay',
          subtitle: 'Connettiti ai database con le credenziali salvate, esegui query ed esplora i dati in un’unica app.',
        },
      },
    }
  },
  components: {
    footer: {
      description: 'Un ambiente di sviluppo multi-workspace e uno strumento di orchestrazione pensato per la massima produttività quotidiana.',
      allRightsReserved: 'Tutti i diritti riservati',
      titles: {
        features: 'Funzionalità',
        start: 'Ottieni SLAY',
        support: 'Supporto',
        legal: 'Informazioni legali',
      },
    },
  },
  account: {
    profile: {
      title: 'Profilo',
      created_at: 'Creato',
      updated_at: 'Aggiornato',
      profileInfo: 'Informazioni del profilo',
      profileDescription: 'Visualizza e gestisci le tue informazioni personali.',
      profileAction: 'Azioni dell’account',
      profileActionDescription: 'Gestisci le impostazioni del tuo account.',
      profileRemove: 'Zona pericolosa',
      profileRemoveDescription: 'Azioni irreversibili e distruttive',
      deleteAccount: 'Elimina account',
      deleteAccountDescription: 'Elimina definitivamente il tuo account e tutti i tuoi dati',
      deleteConfirm: {
        title: 'Eliminazione dell\'account',
        text: 'Sei sicuro di voler eliminare definitivamente il tuo account?',
      }
    },
    login: {
      title: 'Login',
      reg_text: "Se non hai un account, puoi",
      forgotPassword: 'Password dimenticata?',
    },
    register: {
      title: 'Registrazione',
      have_account_text: 'Se hai già un account, puoi',
    },
    forgotPassword: {
      title: 'Reimposta la password',
      description: 'Inserisci la tua email e ti invieremo un link per reimpostare la password.',
      submit: 'Invia il link',
    },
    resetPassword: {
      title: 'Crea una nuova password',
      description: 'Scegli una nuova password per il tuo account Slay.',
      submit: 'Salva la nuova password',
      invalidLink: 'Questo link è incompleto o non valido. Richiedine uno nuovo.',
      backToLogin: 'Torna al login',
    },
  },
  download: {
    title: 'Scarica SLAY',
    subtitle: 'Scegli una piattaforma e inizia a sviluppare più velocemente',
    instruction: 'Istruzioni',
    list: [
      {
        title: 'Scarica e installa SLAY',
      },
      {
        title: 'Esegui <code>slay help</code> per verificare l’interfaccia a riga di comando',
      },
      {
        title: 'Goditi un accesso rapido agli strumenti per sviluppatori',
      },
    ]
  },
  pricing: {
    access: {
      trial: "Sei in prova gratuita fino al {date}. Puoi scegliere un piano a pagamento nel tuo profilo.",
      subscription: "Hai già un abbonamento attivo. Puoi gestirlo nel tuo profilo.",
    },
    title: 'Inizia con 30 giorni gratuiti oppure scegli un’opzione a pagamento quando vuoi.',
    subtitle: 'Disponibile dopo il periodo di prova gratuito',
    description: 'Gli abbonamenti a pagamento si rinnovano automaticamente fino alla cancellazione. L’accesso continua fino alla fine del periodo di fatturazione. Al momento del pagamento potrebbero essere applicate imposte in base alla tua posizione.',
    cards: {
      trial: {
        title: 'Prova Slay gratis per 30 giorni',
        description: 'Accesso completo a tutte le funzionalità di Slay. Nessuna carta di credito richiesta. Nessun addebito automatico.',
        subtitle: 'PROVA GRATUITA DI 30 GIORNI',
        list: ['Tutte le funzionalità di Slay incluse', 'Disponibile su macOS, Windows e Linux', 'Nessun dato di pagamento richiesto'],
        btn: 'Inizia la prova gratuita di 30 giorni',
        notice: 'Il periodo di prova inizia dopo che accedi al tuo account e apri Slay per la prima volta.'
      },
      monthly: {
        title: 'Mensile',
        discountPrice: "",
        badge: "",
        period: 'mese',
        list: ['Fatturazione mensile', 'Annulla in qualsiasi momento'],
      },
      sixMonths: {
        title: '6 mesi',
        discountPrice: 'Equivalente a $8.99/mese',
        badge: 'Risparmia il 12%',
        period: '6 mesi',
        list: ['Fatturazione ogni 6 mesi']
      },
      yearly: {
        title: 'Annuale',
        discountPrice: 'Equivalente a $7.99/mese',
        badge: 'Risparmia il 25%',
        period: 'anno',
        list: ['Fatturazione annuale']
      }
    },
    steps: {
      title: 'Inizia in 4 semplici passaggi',
      list: [
        {
          title: 'Scarica Slay',
          description: 'Scarica Slay per macOS, Windows o Linux e avvia la rapida installazione locale.'
        },
        {
          title: 'Accedi',
          description: 'Crea un account Slay sicuro oppure accedi per configurare i tuoi ambienti di lavoro.'
        },
        {
          title: '30 giorni gratuiti',
          description: 'Prova tutte le funzionalità dello Smart Launcher senza limitazioni. Nessun dato di pagamento richiesto.'
        },
        {
          title: 'Scegli un piano',
          description: 'Scegli un’opzione di fatturazione a pagamento solo quando vuoi continuare dopo il periodo di prova.'
        },
      ],
    },
    features: {
      title: 'Tutte le funzionalità sono disponibili durante la prova',
      note: 'TUTTO INCLUSO',
      description: 'Accesso completo a tutte le funzionalità di SLAY con ogni piano',
      list: [
        {
          icon: 'folder',
          title: 'Progetti',
          description: 'Organizza i tuoi progetti e aprili con gli strumenti che utilizzi.'
        },
        {
          icon: 'workspaces',
          title: 'Avvio dell’ambiente di lavoro',
          description: 'Avvia insieme l’ambiente di lavoro del progetto, le applicazioni e gli strumenti.'
        },
        {
          icon: 'terminal',
          title: 'Alias della console',
          description: 'Salva i comandi del terminale più usati come alias brevi e riutilizzabili.'
        },
        {
          icon: 'key',
          title: 'Password',
          description: 'Mantieni organizzati password, chiavi API e dati sensibili.'
        },
        {
          icon: 'cloud',
          title: 'Server',
          description: 'Connettiti ai server e gestisci ambienti e file remoti.'
        },
        {
          icon: 'database',
          title: 'Database',
          description: 'Esegui query SQL, esplora le tabelle e modifica i singoli record.'
        },
      ],
    },
    faq: {
      title: 'Domande frequenti',
      description: 'Tutto ciò che devi sapere sulla prova, sui pagamenti e su come iniziare.',
      note: 'DOMANDE COMUNI',
      list: [
        {
          title: 'Quando inizia il periodo di prova?',
          description: 'La prova gratuita di 30 giorni inizia la prima volta che accedi e avvii SLAY.',
        },
        {
          title: 'È necessaria una carta di credito?',
          description: 'No. Puoi iniziare la prova gratuita di 30 giorni senza aggiungere una carta di credito o altri dati di pagamento.',
        },
        {
          title: 'Mi verrà addebitato automaticamente un importo?',
          description: 'Non durante la prova gratuita. L’addebito avverrà solo dopo che avrai scelto e acquistato un piano di abbonamento.',
        },
        {
          title: 'Cosa succede dopo 30 giorni?',
          description: 'La prova gratuita terminerà, ma il tuo account resterà disponibile. Scegli un piano di abbonamento per continuare a utilizzare SLAY.',
        },
      ],
    },
    cta: {
      title: 'Prova gratuitamente tutte le funzionalità di Slay per 30 giorni',
      subtitle: 'Nessuna carta di credito. Nessun addebito automatico.',
      btn: 'Inizia la prova gratuita di 30 giorni',
    },
  },
  subscription: {
    title: 'Abbonamento',
    subtitle: 'Gestisci il tuo abbonamento e la fatturazione',
    trial: {
      title: 'Accesso di prova',
      subtitle: 'Attualmente stai utilizzando il periodo di prova gratuito.',
      description: 'Goditi l’accesso completo a tutte le funzionalità e agli aggiornamenti di SLAY.',
      endDate: 'Termina il',
    },
    active: {
      title: 'Abbonamento',
      description: 'Hai accesso completo a tutte le funzionalità e agli aggiornamenti di SLAY.',
      startDate: 'Data di inizio',
      renewDate: 'Prossimo rinnovo',
    },
    canceled: {
      title: 'Nessun piano attivo',
      subtitle: 'Al momento non hai un abbonamento attivo.',
      description: 'Scegli un piano per ripristinare l’accesso completo alle funzionalità e agli aggiornamenti di SLAY.',
      endDate: 'Accesso terminato il',
      status: 'Stato dell’accesso',
      isStatus: 'Limitato',
      statusDescription: 'Le funzionalità premium sono bloccate',
      trial: {
        subtitle: 'Il tuo periodo di prova gratuito è terminato.',
        description: 'Scegli un piano per continuare a utilizzare SLAY.',
      },
      isBilling: {
        subtitle: 'Il tuo abbonamento non è più attivo.',
        description: 'Rinnova il tuo piano per ripristinare l’accesso completo.',
      },
    },
    history: {
      title: 'Cronologia pagamenti',
      subTitle: 'Visualizza le transazioni e le fatture precedenti.',
      table: {
        date: 'Data',
        invoice: 'Fattura',
        amount: 'Importo',
        tax: 'Tasse',
        status: 'Stato',
      }
    },
    cancel: {
      title: 'Annullare l’abbonamento?',
      description: 'Il tuo abbonamento rimarrà attivo fino alla fine del periodo di fatturazione corrente. Successivamente, l’accesso verrà disattivato a meno che tu non rinnovi.'
    },
    thanks: {
      title: 'Grazie per il tuo acquisto',
      subtitle: 'Il tuo abbonamento è stato attivato.',
      welcome: 'Benvenuto in SLAY!',
      description: 'Ora hai accesso completo a tutte le funzionalità di SLAY.',
      info: {
        title: 'Dettagli dell’abbonamento',
        list: [
          {
            title: 'Piano',
          },
          {
            title: 'Prossimo rinnovo',
          },
          {
            title: 'Importo pagato',
          },
          {
            title: 'Metodo di pagamento',
          },
        ]
      },
      receipt: 'Ricevuta inviata a {data}',
      transaction: 'ID transazione: {data}',
      tax: 'Incl. imposte {data}'
    }
  },
  badges: {
    trial: 'Prova gratuita',
    active: 'Attivo',
    noActive: 'Nessun piano attivo',
  },
  text: {

    haveQuestion: "Hai una domanda o hai bisogno di aiuto? Siamo sempre pronti ad aiutarti.",
    and: 'e',
    charged: 'Addebito {data}',
    monthly: 'mensile',
    semiannually: 'ogni 6 mesi',
    annually: 'annuale',
    option: 'OPZIONE',
  },
  consent: {
    title: 'Impostazioni cookie',
    text: 'Usiamo i cookie necessari per far funzionare il sito. Con il tuo consenso usiamo anche cookie analitici per capire come viene usato il sito.',
    accept: 'Accetta',
    decline: 'Rifiuta',
    settings: 'Impostazioni',
    save: 'Salva',
    necessary: 'Necessari',
    necessaryHint: 'Accesso, lingua e questa scelta. Sempre attivi.',
    analytics: 'Analitici',
    analyticsHint: 'Google Analytics e Microsoft Clarity ci aiutano a migliorare il sito.',
    footerLink: 'Impostazioni cookie',
  },
}
