import faq from './faq.js'
import assistant from './assistant.js'
import seo from './seo.js'
import legal from './legal.js'

export default {
  ...faq,
  ...assistant,
  ...seo,
  ui: {
    google: 'Mit Google anmelden',
    email: 'Oder mit E-Mail anmelden',
    navigation: 'Hauptnavigation',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    mobileNav: 'Mobile Navigation',
    language: 'Sprache',
    ai: 'KI',
    tryNow: 'Jetzt testen',
    openApp: 'Slay öffnen',
    copyTransaction: 'Transaktions-ID kopieren',
    cancelPlan: 'Abo kündigen',
    notFound: 'Seite nicht gefunden',
    home: 'Zur Startseite',
    sessionExpired: 'Sitzung abgelaufen. Bitte melde dich erneut an.',
    unknownError: 'Unbekannter Fehler',
    connectionError: 'Keine Serververbindung',
    loginError: 'Anmeldung fehlgeschlagen',
    registerError: 'Registrierung fehlgeschlagen',
    openError: 'Slay lässt sich nicht öffnen',
    imageAlt: 'Slay-Desktop-App mit Projektverwaltung und Projektliste',
  },
  legal,
  routes: {
    faq: 'FAQ',
    pricing: 'Preise',
    contacts: 'Kontakt',
    terms: 'Nutzungsbedingungen',
    privacyPolicy: 'Datenschutz',
    refundPolicy: 'Erstattungen',
    password: 'Passwort',
    feature: 'Funktionen',
    download: 'Download',
  },
  buttons: {
    download: '{data} herunterladen',
    downloadFor: 'Download für',
    login: 'Anmelden',
    logout: 'Abmelden',
    signUp: 'Registrieren',
    profile: 'Profil',
    edit: 'Bearbeiten',
    save: 'Speichern',
    cancel: 'Abbrechen',
    send: 'Senden',
    delete: 'Löschen',
    start: 'Kostenlos testen',
    choose: '{data} wählen',
    renew: '{data} verlängern',
    confirm: 'Bestätigen',
    continue: 'Weiter',
    explore: '{data} entdecken'
  },
  inputData: {
    firstName: 'Name',
    email: 'E-Mail',
    password: 'Passwort',
    passwordConfirmation: 'Passwort bestätigen',
    name: 'Name',
    message: 'Nachricht',
    agreeTos: 'Ich habe folgende Dokumente gelesen und akzeptiere sie'
  },
  validation: {
    required: 'Dieses Feld ist erforderlich',
    notValid: 'Ungültige Eingabe',
    passwordMismatch: 'Die Passwörter stimmen nicht überein',
    minLength: 'Mindestens {min} Zeichen erforderlich',
  },
  pages: {
    home: {
      title: {
        note: 'Intelligenter App-Starter',
        title: 'Starte dein komplettes Setup in Sekunden',
        description: 'Projekte, Apps, Kommentare, Passwörter und Antworten an einem Ort. Fang gleich an, ohne erst Tools, Links und Zugangsdaten zu suchen.',
        list: [
          {
            title: 'Projektverwaltung',
            description: 'Behalte Projekte, Links und Infos deines Teams im Blick. Wechsle den Arbeitsbereich, ohne den Faden zu verlieren.'
          },
          {
            title: 'Gespeicherte Zugänge',
            description: 'Speichere Passwörter, Zugangsdaten und wichtige Links sicher. So ersparst du dir die Suche in Chats.'
          },
          {
            title: 'Weniger Routine',
            description: 'Richte deine Umgebung seltener neu ein und wechsle weniger zwischen Apps. So bleibt mehr Zeit für deine Arbeit.'
          },
          {
            title: 'Sofortstart',
            description: 'Öffne Tools, Apps und Tabs gemeinsam. So startest du jeden Tag mit deiner vertrauten Einrichtung.'
          },
        ],
      },
      workspace: {
        note: 'Dein Arbeitsbereich',
        title: 'Alles für dein Projekt in Reichweite',
        description: 'Slay hält deinen Arbeitsbereich bereit. Du musst keine Projekte suchen, Tools einzeln starten oder Befehle aus alten Notizen kopieren.',
        society: {
          title: 'Ideal für',
          list: [
            {
              title: 'Entwickler',
              description: 'Starte deine komplette Entwicklungsumgebung mit einem Klick.'
            },
            {
              title: 'QA-Teams',
              description: 'Wechsle schneller zwischen Testumgebungen und Projekten.'
            },
            {
              title: 'Projektleitung',
              description: 'Organisiere Ressourcen, Links und Dokumentation für jedes Projekt.'
            },
            {
              title: 'DevOps-Teams',
              description: 'Verwalte Tools, Zugänge und Umgebungen ohne ständige Neueinrichtung.'
            },
          ],
        }
      },
      distinction: {
        note: 'Kosten im Überblick',
        title: 'Was kostet dich die Arbeit mit getrennten Tools?',
        description: 'Statt für App-Starter, Tresore, SSH-Clients und Befehlstools einzeln zu zahlen, bekommst du sie in einem Arbeitsbereich.',
        competitors: {
          title: 'Deine bisherigen Kosten',
          subtitle: 'Gesamt: 155–371 $/Jahr',
          list: [
            {
              title: 'SSH/SFTP-Client',
              price: '120 $/Jahr'
            },
            {
              title: 'Passworttresor',
              price: '36 $/Jahr'
            },
            {
              title: 'Terminal-Tools',
              price: '180 $/Jahr'
            },
            {
              title: 'App-Starter',
              price: '60 $/Jahr'
            },
            {
              title: 'Manuelle Einrichtung',
              price: 'jede Woche'
            },
            {
              title: 'Kontextwechsel',
              price: 'jeden Tag'
            },
          ],
        },
        features: {
          title: 'Slay-Arbeitsbereich',
          subtitle: 'monatlich',
          list: [
            {
              title: 'Projekte',
            },
            {
              title: 'Apps',
            },
            {
              title: 'Befehle',
            },
            {
              title: 'Zugangsdaten',
            },
            {
              title: 'Server',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Datenbanken',
            },
          ],
        }
      },
      subsequence: {
        note: 'Start mit einem Klick',
        title: 'Wie viele Schritte brauchst du, bis du loslegen kannst?',
        description: 'Für jedes Projekt brauchst du Ordner, Apps, Zugänge, Server, Befehle und Kontext. Mit Slay startest du alles auf einmal.',
        before: {
          note: 'Vor Slay',
          badge: 'Jeden Morgen aufs Neue',
          list: [
            {
              title: 'Projektordner suchen',
            },
            {
              title: 'Passende IDE öffnen',
            },
            {
              title: 'Benötigte Apps starten',
            },
            {
              title: 'Zugangsdaten suchen',
            },
            {
              title: 'SSH/SFTP-Verbindung herstellen',
            },
            {
              title: 'Gespeicherte Befehle ausführen',
            },
            {
              title: 'Notizen und Infos öffnen',
            },
          ],
        },
        after: {
          note: 'Mit Slay',
          title: 'Arbeitsbereich starten',
          subtitle: 'Ein einziger Start',
          list: [
            {
              title: 'Projekte',
            },
            {
              title: 'Apps',
            },
            {
              title: 'Befehle',
            },
            {
              title: 'Zugangsdaten',
            },
            {
              title: 'Server',
            },
            {
              title: 'SSH/SFTP',
            },
            {
              title: 'Kontext',
            },
          ],
        }
      },
      aliases: {
        note: 'Intelligente Befehle',
        title: 'Befehlsaliasse',
        description: 'Lange Befehle musst du dir nicht merken. Das Kopieren aus Notizen, Terminalverlauf oder README kostet Zeit und lenkt ab. Speichere die Befehle in Slay als kurze Aliasse und rufe sie bei Bedarf auf.',
        before: {
          badge: 'Jeden Tag aufs Neue',
          description: "find /var/log -type f -name '*.log' -mtime +30 -exec gzip -9 {} \\; && tar -czvf /backup/logs_$(date +%Y%m%d).tar.gz /var/log/*.gz | tee -a /var/log/backup.log | mail -s \"Backup done $(date +%Y-%m-%d)\" admin@example.com && echo 'Done' >> /var/log/cron.log"        },
        after: {
          badge: 'Im Alltag einfacher',
          description: 'Slay_build_linux',
        },
      },
      passwords: {
        note: 'Projektzugänge',
        title: 'Passwortmanager',
        subtitle: 'Projektzugänge verteilen sich oft auf Chats, Notizen und Browser',
        description: 'Bei Passwörtern, API-Schlüsseln, Testkonten und Adminzugängen verliert man leicht den Überblick. Slay bewahrt vertrauliche Daten beim Projekt auf und schützt sie mit Master-Passwort und Verschlüsselung.',
        list: [
          {
            icon: 'shield',
            title: 'Sichere AES-256-GCM-Verschlüsselung',
            subtitle: 'Moderne Verschlüsselungsstandards schützen deine Zugangsdaten.'
          },
          {
            icon: 'lock',
            title: 'Schutz per Master-Passwort',
            subtitle: 'Deine Daten werden mit einem individuellen Master-Passwort verschlüsselt, das nur du kennst.'
          },
          {
            icon: 'folder',
            title: 'Ordner und Unterordner',
            subtitle: 'Ordne Passwörter und sensible Daten in Ordnern und Unterordnern.'
          },
          {
            icon: 'verified_user',
            title: 'Sicherer Speicher für deine Daten',
            subtitle: 'Speichere neben Passwörtern auch Notizen, API-Schlüssel und andere vertrauliche Daten.'
          },
        ]
      },
      cta: {
        title: 'Serververwaltung',
        description: 'Zugangsdaten in Chats, Notizen und Browser suchen, Client starten, verbinden, zum Ordner wechseln und eine Datei übertragen. Mit Slay verbindest du dich mit dem Server und verwaltest Projektdateien direkt im Arbeitsbereich.',
        banner: {
          title: 'Möchtest du direkt mit der Arbeit loslegen?',
          subtitle: 'Starte noch heute mit Slay',
        },
      },
    },
    features: {
      projectsManager: {
        title: 'Projektverwaltung',
        subtitle: 'Entwickle, statt nach Projekten zu suchen',
        description: 'Du musst weder alle Speicherorte kennen noch die letzten Projekte deiner IDE durchsuchen. Mit Slay hast du alle Projekte griffbereit.',
        list: [
          {
            title: 'PROJEKTE HINZUFÜGEN',
            description: 'Zieh deine Projektordner in Slay und ordne sie nach Profil. So entfällt die Ordnersuche vor Arbeitsbeginn.',
          },
          {
            title: 'IDE AUSWÄHLEN',
            description: 'Füge VS Code, WebStorm, PhpStorm, Cursor oder andere Editoren zur Liste „Öffnen mit“ hinzu. Wähle beim Projektstart in Slay die passende App aus.',
          },
          {
            title: 'ARBEITSPROFILE ERSTELLEN',
            description: 'Gruppiere Projekte nach Kunde, Team oder Aufgabe. Wechsle das Profil, um die passenden Projekte, Apps, Befehle und Zugänge bereitzuhalten.',
          },
          {
            title: 'Projekteinstellungen',
            description: 'Lege für jedes Projekt die bevorzugte IDE oder den Editor fest. Beim nächsten Mal öffnet Slay das Projekt automatisch damit.',
          },
        ],
        cta: {
          title: 'Projektzugriff',
          description: 'Verbinde dich mit dem richtigen Server, ohne IP-Adresse, Port oder Passwort neu einzugeben. Verwalte Projektordner, Zugangsdaten, Befehle und Verbindungen gemeinsam. Du kannst Projekte in Slay umbenennen, ohne die Ordner auf deinem Rechner zu ändern.'
        }
      },
      launcherWorkspace: {
        title: 'App-Starter',
        note: 'DEIN ARBEITSBEREICH MIT EINEM KLICK',
        description: 'Speichere die Apps für jede Aufgabe. Wechsle das Profil und öffne deine Auswahl, ohne alles neu einzurichten.',
        home: {
          start: 'ARBEITSBEGINN',
          end: 'Ein Klick<br> zum Start',
        },
        about: {
          title: 'Zieh deine vertrauten Apps in Slay',
          description: 'Zieh Apps und Verknüpfungen in Slay. Namen, Pfade und verfügbare Symbole werden automatisch ins aktive Profil übernommen.',
          note: 'APPS HINZUFÜGEN',
          step1: 'SCHRITT 1 — ABLEGEN',
          step2: 'SCHRITT 2 — FERTIG',
          list: [
            {
              title: 'Keine manuelle Einrichtung',
            },
            {
              title: 'Dem aktiven Profil hinzugefügt',
            },
            {
              title: 'Bereit zur Auswahl oder zum Start',
            },
          ],
        },
        steps: {
          title: 'Einmal einrichten. <br>Mit einem Klick starten.',
          description: 'Wähle die Apps für jede Sitzung aus. Slay merkt sich deine Auswahl und hält deinen Arbeitsbereich bereit.',
          note: 'START MIT EINEM KLICK',
          extra: 'Keine Menüs durchsuchen. Keine Apps einzeln öffnen.',
          list: [
            {
              title: 'Wähle deine täglichen Apps',
            },
            {
              title: 'Slay merkt sich deine Auswahl',
            },
            {
              title: 'Klicke auf „Open Selected“',
            },
          ],
        },
        profiles: {
          title: 'Anderes Profil. <br>Anderer Arbeitsbereich.',
          description: 'Jedes Profil hat eine eigene App-Liste und speichert deine Auswahl. Wechsle die Aufgabe, ohne deine Tools neu einzurichten.',
          note: 'PROFILE',
          list: [
            {
              title: 'APP-LISTE UND AUSWAHL PRO PROFIL',
            },
            {
              title: 'APP-LISTE UND AUSWAHL PRO PROFIL',
            },
            {
              title: 'APP-LISTE UND AUSWAHL PRO PROFIL',
            },
          ],
        },
        essential: {
          title: 'Starte das Wichtigste. <br>Alles andere bleibt griffbereit.',
          description: '„Open Selected“ öffnet alle ausgewählten Apps. Lass selten genutzte Tools abgewählt und starte sie bei Bedarf einzeln.',
          note: 'TOOLS FÜR JEDEN BEDARF',
          list: [
            {
              title: 'BEREIT FÜR JEDE SITZUNG',
              subtitle: 'Lass deine täglichen Tools ausgewählt und starte sie gemeinsam.'
            },
            {
              title: 'BEI BEDARF VERFÜGBAR',
              subtitle: 'Starte einzelne Tools über die Play-Taste.'
            },
          ],
        },
        platforms: {
          title: 'Dein Arbeitsbereich auf deiner Plattform',
          description: 'Stelle deine Apps unter Windows, macOS oder Ubuntu zusammen und starte sie gemeinsam.',
        },
        cta: {
          title: 'Jeder Arbeitsbereich ist nur einen Klick entfernt',
          subtitle: 'Erstelle für jede Tätigkeit ein Profil mit den passenden Apps für jede Sitzung.',
        }
      },
      consoleAliases: {
        title: 'Konsolen-Aliasse',
        note: 'Befehle im Terminal ausführen',
        description: 'Gib häufigen Befehlen in Slay einen kurzen Namen. Einmal gespeichert, kannst du sie in jedem Terminal aufrufen, ohne sie erneut einzutippen.',
        home: {
          subtitle: 'In Slay verwalten → Im Terminal ausführen',
        },
        about: {
          title: 'Schluss mit Befehlen aus dem Gedächtnis',
          description: 'Lange SSH-Befehle, Projektpfade und Befehlsketten sind fehleranfällig. Speichere den genauen Befehl einmal und rufe ihn unter einem vertrauten Namen auf.',
          note: 'WENIGER MERKEN',
          before: 'MANUELLE EINGABE',
          after: 'MIT KONSOLEN-ALIASSEN',
          notice: 'Einmal speichern und später per Namen ausführen.'
        },
        steps: {
          title: 'Vom häufigen Befehl zum Alias',
          note: 'SO FUNKTIONIERT’S',
          list: [
            {
              title: 'Befehl speichern',
              description: 'Wähle in Slay „Neuen Alias hinzufügen“, vergib einen einprägsamen Namen und gib den genauen Befehl ein.',
              extra: {
                btn: 'Neuen Alias hinzufügen',
                title: 'Name: start-dev',
                subtitle: 'Befehl',
                code: 'cd ~/Projects/shop/frontend && npm run dev',
              },
            },
            {
              title: 'Im Terminal ausführen',
              description: 'Nutze die Slay CLI und den Alias, statt den Befehl neu einzutippen.',
              code: 'slay run start-dev',
            },
            {
              title: 'Namen vergessen? Wähle ihn aus der Liste',
              description: 'slay alias list zeigt alle Aliasse mit ihren Befehlen an. Wähle einen mit den Pfeiltasten und drücke Enter.',
              code: 'slay alias list',
            },
          ],
        },
        management: {
          title: 'Häufige Befehle schnell finden',
          description: 'Erstelle, suche, bearbeite, kopiere und lösche Befehle in einer übersichtlichen Liste in Slay.',
          note: 'NAMENSSUCHE: MOBILE',
          listContent: [
            {
              title: 'BEFEHLE VERWALTEN',
            },
            {
              title: 'DEINE ALIASSE',
            },
          ],
          list: [
            {
              title: 'Aliasse nach Namen suchen',
              icon: 'search',
            },
            {
              title: 'Namen und Befehle bearbeiten',
              icon: 'edit',
            },
            {
              title: 'Namen oder ganzen Befehl kopieren',
              icon: 'content_copy',
            },
            {
              title: 'Unnötige Aliasse löschen',
              icon: 'delete',
            },
          ],
        },
        tasks: {
          title: 'Ein Name für jede Routineaufgabe',
          description: 'Speichere häufige Befehle für Entwicklung und Betrieb unter einprägsamen Namen.',
          note: 'DEINE ROUTINEAUFGABEN',
          notice: 'Die Beispiele sind selbst erstellte Aliasse, keine Slay-Vorlagen.',
          list: [
            {
              title: 'PROJEKT STARTEN',
              icon: 'code',
              command: 'start-dev',
              saved: 'cd ~/Projects/shop/frontend && npm run dev',
              code: 'slay run start-dev',
            },
            {
              title: 'MIGRATIONEN IN DOCKER',
              icon: 'storage',
              command: 'migrate',
              saved: 'cd ~/Projects/shop && docker compose exec app php artisan migrate',
              code: 'slay run migrate',
            },
            {
              title: 'NODE.JS-VERSION WECHSELN',
              icon: 'swap_horiz',
              command: 'node 20',
              saved: 'nvm use 20',
              code: 'slay run node 20',
            },
            {
              title: 'SERVERLOGS VERFOLGEN',
              icon: 'dns',
              command: 'prod-logs',
              saved: 'ssh deploy@shop.example.com "tail -f /var/www/shop/storage/logs/laravel.log"',
              code: 'slay run prod-logs',
            },
          ],
        },
        arguments: {
          title: 'Argumente nach Bedarf ergänzen',
          description: 'Alles nach dem Aliasnamen wird an den gespeicherten Befehl angehängt.',
          subtitle: 'Ein Alias für alle Fälle: artisan migrate, artisan tinker, artisan queue:work. Nur die Argumente ändern sich.',
          note: 'ARGUMENTE',
          content: {
            before: 'GESPEICHERTER BEFEHL · ALIAS ARTISAN',
            after: 'MIT ARGUMENTEN STARTEN',
            result: 'AUSGEFÜHRTER BEFEHL',
          },
        },
        commands: {
          title: 'Wiederkehrende Schritte verketten',
          description: 'Speichere mehrere Terminalbefehle unter einem Namen. Mit && startet der nächste Schritt nur nach Erfolg des vorherigen. Schlägt der Build fehl, wird nichts hochgeladen.',
          note: 'BEFEHLSKETTEN',
          subtitle: 'Alle benötigten Tools müssen bereits installiert und im Terminal verfügbar sein.',
          notice: 'Ändert ein Alias den Ordner oder die Umgebung des aktuellen Terminals (cd, nvm use, export), braucht er die Slay-Shell-Integration. Die Desktop-App installiert sie automatisch. Öffne danach ein neues Terminalfenster. Die Syntax hängt von der Shell ab. Windows PowerShell 5.1 unterstützt && nicht.',
          card: {
            title: 'GESPEICHERTER BEFEHL',
            command: "cd ~/Projects/shop && npm run build && scp -r dist deploy{'@'}staging.shop.example.com:/var/www/shop/",            list: [
              {
                title: 'Alias',
                command: 'release-staging',
              },
              {
                title: 'Ausführen',
                command: 'slay run release-staging',
              },
            ],
          },
        },
        search: {
          title: 'Namen vergessen? Ein Befehl öffnet die Liste.',
          description: 'slay alias list zeigt alle Aliasse und Befehle des aktuellen CLI-Profils. Wähle einen mit den Pfeiltasten und drücke Enter. Bei einem Tippfehler in slay run öffnet sich die Liste automatisch.',
          notice: 'Wähle einen Alias aus dem aktuellen CLI-Profil.',
          note: 'ALIASLISTE IM TERMINAL',
        },
        profiles: {
          title: 'Befehle nach Profil trennen',
          description: 'Konsolen-Aliasse verwenden das in der Slay CLI gewählte Profil. Wechsle dort das Profil, um andere gespeicherte Befehle zu nutzen.',
          notice: 'Desktop-App und CLI wählen ihre Profile unabhängig voneinander.',
          note: 'CLI-PROFILE',
          list: [
            {
              title: 'ARBEIT: SHOP',
              command: 'slay run start-dev',
              subtitle: 'BEISPIEL-ALIASSE DIESES CLI-PROFILS',
              commandsList: ['start-dev', 'migrate', 'artisan', 'prod-logs'],
            },
            {
              title: 'NEBENPROJEKT',
              command: 'slay run start',
              subtitle: 'BEISPIEL-ALIASSE DIESES CLI-PROFILS',
              commandsList: ['start', 'test', 'deploy', 'db-shell'],
            },
          ],
          switchCommand: 'slay profile use "Side Project"',
          listCommands: ['slay profile', 'slay profile list', 'slay profile use "profile-name"'],
        },
        faq: {
          title: 'Häufig gestellte Fragen',
          note: 'FRAGEN UND ANTWORTEN',
          list: [
            {
              title: 'Was ist ein Konsolen-Alias?',
              description: 'Ein unter einem Namen gespeicherter Terminalbefehl. Du verwaltest Aliasse in Slay und führst sie mit der Slay CLI aus.',
            },
            {
              title: 'Wie starte ich einen Alias?',
              description: 'Gib slay run <alias-name> im Terminal ein. Bei Leerzeichen sind Anführungszeichen optional. Groß- und Kleinschreibung spielt keine Rolle.',
            },
            {
              title: 'Muss Slay geöffnet bleiben?',
              description: 'Nein. Melde dich einmal in Slay an und schließe dann das Fenster. Die CLI lädt deine Aliasse vom Slay-Server und benötigt dafür Internet.',
            },
            {
              title: 'Was tun, wenn ich den Namen vergessen habe?',
              description: 'Öffne mit slay alias list die Liste und wähle per Pfeiltasten. Bei Tippfehlern in slay run öffnet sie sich automatisch.',
            },
            {
              title: 'Kann ich Argumente übergeben?',
              description: 'Ja. Alles nach dem Aliasnamen einschließlich Optionen wird angehängt. Nur --print-command und -h/--help verarbeitet Slay selbst.',
            },
            {
              title: 'Kann ein Alias mehrere Befehle enthalten?',
              description: 'Ja. Syntax und Verhalten einer Befehlskette hängen von der Shell und den verwendeten Tools ab.',
            },
            {
              title: 'Kann ein Alias das aktuelle Verzeichnis wechseln?',
              description: 'Ja, mit der automatisch installierten Shell-Integration. Öffne nach der Installation ein neues Terminalfenster.',
            },
            {
              title: 'Sind Aliasse an Profile gebunden?',
              description: 'Ja, die CLI nutzt die Aliasse ihres aktiven Profils. Desktop-App und CLI haben eine unabhängige Profilauswahl.',
            },
            {
              title: 'Kann ich einen Befehl vor dem Start prüfen?',
              description: 'Ja. slay run <alias-name> --print-command zeigt den vorbereiteten Befehl an, ohne ihn auszuführen.',
            },
            {
              title: 'Funktioniert das im Terminal meiner IDE?',
              description: 'Ja. Öffne in VS Code, PhpStorm oder einer anderen IDE einen neuen Terminal-Tab.',
            },
            {
              title: 'Kann ich im Terminal Aliasse erstellen?',
              description: 'Nein. In der App erstellst, änderst und löschst du Aliasse. Die CLI führt sie aus.',
            },
            {
              title: 'Welche Shells werden unterstützt?',
              description: 'zsh, bash, PowerShell, cmd und Git Bash unter macOS, Windows und Linux. Verwende die Syntax der jeweiligen Shell.',
            },
          ],
        },
        cta: {
          title: 'Häufige Befehle jederzeit griffbereit',
          subtitle: 'Speichere häufig genutzte Befehle und starte sie im Terminal per Namen.',
          command: 'slay run your-next-command'
        }
      },
      passwords: {
        title: 'Passwörter',
        note: 'PASSWÖRTER · VERSCHLÜSSELTER TRESOR',
        home: {
          title: 'Zugangsdaten sicher und übersichtlich verwalten',
          description: 'Speichere Anmeldenamen, Passwörter, Geheimnisse und Zugänge im verschlüsselten Tresor. Ordne sie nach Profil, Ordner, Projekt, Kunde oder privater Nutzung.',
          list: [
            {
              title: 'Auf deinem Gerät verschlüsselt',
              icon: 'lock'
            },
            {
              title: 'Frei organisierbar',
              icon: 'folder'
            },
            {
              title: 'Verdeckt kopieren',
              icon: 'near_me'
            },
            {
              title: 'Mit SSH/SFTP verknüpft',
              icon: 'dns'
            },
          ]
        },
        security: {
          title: 'Ein Master-Passwort schützt deinen Tresor',
          description: 'Dein Master-Passwort ist unabhängig vom Slay-Kontopasswort. Es ver- und entschlüsselt den Tresor lokal auf deinem Gerät.',
          note: 'SICHERHEIT',
          safety: {
            title: 'Verschlüsselung vor dem Speichern',
            description: 'Anmeldenamen, URLs, Passwörter, Geheimnisse und Beschreibungen werden vor dem Speichern lokal verschlüsselt. Slay kann sie nicht im Klartext lesen.',
            list: ['Dein Gerät', 'Verschlüsselte Daten', 'Slay-Server'],
            notice: {
              title: 'TRANSPARENZHINWEIS',
              description: 'Ordnernamen und Ordnerstruktur werden auf den Slay-Servern im Klartext gespeichert.'
            },
          },
          features: {
            title: 'Ein Passwort für alle Profile.',
            list: ['Mindestens 8 Zeichen', 'Bei der Einrichtung zweimal eingeben', 'Ein Master-Passwort für alle Profile', 'Unabhängig vom Slay-Kontopasswort'],
            notice: {
              title: 'Vergessen? Nutze den Wiederherstellungscode',
              description: 'Beim Erstellen des Master-Passworts sendet dir Slay per E-Mail einen Wiederherstellungscode. Damit kannst du ein neues Master-Passwort festlegen und den Tresor wieder öffnen.'
            }
          },
          notice: {
            title: 'SICHER AUFBEWAHREN',
            description: 'Verlierst du Master-Passwort und Wiederherstellungscode, kann niemand den Tresor wiederherstellen, auch Slay nicht.'
          }
        },
        steps: {
          title: 'In wenigen Schritten zum richtigen Zugang',
          note: 'SO FUNKTIONIERT’S',
          list: [
            {
              title: 'Tresor entsperren',
              description: 'Gib dein Master-Passwort ein, um deine verschlüsselten Einträge zu öffnen.'
            },
            {
              title: 'Hinzufügen und ordnen',
              description: 'Speichere Anmeldenamen, URL, Passwort oder Geheimnis und optional eine Beschreibung.'
            },
            {
              title: 'Suchen und kopieren',
              description: 'Suche den Eintrag und kopiere den Wert, ohne das Passwort anzuzeigen.'
            },
          ],
          notice: {
            title: 'Alle Zugänge an einem Ort',
            description: 'Bündle berufliche und private Zugänge aus Notizen, Dokumenten, Nachrichten und Dateien in einem verschlüsselten Tresor.',
            path: 'Notizen / Dokumente / Nachrichten / Dateien',
            code: 'Slay-Passwörter'
          }
        },
        organize: {
          title: 'Ordne deine Zugänge nach Bedarf',
          description: 'Trenne Zugänge nach Profil und nutze darin Ordner und Unterordner. Finde Einträge oder Ordner über die Suche.',
          note: 'ORDNEN UND FINDEN',
          types: [
            {
              title: 'Profile',
              description: 'Arbeit · Kundenprojekt · Privat'
            },
            {
              title: 'Ordner und Unterordner',
              description: 'Staging · Produktion · Server · Privat'
            },
            {
              title: 'Einträge',
              description: 'Staging-API · Datenbank · SSH-Zugang'
            },
          ],
          examples: [
            {
              title: 'Ordner und Unterordner',
              description: 'Navigiere durch Unterordner und verwalte sie direkt.'
            },
            {
              title: 'Ein Profil pro Arbeitsbereich',
              list: ['Arbeit', 'Kundenprojekt', 'Privat']
            },
            {
              title: 'Einträge finden, Geheimnisse schützen',
              description: 'Suche nach Name, URL, Anmeldename oder Beschreibung.'
            },
          ],
          contexts: [
            {
              title: 'Eigene Zugänge für jeden Bereich',
              description: [
                'Jedes Slay-Profil hat eigene Passworteinträge. Ein Master-Passwort öffnet den Tresor für alle Profile deines Kontos.',
                'Ordne Einträge in Ordnern und Unterordnern nach Projekt, Kunde, Umgebung oder privater Nutzung.'
              ]
            },
            {
              title: 'Suche nach Name, URL, Anmeldename oder Beschreibung',
              description: [
                'Durchsuche alle Ordner im aktuellen Profil. Die Ordnersuche erleichtert die Navigation im Tresor.',
                'Passwortinhalte werden nicht durchsucht.'
              ]
            },
          ],
          instructions: [
            {
              title: 'Verdeckt kopieren',
              description: 'Kopiere ein verdecktes Passwort direkt in die Zwischenablage.'
            },
            {
              title: 'Bei Bedarf anzeigen',
              description: 'Klicke nur auf das Auge, wenn du den Wert sehen möchtest.'
            },
            {
              title: 'Suchen, ohne Geheimnisse offenzulegen',
              description: 'Die Suche schließt Passwortinhalte aus.'
            },
          ],
        },
        integration: {
          title: 'Zugangsdaten für SSH und SFTP',
          description: 'Speichere beim Einrichten einer SSH/SFTP-Verbindung ein Passwort oder eine Passphrase oder verwende einen vorhandenen Eintrag.',
          note: 'SSH/SFTP-INTEGRATION',
          notice: 'Private SSH-Schlüssel bleiben auf deinem Rechner. Slay speichert nur den lokalen Dateipfad.',
          connectionsList: ['Passwörter', 'Server'],
          list: [
            {
              title: 'Beim Verbinden speichern',
              steps: ['SSH/SFTP-Verbindung erstellen', 'Unter „Passwörter“ speichern', 'Ordner wählen'],
            },
            {
              title: 'Gespeicherte Zugänge nutzen',
              steps: ['Vorhandener Eintrag', 'SSH/SFTP-Verbindung erstellen', 'Gespeicherten Zugang wählen'],
            },
          ]
        },
        faq: {
          title: 'Häufig gestellte Fragen',
          note: 'FRAGEN UND ANTWORTEN',
          description: 'Details zu deinem verschlüsselten Slay-Tresor.',
          list: [
            {
              title: 'Was kann ich unter „Passwörter“ speichern?',
              description: 'Speichere Anmeldenamen, URLs, Passwörter, Geheimnisse und Zugangsdaten mit Namen und optionaler Beschreibung. Ordne berufliche und private Zugänge im verschlüsselten Tresor.',
            },
            {
              title: 'Kann Slay meine Passwörter lesen?',
              description: 'Nein. Dein Gerät verschlüsselt Anmeldenamen, URLs, Passwörter, Geheimnisse und Beschreibungen vor dem Speichern. Slay kann sie nicht im Klartext lesen.',
            },
            {
              title: 'Was ist das Master-Passwort?',
              description: 'Es ver- und entschlüsselt deinen Tresor lokal für alle Profile. Es ist vom Kontopasswort unabhängig und mindestens 8 Zeichen lang.',
            },
            {
              title: 'Was passiert, wenn ich mein Master-Passwort vergesse?',
              description: 'Mit dem per E-Mail erhaltenen Wiederherstellungscode kannst du ein neues Master-Passwort festlegen und den Tresor öffnen. Ohne beides ist keine Wiederherstellung möglich.',
            },
            {
              title: 'Kann ich ein Passwort verdeckt kopieren?',
              description: 'Ja. Kopiere es verdeckt in die Zwischenablage. Über das Auge kannst du es bei Bedarf anzeigen.',
            },
            {
              title: 'Wie funktionieren Profile und Ordner?',
              description: 'Jedes Profil hat eigene Einträge. Nutze Ordner und Unterordner für Projekte, Kunden, Umgebungen oder Privates. Ein Master-Passwort öffnet alle Profile.',
            },
            {
              title: 'Werden private SSH-Schlüssel hochgeladen?',
              description: 'Nein. Die Dateien bleiben lokal. Slay speichert nur den Dateipfad. Passwörter und Passphrasen kannst du unter „Passwörter“ sichern.',
            },
          ],
        },
        cta: {
          title: 'Deine Zugänge jederzeit griffbereit',
          subtitle: 'Verwalte Zugänge für Arbeit, Projekte, Server und Privates im verschlüsselten Slay-Tresor.',
        },
      },
      servers: {
        title: 'Server',
        home: {
          title: 'Direkt aus Slay auf Entwicklungsserver zugreifen',
          note: 'SERVER · SSH & SFTP',
          description: 'Speichere SSH-Verbindungen, öffne ein Terminal, verwalte entfernte Dateien, übertrage Daten und leite Ports im selben Arbeitsbereich weiter.',
          list: [
            {
              icon: 'lock',
              title: 'Gespeicherte SSH-Verbindungen'
            },
            {
              icon: 'folder',
              title: 'Integriertes Terminal'
            },
            {
              icon: 'near_me',
              title: 'Dateizugriff per SFTP'
            },
            {
              icon: 'dns',
              title: 'Automatische Portweiterleitung'
            },
          ]
        },
        workspace: {
          title: 'Terminal, Dateien und Weiterleitung über eine Verbindung',
          note: 'SERVER-ARBEITSBEREICH',
          description: 'Eine gespeicherte Serververbindung bündelt alle Aufgaben der Remote-Entwicklung in einem Arbeitsbereich.',
          list: [
            {
              title: 'SSH-Terminal',
              description: 'Führe Befehle über die gespeicherte SSH-Verbindung aus.'
            },
            {
              title: 'SFTP-Dateimanager',
              description: 'Durchsuche und verwalte Dateien auf dem Server.'
            },
            {
              title: 'Dateiübertragungen',
              description: 'Lade Dateien hoch und verfolge den Fortschritt in der Warteschlange.'
            },
            {
              title: 'Portweiterleitung',
              description: 'Greife über einen lokalen Port auf entfernte Dienste zu.'
            },
          ]
        },
        steps: {
          title: 'Von der gespeicherten Verbindung zum aktiven Server',
          note: 'SO FUNKTIONIERT’S',
          list: [
            {
              title: 'Server hinzufügen',
              description: 'Speichere Servername, Host, Port und Benutzernamen für die nächste Sitzung.'
            },
            {
              title: 'Anmeldemethode wählen',
              description: 'Nutze ein gespeichertes Passwort, verknüpfe neue Zugangsdaten oder wähle einen lokalen privaten Schlüssel.'
            },
            {
              title: 'Verbinden und loslegen',
              description: 'Öffne die Verbindung für Terminal, Dateizugriff, Übertragungen und Portweiterleitung.'
            },
          ],
        },
        starts: {
          title: 'Serverzugang für die nächste Sitzung vorbereiten',
          note: 'SERVER HINZUFÜGEN',
          description: 'Speichere die Verbindung einmal und nutze sie immer dann, wenn du eine Remote-Umgebung brauchst.',
          list: [
            {
              title: 'Verbindung benennen',
              description: 'Wähle einen eindeutigen Namen, damit du die Umgebung leicht wiederfindest.'
            },
            {
              title: 'Adresse speichern',
              description: 'Gib Host, SSH-Port und Benutzernamen auf dem Server ein.'
            },
            {
              title: 'Anmeldemethode wählen',
              description: 'Wähle unter Authentifizierung „Password“ oder „Private key“.'
            },
          ],
        },
        server: {
          title: 'Alle Serveraufgaben in einem Arbeitsbereich',
          note: 'FÜR SERVERAUFGABEN',
          description: 'Prüfe Remote-Projekte, übertrage Dateien oder greife auf Dienste zu, ohne zwischen Tools zu wechseln.',
          list: [
            {
              title: 'Remote-Projekt prüfen',
              description: 'Durchsuche entfernte Ordner, finde Dateien und öffne ein Terminal über dieselbe Verbindung.',
              note: 'PRÜFEN',
              space: 'SFTP + Terminal'
            },
            {
              title: 'Dateien ans Ziel senden',
              description: 'Lade lokale Dateien hoch, verfolge den Fortschritt oder übertrage Daten direkt zwischen zwei verbundenen Servern.',
              note: 'ÜBERTRAGEN',
              space: 'Uploads und Servertransfers'
            },
            {
              title: 'Entfernten Dienst erreichen',
              description: 'Mache Dienste über localhost erreichbar. Gespeicherte Regeln starten beim Verbinden automatisch.',
              note: 'ZUGRIFF',
              space: 'Automatische Portweiterleitung'
            },
          ],
        },
        safety: {
          title: 'Du wählst die Verbindung.',
          description: 'Nutze ein gespeichertes Passwort oder einen lokalen Schlüssel mit optionaler Passphrase. Der Schlüssel bleibt auf deinem Rechner. Slay speichert nur den Pfad.',
          list: ['Gespeichertes Passwort', 'Lokaler privater Schlüssel'],
        },
        terminal: {
          title: 'Terminal über die gespeicherte Verbindung öffnen',
          description: 'Öffne das SSH-Terminal über den gespeicherten Server oder wechsle aus der Dateiansicht dorthin. Die Verbindungsdaten bleiben neben der Befehlszeile sichtbar.',
          note: 'INTEGRIERTES TERMINAL',
          notice: {
            icon: 'terminal',
            title: 'Von Dateien zu Befehlen',
            description: 'Wähle „Terminal öffnen“ in der SFTP-Symbolleiste, um auf demselben Server weiterzuarbeiten.',
          },
        },
        sftp: {
          title: 'Serverdateien per SFTP verwalten',
          description: 'Gehe zurück, aktualisiere die Liste und behalte den Pfad im Blick. Kopiere ihn aus dem Feld, öffne ein Terminal, lade Dateien hoch, suche und wähle Tabellenspalten.',
          note: 'SFTP-DATEIMANAGER',
        },
        loads: {
          title: 'Dateien hochladen und den Überblick behalten',
          description: 'Sende lokale Dateien ans aktuelle Ziel auf dem Server. Die Warteschlange zeigt Fortschritt, Tempo und Restzeit. Dort kannst du Übertragungen auch abbrechen.',
          note: 'UPLOADS',
          list: ['Lokale Dateien auswählen', 'Warteschlange verfolgen'],
        },
        transfers: {
          title: 'Daten direkt zwischen Servern übertragen',
          description: 'Ziehe Dateien oder Ordner zwischen zwei offenen Serverfenstern. Beide Verbindungen müssen offen bleiben. Die Dateien werden direkt übertragen und nie auf deinem Rechner gespeichert.',
          note: 'SERVER-ZU-SERVER-TRANSFER',
          list: ['Quellserver · verbunden', 'Zielserver · verbunden'],
        },
        ports: {
          title: 'Entfernte Dienste über localhost nutzen',
          description: 'Speichere Weiterleitungsregeln beim Server. Sie werden beim Verbinden automatisch aktiv.',
          note: 'PORTWEITERLEITUNG',
          notice: {
            title: 'Beim Verbinden sofort bereit',
            description: 'Ordne dem Dienst einen localhost-Port zu. Beim nächsten Verbinden startet Slay die Regeln automatisch.',
          },
          list: ['Entfernter Dienst', 'SSH-Server', 'localhost-Port'],
        },
        profiles: {
          title: 'Die passenden Server für jedes Profil',
          description: 'Jedes Slay-Profil hat eigene Server und Zugangsdaten. Wechsle das Profil passend zu deiner Aufgabe.',
          note: 'PROFILE',
          list: [
            {
              title: 'Server werden im Profil gespeichert',
              description: 'Bündle zusammengehörige Verbindungen und trenne verschiedene Umgebungen.'
            },
            {
              title: 'Passende Zugangsdaten',
              description: 'Wähle beim Hinzufügen eines Servers einen Passworteintrag aus dem aktiven Profil.'
            },
          ]
        },
        verification: {
          title: 'Unerwartete Änderungen der Serveridentität prüfen',
          description: 'Ändert sich der Hostschlüssel, bleibt die Verbindung gesperrt, bis du den neuen Fingerabdruck geprüft und bestätigt hast. Prüfe zuvor die Serveridentität.',
          note: 'HOSTPRÜFUNG',
          list: [
            {
              title: 'Verbindung gesperrt',
              description: 'Slay stoppt die Verbindung, wenn der Hostschlüssel vom gespeicherten abweicht.'
            },
            {
              title: 'Fingerabdruck prüfen',
              description: 'Gleiche den neuen Fingerabdruck mit dem Betreiber oder einer vertrauenswürdigen Quelle ab.'
            },
            {
              title: 'Bestätigen und neu verbinden',
              description: 'Akzeptiere die neue Identität erst nach Bestätigung der Änderung.'
            },
          ],
          notice: {
            title: 'PRÜFEN',
            description: 'Verbindung gesperrt, bis du den neuen Fingerabdruck geprüft und bestätigt hast.'
          }
        },
        faq: {
          title: 'Häufig gestellte Fragen',
          note: 'FRAGEN UND ANTWORTEN',
          description: 'Wissenswertes zum Serverzugriff in Slay.',
          list: [
            {
              title: 'Welche Angaben brauche ich für einen Server?',
              description: 'Gib Servername, Host, SSH-Port und Benutzernamen ein. Wähle dann Passwort oder privaten Schlüssel.'
            },
            {
              title: 'Welche Anmeldemethoden gibt es?',
              description: 'Nutze ein gespeichertes Passwort, erstelle einen verknüpften Eintrag oder wähle eine lokale private Schlüsseldatei mit optionaler Passphrase.'
            },
            {
              title: 'Werden private SSH-Schlüssel hochgeladen?',
              description: 'Nein. Der Schlüssel bleibt auf deinem Rechner. Slay speichert nur den Pfad und lädt den Schlüssel nie hoch.'
            },
            {
              title: 'Kann ich einen gespeicherten Passworteintrag nutzen?',
              description: 'Ja. Wähle „Password“ und einen vorhandenen Eintrag. Du kannst auch einen neuen Eintrag speichern und mit dem Server verknüpfen.'
            },
            {
              title: 'Wann startet die Portweiterleitung?',
              description: 'Gespeicherte Regeln starten automatisch beim Verbindungsaufbau.'
            },
            {
              title: 'Kann ich Dateien zwischen Servern übertragen?',
              description: 'Ja. Beide Serververbindungen müssen während der Übertragung geöffnet bleiben.'
            },
            {
              title: 'Warum kann ein geänderter Hostschlüssel die Verbindung sperren?',
              description: 'Eine unerwartete Änderung kann auf einen anderen Server hindeuten. Slay sperrt die Verbindung, bis du den neuen Fingerabdruck geprüft und bestätigt hast.'
            },
          ],
        },
        cta: {
          title: 'Deine Server jederzeit griffbereit',
          subtitle: 'Verbinde dich mit Servern, durchsuche Dateien, übertrage Daten und leite Ports direkt in Slay weiter.',
        },
      },
      database: {
        title: 'Datenbanken',
        home: {
          title: 'Deine Datenbanken. Alle Aufgaben. Eine App.',
          description: 'Verbinde dich mit Datenbanken, führe Abfragen aus, erkunde Daten und prüfe Änderungen direkt in Slay.',
          note: 'DATENBANKEN',
        },
        workflow: {
          title: 'Dein Datenbankclient kennt deine Server und Passwörter',
          description: 'Nutze deine in Slay gespeicherten SSH-Verbindungen und Zugangsdaten ohne erneute Einrichtung.',
          note: 'EINE APP',
          list: [
            {
              title: 'Gespeicherte Passwörter nutzen',
              description: 'Nutze die Zugangsdaten aus deinem verschlüsselten Passwortmanager.',
              note: 'PASSWÖRTER',
              link: 'passwords',
            },
            {
              title: 'Über eigene Server verbinden',
              description: 'Greife mit gespeicherten SSH-Verbindungen, Schlüsseln und Passphrasen auf Datenbanken zu.',
              note: 'SERVER',
              link: 'servers',
            },
            {
              title: 'Arbeitsbereiche trennen',
              description: 'Ordne Datenbankverbindungen, Passwörter und Server nach Profil.',
              note: 'PROFILE',
            },
          ],
        },
        steps: {
          title: 'Von der Verbindung zur ersten Abfrage',
          note: 'SO FUNKTIONIERT’S',
          list: [
            {
              title: 'Datenbank hinzufügen',
              description: 'Wähle den Datenbanktyp und gib die Verbindungsdaten ein.'
            },
            {
              title: 'Sicher verbinden',
              description: 'Nutze gespeicherte Zugangsdaten und bei Bedarf einen SSH-Tunnel.'
            },
            {
              title: 'Mit den Daten arbeiten',
              description: 'Führe Abfragen aus, erkunde Tabellen und verwalte die Datenbankstruktur.'
            },
          ],
        },
        starts: {
          title: 'Einmal speichern, mit einem Klick verbinden',
          note: 'VERBINDUNG HINZUFÜGEN',
          description: 'Halte deine Datenbankverbindungen übersichtlich und jederzeit einsatzbereit.',
          list: [
            {
              title: 'Datenbanktreiber wählen',
              description: 'Wähle dein Datenbanksystem.',
              icon: 'database',
            },
            {
              title: 'Verbindungs-URL einfügen',
              description: 'Eine unterstützte URL vereinfacht die Einrichtung.',
              icon: 'link',
            },
            {
              title: 'Passwort verknüpfen',
              description: 'Nutze Zugangsdaten aus dem Slay-Passwortmanager.',
              icon: 'key',
            },
          ],
        },
        supports: {
          title: 'Ein Client für deine Datenbanken',
          note: 'UNTERSTÜTZTE DATENBANKEN',
          description: 'Arbeite mit deinen vertrauten Datenbanken ohne Toolwechsel.',
          notice: 'Die aufgeführten Versionen wurden mit Slay getestet. Slay unterstützt MongoDB-SRV-Verbindungen, Replikatsätze und Redis Cluster.',
          list: [
            {
              title: 'Relationale Datenbanken',
              subList: [
                {
                  title: 'PostgreSQL',
                  version: '12–18',
                },
                {
                  title: 'MySQL',
                  version: '5.7 und 8.0',
                },
                {
                  title: 'MariaDB',
                  version: '10.6 und 11.4',
                },
                {
                  title: 'SQL Server',
                  version: '2017–2025',
                },
                {
                  title: 'SQLite',
                  version: 'Lokale Datenbankdateien',
                },
              ],
            },
            {
              title: 'Dokumente und Suche',
              subList: [
                {
                  title: 'MongoDB',
                  version: '6 und 7',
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
              title: 'Schlüssel-Wert-Speicher',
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
          title: 'Datenbankzugriff über deine SSH-Server',
          description: [
            'Erreiche Datenbanken ohne direkten Zugriff über eine gespeicherte SSH-Verbindung. Aktiviere SSL/TLS, sofern unterstützt.',
            'Slay öffnet und schließt den Tunnel mit der Verbindung. Mit SSL/TLS kannst du Zertifikat und Hostnamen prüfen.',
          ],
          list: [
            {
              icon: 'computer',
              title: 'Slay',
            },
            {
              icon: 'dns',
              title: 'SSH-Server',
            },
            {
              icon: 'database',
              title: 'Datenbanken',
            },
          ],
        },
        sql: {
          title: 'Abfragen schreiben, prüfen und ausführen',
          description: 'Slay hebt die Syntax deines SQL-Dialekts hervor, schlägt Ergänzungen aus dem aktuellen Schema vor und erkennt Fehler vor dem Start. ⌘+Enter führt die Anweisung am Cursor aus.',
          note: 'SQL-KONSOLE',
          notice: {
            title: 'Ausführungsplan prüfen',
            description: 'EXPLAIN zeigt den Abfrageplan, EXPLAIN ANALYZE misst die Laufzeit. Slay warnt dich vor Datenänderungen.',
            icon: 'account_tree',
          },
          flow: {
            title: 'Für die Tastatur entwickelt',
            description: 'Weniger Klicks, mehr Zeit für deine Daten.',
            list: [
              {
                title: 'Abfrage starten',
                icons: ['keyboard_command_key'],
                texts: ['Enter']
              },
              {
                title: 'SQL formatieren',
                icons: ['keyboard_command_key', 'keyboard_option_key'],
                texts: ['L'],
              },
              {
                title: 'Code auskommentieren',
                icons: ['keyboard_command_key'],
                texts: ['/'],
              },
            ]
          }
        },
        grid: {
          title: 'Daten direkt in der Tabelle bearbeiten',
          description: 'Zeige 100 bis 5.000 Zeilen pro Seite an. Kopiere Zellen als SQL INSERT, CSV, TSV, JSON oder Markdown. Exportiere das ganze Ergebnis als CSV oder JSON.',
          note: 'DATENTABELLE',
          list: [
            {
              title: 'Direkt bearbeiten',
              icon: 'edit',
            },
            {
              title: 'Sortieren und filtern',
              icon: 'filter_list',
            },
            {
              title: 'Suche',
              icon: 'search',
            },
            {
              title: 'Datenexport',
              icon: 'download',
            },
          ]
        },
        sqlPreview: {
          title: 'SQL vor jeder Änderung prüfen',
          note: 'SQL-VORSCHAU',
          description: [
            'Prüfe das von Slay erzeugte SQL, bevor du Änderungen an Datenbankstruktur oder Tabellendaten bestätigst.',
            'In PostgreSQL, SQL Server und SQLite laufen die Änderungen in einer Transaktion. Schlägt eine Anweisung fehl, wird alles zurückgerollt.'
          ],
        },
        diagram: {
          title: 'So hängt deine Datenbank zusammen',
          note: 'BEZIEHUNGSDIAGRAMM',
          description: [
            'Erkunde Struktur und Tabellenbeziehungen im Diagramm.',
            'Zeige Tabellen, Spalten, Fremdschlüssel und auf Wunsch Indizes an. Zoome, verschiebe die Ansicht oder öffne eine Tabelle direkt im Diagramm.'
          ],
        },
        sqlBeyond: {
          title: 'Mehr als ein SQL-Client',
          description: 'Nutze passende Werkzeuge für Dokumente, Schlüssel-Wert-Speicher, Suchmaschinen und lokale Datenbankdateien.',
          note: 'MEHR ALS SQL',
          list: [
            {
              title: 'MongoDB',
              description: 'Öffne Dokumente als Tabelle oder JSON, nutze die Konsole im mongosh-Stil und verwalte Indizes und Benutzer.',
            },
            {
              title: 'Redis und Valkey',
              description: 'Suche Schlüssel nach Präfix, bearbeite Werte, setze die TTL und nutze Pub/Sub.',
            },
            {
              title: 'Elasticsearch und OpenSearch',
              description: 'Prüfe Zustand und Größe von Indizes, sieh JSON-Dokumente ein und nutze die REST-Konsole.',
            },
            {
              title: 'SQLite',
              description: 'Öffne eine lokale Datenbankdatei direkt im Projekt, ohne eigenen Server oder Passwort.',
            },
          ]
        },
        import: {
          title: 'Daten übertragen und Schemas vergleichen',
          description: [
            'Vergleiche Schemas und erstelle ein SQL-Migrationsskript. Prüfe es vor dem Start in der Konsole.',
            'Nur Schemas derselben Verbindung lassen sich vergleichen. Geplante Sicherungen sind nicht verfügbar.',
          ],
          note: 'IMPORT, EXPORT UND VERGLEICH',
          list: [
            {
              title: 'Als SQL-Skript exportieren',
              description: 'Exportiere Struktur, Daten oder beides. Nutze DROP vor CREATE nur, wenn du bestehende Objekte beim Import löschen und neu anlegen möchtest.',
              icon: 'download',
            },
            {
              title: 'Datenbank-Dumps erstellen',
              description: 'Nutze pg_dump oder mysqldump für einen vollständigen Dump, auch per SSH-Tunnel.',
              icon: 'database',
            },
            {
              title: 'SQL und CSV importieren',
              description: 'Führe ein SQL-Skript in einer Transaktion aus oder lade CSV-Daten in eine bestehende Tabelle.',
              icon: 'upload',
            },
            {
              title: 'Schemas vergleichen',
              description: 'Vergleiche Tabellen, Spalten, Schlüssel und Indizes, um neue, geänderte und überzählige Objekte zu erkennen.',
              icon: 'compare_arrows',
            },
          ]
        },
        security: {
          title: 'Deine Daten unter deiner Kontrolle',
          description: 'Schütze Datenbanken vor versehentlichen Änderungen und wahre die Vertraulichkeit deiner Daten und Abfragen.',
          note: 'SICHERHEIT UND DATENSCHUTZ',
          readMode: {
            title: 'Produktivdaten vor versehentlichen Änderungen schützen',
            description: [
              'Aktiviere den Lesemodus, um Datenbanken zu erkunden, ohne Daten versehentlich zu ändern.',
              'Aktiviere „Read-only“ unter „Options“. Abfragen laufen in schreibgeschützten Transaktionen. Die Tabelle lässt keine Änderungen zu.',
            ],
            note: 'LESEMODUS',
            notice: {
              title: 'Manuelle Transaktionen',
              description: 'Im Modus „Tx: manual“ speichert erst „Commit“ die Änderungen. Mit „Rollback“ verwirfst du sie.',
            },
            list: [
              'Deine Abfrage',
              'Lesetransaktion',
              'Produktivdatenbank'
            ],
          },
          privacy: {
            title: 'Deine Abfragen laufen nie über Slay-Server',
            note: 'DATENSCHUTZ',
            list: [
              {
                title: 'Direktverbindungen',
                description: 'Verbinde dich direkt oder über deinen SSH-Tunnel mit der Datenbank.',
                icon: 'link',
              },
              {
                title: 'Verschlüsselte Einstellungen',
                description: 'Nur Verbindungsdaten werden synchronisiert. Slay verschlüsselt Host, Port, Benutzername und Passwortverweis mit deinem Tresorschlüssel.',
                icon: 'key',
              },
              {
                title: 'Lokale Konsolen und Abfrageverlauf',
                description: 'Konsolendateien und Abfrageverlauf bleiben auf diesem Rechner.',
                icon: 'computer',
              },
            ],
            notice: {
              description: 'Slay-Server empfangen oder speichern weder Abfragetexte noch Tabellendaten oder Ergebnisse.',
              list: [
                {
                  title: 'Dein Gerät',
                  icon: 'computer',
                },
                {
                  title: 'Deine Datenbank',
                  icon: 'database',
                },
              ]
            }
          }
        },
        faq: {
          title: 'Häufig gestellte Fragen',
          note: 'FRAGEN UND ANTWORTEN',
          description: 'Wissenswertes zu Datenbanken in Slay.',
          list: [
            {
              title: 'Welche Datenbanken unterstützt Slay?',
              description: 'Slay unterstützt PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB, Redis, Valkey, Elasticsearch und OpenSearch. Oracle, ClickHouse und weitere Systeme werden noch nicht unterstützt.',
            },
            {
              title: 'Werden Daten oder Abfragen an Slay gesendet?',
              description: 'Nein. Slay verbindet deinen Rechner direkt oder per SSH-Tunnel mit der Datenbank. Nur verschlüsselte Verbindungseinstellungen werden synchronisiert.',
            },
            {
              title: 'Wo wird das Datenbankpasswort gespeichert?',
              description: 'Im Passwortmanager. Verbindungen speichern nur einen Verweis. Änderst du das Passwort dort, gilt es für alle verknüpften Verbindungen.',
            },
            {
              title: 'Kann ich eine nur vom Server erreichbare Datenbank nutzen?',
              description: 'Ja. Aktiviere den SSH-Tunnel, wähle einen gespeicherten Server und gib die aus Serversicht erreichbare Adresse ein, meist 127.0.0.1.',
            },
            {
              title: 'Wie schütze ich eine Produktivdatenbank?',
              description: 'Aktiviere „Read-only“ in den Verbindungsoptionen oder wähle „Tx: manual“, um Änderungen erst mit „Commit“ zu speichern.',
            },
            {
              title: 'Kann ich Daten oder ganze Datenbanken exportieren?',
              description: 'Ja. Kopiere Zellen als SQL, CSV, TSV, JSON oder Markdown. Exportiere Ergebnisse als CSV oder JSON und Schemas als SQL-Skript. Für vollständige Dumps nutze pg_dump oder mysqldump.',
            },
            {
              title: 'Was ist noch nicht verfügbar?',
              description: 'Export als .xlsx, Diagramme als Bild, Schemavergleich zwischen Verbindungen und geplante Sicherungen.',
            },
          ],
        },
        cta: {
          title: 'Alle Datenbankaufgaben in Slay erledigen',
          subtitle: 'Nutze gespeicherte Zugänge, starte Abfragen und erkunde Daten in einer App.',
        },
      },
    },
  },
  components: {
    footer: {
      description: 'Die Entwicklungsumgebung für mehrere Arbeitsbereiche. Organisiere deine Tools und vereinfache deine tägliche Arbeit.',
      allRightsReserved: 'Alle Rechte vorbehalten',
      titles: {
        features: 'Funktionen',
        start: 'SLAY holen',
        support: 'Support',
        legal: 'Rechtliches',
      },
    },
  },
  account: {
    profile: {
      title: 'Profil',
      created_at: 'Erstellt',
      updated_at: 'Aktualisiert',
      profileInfo: 'Profildaten',
      profileDescription: 'Persönliche Daten ansehen und verwalten.',
      profileAction: 'Konto verwalten',
      profileActionDescription: 'Ändere deine Kontoeinstellungen.',
      profileRemove: 'Gefahrenbereich',
      profileRemoveDescription: 'Endgültige Aktionen mit Datenverlust',
      deleteAccount: 'Konto löschen',
      deleteAccountDescription: 'Dein Konto und alle Daten dauerhaft löschen',
      deleteConfirm: {
        title: 'Konto löschen',
        text: 'Möchtest du dein Konto wirklich dauerhaft löschen?',
      }
    },
    login: {
      title: 'Willkommen bei SLAY',
      reg_text: 'Noch kein Konto?',
      forgotPassword: 'Passwort vergessen?',
    },
    register: {
      title: 'Registrierung',
      have_account_text: 'Schon ein Konto?',
    },
    forgotPassword: {
      title: 'Passwort zurücksetzen',
      description: 'Gib deine E-Mail-Adresse ein. Wir senden dir einen Link zum Zurücksetzen deines Passworts.',
      submit: 'Link senden',
    },
    resetPassword: {
      title: 'Neues Passwort erstellen',
      description: 'Wähle ein neues Passwort für dein Slay-Konto.',
      submit: 'Neues Passwort speichern',
      invalidLink: 'Der Link ist unvollständig oder ungültig. Fordere einen neuen an.',
      backToLogin: 'Zurück zur Anmeldung',
    },
  },
  download: {
    title: 'SLAY herunterladen',
    subtitle: 'Wähle deine Plattform und lege direkt los',
    instruction: 'Anleitung',
    list: [
      {
        title: 'SLAY herunterladen und installieren',
      },
      {
        title: 'Prüfe die Befehlszeile mit <code>slay help</code>',
      },
      {
        title: 'Greife direkt auf deine Entwicklertools zu',
      },
    ]
  },
  pricing: {
    access: {
      trial: "Deine kostenlose Testphase läuft bis {date}. Einen kostenpflichtigen Tarif kannst du in deinem Profil wählen.",
      subscription: "Du hast bereits ein aktives Abonnement. Du kannst es in deinem Profil verwalten.",
    },
    title: 'Teste Slay 30 Tage kostenlos oder wähle jederzeit einen kostenpflichtigen Tarif.',
    subtitle: 'Nach der Testphase verfügbar',
    description: 'Abos verlängern sich automatisch bis zur Kündigung. Dein Zugang bleibt bis zum Ende des Abrechnungszeitraums bestehen. Je nach Standort können beim Kauf Steuern anfallen.',
    cards: {
      trial: {
        title: 'Slay 30 Tage kostenlos testen',
        description: 'Alle Funktionen. Keine Kreditkarte. Keine automatische Abbuchung.',
        subtitle: '30 TAGE GRATIS',
        list: ['Alle Funktionen enthalten', 'Für macOS, Windows und Linux', 'Keine Zahlungsdaten nötig'],
        btn: '30 Tage kostenlos testen',
        notice: 'Die Testphase beginnt, wenn du dich zum ersten Mal anmeldest und Slay mit deinem Konto öffnest.'
      },
      monthly: {
        title: 'Monatlich',
        discountPrice: "",
        badge: "",
        period: 'Monat',
        list: ['Monatliche Abrechnung', 'Jederzeit kündbar'],
      },
      sixMonths: {
        title: '6 Monate',
        discountPrice: 'Entspricht 8,99 $/Monat',
        badge: '12 % sparen',
        period: '6 Monate',
        list: ['Abrechnung alle 6 Monate']
      },
      yearly: {
        title: 'Jährlich',
        discountPrice: 'Entspricht 7,99 $/Monat',
        badge: '25 % sparen',
        period: 'Jahr',
        list: ['Jährliche Abrechnung']
      }
    },
    steps: {
      title: 'In 4 Schritten loslegen',
      list: [
        {
          title: 'Slay herunterladen',
          description: 'Lade Slay für macOS, Windows oder Linux herunter und starte die lokale Installation.'
        },
        {
          title: 'Anmelden',
          description: 'Erstelle ein sicheres Konto oder melde dich an, um deine Arbeitsbereiche einzurichten.'
        },
        {
          title: '30 Tage gratis',
          description: 'Teste alle Funktionen des App-Starters ohne Zahlungsdaten.'
        },
        {
          title: 'Abrechnung wählen',
          description: 'Wähle erst dann ein Abo, wenn du Slay nach der Testphase weiter nutzen möchtest.'
        },
      ],
    },
    features: {
      title: 'Während der Testphase ist alles freigeschaltet',
      note: 'ALLES INKLUSIVE',
      description: 'Alle SLAY-Funktionen in jedem Tarif',
      list: [
        {
          icon: 'folder',
          title: 'Projekte',
          description: 'Ordne Projekte und öffne sie mit deinen vertrauten Tools.'
        },
        {
          icon: 'workspaces',
          title: 'Arbeitsbereich starten',
          description: 'Starte Arbeitsbereich, Apps und Tools gemeinsam.'
        },
        {
          icon: 'terminal',
          title: 'Konsolen-Aliasse',
          description: 'Speichere häufige Terminalbefehle als kurze, wiederverwendbare Aliasse.'
        },
        {
          icon: 'key',
          title: 'Passwörter',
          description: 'Verwalte Passwörter, API-Schlüssel und vertrauliche Daten.'
        },
        {
          icon: 'cloud',
          title: 'Server',
          description: 'Verbinde dich mit Servern und verwalte entfernte Umgebungen und Dateien.'
        },
        {
          icon: 'database',
          title: 'Datenbanken',
          description: 'Führe SQL-Abfragen aus, durchsuche Tabellen und bearbeite Datensätze.'
        },
      ],
    },
    faq: {
      title: 'Häufig gestellte Fragen',
      description: 'Alles zu Testphase, Zahlung und Einstieg.',
      note: 'FRAGEN UND ANTWORTEN',
      list: [
        {
          title: 'Wann beginnt die Testphase?',
          description: 'Deine 30 kostenlosen Tage beginnen, wenn du dich erstmals anmeldest und SLAY startest.',
        },
        {
          title: 'Brauche ich eine Kreditkarte?',
          description: 'Nein. Du kannst Slay 30 Tage ohne Kreditkarte oder andere Zahlungsdaten testen.',
        },
        {
          title: 'Wird automatisch abgebucht?',
          description: 'Während der Testphase nicht. Du zahlst erst, wenn du ein Abo auswählst und kaufst.',
        },
        {
          title: 'Was passiert nach 30 Tagen?',
          description: 'Die Testphase endet, dein Konto bleibt bestehen. Wähle ein Abo, um SLAY weiter zu nutzen.',
        },
      ],
    },
    cta: {
      title: 'Alle Slay-Funktionen 30 Tage kostenlos testen',
      subtitle: 'Keine Kreditkarte. Keine automatische Abbuchung.',
      btn: '30 Tage kostenlos testen',
    },
  },
  subscription: {
    title: 'Abo',
    subtitle: 'Abo und Abrechnung verwalten',
    trial: {
      title: 'Testzugang',
      subtitle: 'Du nutzt die kostenlose Testversion.',
      description: 'Nutze alle Funktionen und Updates von SLAY.',
      endDate: 'Endet am',
    },
    active: {
      title: 'Abo',
      description: 'Du hast Zugriff auf alle Funktionen und Updates von SLAY.',
      startDate: 'Beginn',
      renewDate: 'Nächste Verlängerung',
    },
    canceled: {
      title: 'Kein aktives Abo',
      subtitle: 'Du hast aktuell kein aktives Abo.',
      description: 'Wähle ein Abo für vollen Zugriff auf alle Funktionen und Updates.',
      endDate: 'Zugang endete am',
      status: 'Zugangsstatus',
      isStatus: 'Eingeschränkt',
      statusDescription: 'Premiumfunktionen gesperrt',
      trial: {
        subtitle: 'Deine kostenlose Testphase ist beendet.',
        description: 'Wähle einen Tarif, um SLAY weiter zu nutzen.',
      },
      isBilling: {
        subtitle: 'Dein Abo ist nicht mehr aktiv.',
        description: 'Verlängere dein Abo für vollen Zugriff.',
      },
    },
    history: {
      title: 'Zahlungsverlauf',
      subTitle: 'Bisherige Zahlungen und Rechnungen ansehen.',
      table: {
        date: 'Datum',
        invoice: 'Rechnung',
        amount: 'Betrag',
        tax: 'Steuer',
        status: 'Status',
      }
    },
    cancel: {
      title: 'Abo kündigen?',
      description: 'Dein Abo bleibt bis zum Ende des laufenden Abrechnungszeitraums aktiv. Danach endet dein Zugang, wenn du nicht verlängerst.'
    },
    thanks: {
      title: 'Vielen Dank für deinen Kauf',
      subtitle: 'Dein Abo wurde aktiviert.',
      welcome: 'Willkommen bei SLAY!',
      description: 'Jetzt stehen dir alle SLAY-Funktionen zur Verfügung.',
      info: {
        title: 'Abodetails',
        list: [
          {
            title: 'Tarif',
          },
          {
            title: 'Nächste Verlängerung',
          },
          {
            title: 'Gezahlter Betrag',
          },
          {
            title: 'Zahlungsart',
          },
        ]
      },
      receipt: 'Beleg an {data} gesendet',
      transaction: 'Transaktions-ID: {data}',
      tax: 'Inkl. {data} Steuern'
    }
  },
  badges: {
    trial: 'Testphase',
    active: 'Aktiv',
    noActive: 'Kein aktives Abo',
  },
  text: {
    haveQuestion: 'Fragen oder Probleme? Wir helfen dir gerne',
    and: 'und',
    charged: 'Abrechnung {data}',
    monthly: 'monatlich',
    semiannually: 'halbjährlich',
    annually: 'jährlich',
    option: 'OPTION'
  },
  consent: {
    title: 'Cookie-Einstellungen',
    text: 'Wir verwenden notwendige Cookies, damit die Website funktioniert. Mit deiner Zustimmung nutzen wir auch Analyse-Cookies, um zu verstehen, wie die Website genutzt wird.',
    accept: 'Akzeptieren',
    decline: 'Ablehnen',
    settings: 'Einstellungen',
    save: 'Speichern',
    necessary: 'Notwendig',
    necessaryHint: 'Anmeldung, Sprache und diese Auswahl. Immer aktiv.',
    analytics: 'Analyse',
    analyticsHint: 'Google Analytics und Microsoft Clarity helfen uns, die Website zu verbessern.',
    footerLink: 'Cookie-Einstellungen',
  },
}
