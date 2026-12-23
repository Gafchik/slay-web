export default {
  faq: {
    aiBadge: 'KI-Support',
    title: 'Frag Slay',
    subtitle: 'Unser KI-Assistent kennt alle Funktionen von Slay und antwortet sofort. Du liest lieber selbst nach? Hier findest du alle Themen.',
    browseByTopic: 'Oder wähle ein Thema',
    searchPlaceholder: 'Fragen suchen…',
    noResults: 'Keine Fragen zu „{query}“ gefunden.',
    ctaEyebrow: 'Kommst du nicht weiter?',
    ctaTitle: 'Noch Fragen?',
    ctaSubtitle: 'Frag unseren KI-Assistenten oder schreib uns. Wir helfen dir bei der Einrichtung.',
    askAi: 'KI-Assistenten fragen',
    categories: [
      {
        label: 'Projektverwaltung',
        items: [
          { q: 'Wozu brauche ich die Projektverwaltung?', a: 'Öffne ein Projekt mit einem Klick im passenden Programm. Die Suche in Ordnern oder im Dialog „Ordner öffnen“ deiner IDE entfällt.' },
          { q: 'Wie füge ich ein Projekt hinzu?', a: 'Zieh den Projektordner und eine Programmverknüpfung in Slay. Fertig!' },
          { q: 'Muss ich jedem Projekt eine IDE zuweisen?', a: 'Nein, ein Standardprogramm für das Projekt ist optional.' },
          { q: 'Kann ich häufig genutzte Projekte anheften?', a: 'Ja. Markiere das Projekt als Favorit, damit es oben in der Liste bleibt.' },
          { q: 'Kann ich meine Projekte durchsuchen?', a: 'Ja, du kannst die Liste nach Projektnamen filtern.' },
        ],
      },
      {
        label: 'App-Starter',
        items: [
          { q: 'Wozu dient der App-Starter?', a: 'Sammle alle täglich genutzten Programme an einem Ort, damit du ihre Verknüpfungen nicht mehr suchen musst.' },
          { q: 'Wie füge ich ein Programm hinzu?', a: 'Zieh die Verknüpfung in den Ablagebereich.' },
          { q: 'Kann ich mehrere Programme gleichzeitig starten?', a: 'Ja. Wähle die Programme aus und starte alle mit einem Klick.' },
        ],
      },
      {
        label: 'Konsolen-Aliasse',
        items: [
          { q: 'Wozu dienen Aliasse?', a: 'Speichere lange Terminalbefehle für SSH-Verbindungen oder Builds unter kurzen Namen, damit du sie nicht täglich neu eingeben musst.' },
          { q: 'Wo funktionieren Aliasse?', a: 'Dank der CLI-Integration in jedem Terminal auf deinem Rechner, auch außerhalb von Slay.' },
          { q: 'Welche CLI-Befehle gibt es?', a: 'slay run <alias> — Gespeicherten Alias ausführen.\nslay alias list — Alias interaktiv auswählen.\nslay project list [ide] — Projekt auswählen und öffnen.\nslay project run <project> [ide] — Bestimmtes Projekt direkt öffnen.\nslay profile — Aktives Profil anzeigen.\nslay profile list — Profil aus der Liste auswählen.\nslay profile use <name> — Profil über seinen Namen wechseln.\nslay version — Installierte CLI-Version anzeigen.\nslay help — Befehlshilfe anzeigen.' },
        ],
      },
      {
        label: 'Passwortmanager',
        items: [
          { q: 'Wozu dient er?', a: 'Ordne deine Zugangsdaten in einem Tresor mit Ordnern, damit du nie wieder Chatverläufe durchsuchen musst.' },
          { q: 'Wie wird der Tresor verschlüsselt?', a: 'Slay nutzt Argon2id zur Schlüsselableitung und XChaCha20-Poly1305 zur Datenverschlüsselung. Alles läuft auf deinem Gerät.' },
          { q: 'Was passiert, wenn ich mein Master-Passwort vergesse?', a: 'Beim Einrichten erhältst du einen einmaligen Wiederherstellungscode. Ohne ihn lassen sich die verschlüsselten Daten nicht wiederherstellen.' },
        ],
      },
      {
        label: 'SSH / SFTP',
        items: [
          { q: 'Wie erkennt Slay gefälschte Server?', a: 'Slay speichert den Fingerabdruck des Hostschlüssels beim ersten Verbindungsaufbau und warnt dich ausdrücklich, wenn er sich später ändert.' },
          { q: 'Kann ich Dateien zwischen zwei eigenen Servern übertragen?', a: 'Ja, per Drag-and-drop. Die Dateien werden direkt zwischen den Servern übertragen, ohne Umweg über deinen Rechner.' },
          { q: 'Gibt es ein integriertes Terminal?', a: 'Ja, es nutzt direkt die SSH-Verbindung. Eine separate Terminal-App brauchst du nicht.' },
          { q: 'Wird Portweiterleitung unterstützt?', a: 'Ja, du richtest sie direkt in der SSH-Verbindung ein.' },
        ],
      },
      {
        label: 'Profile',
        items: [
          { q: 'Was ist ein Profil?', a: 'Eine eigene Umgebung mit Projekten, Servern, Passwörtern, Aliassen und Programmen. So trennst du Arbeit, private Projekte und Kundenaufträge.' },
        ],
      },
      {
        label: 'Abo und Abrechnung',
        items: [
          { q: 'Gibt es eine kostenlose Testphase?', a: 'Ja, einen Monat ab der Registrierung.' },
          { q: 'Wie kündige ich?', a: 'Jederzeit über dein Konto auf der Website. Dein Zugang bleibt bis zum Ende des bezahlten Zeitraums bestehen.' },
          { q: 'Kann ich eine Erstattung erhalten?', a: 'Ja, innerhalb von 14 Tagen nach der ersten Zahlung über Paddle. Das gilt nur für den Erstkauf, nicht für Verlängerungen oder ungenutzte Zeit.' },
          { q: 'Wer wickelt die Zahlungen ab?', a: 'Paddle übernimmt die Abrechnung und Steuern einschließlich der Mehrwertsteuer. Auf deinem Kontoauszug kann Paddle als Zahlungsempfänger erscheinen.' },
        ],
      },
      {
        label: 'Sicherheit und Datenschutz',
        items: [
          { q: 'Kann Slay meine Passwörter oder privaten Schlüssel sehen?', a: 'Nein. Dein Gerät ver- und entschlüsselt die Daten lokal. Private SSH-Schlüssel werden nie hochgeladen. Nur der lokale Dateipfad wird gespeichert.' },
          { q: 'Verkauft ihr meine Daten?', a: 'Nein. Nur notwendige Dienste erhalten Daten, darunter Paddle für Zahlungen, Google bei der Anmeldung mit Google und unsere Infrastrukturanbieter.' },
          { q: 'Erfasst ihr meine IP-Adresse oder mein Gerät?', a: 'Nein, jedenfalls nicht gezielt.' },
        ],
      },
      {
        label: 'Allgemeines',
        items: [
          { q: 'Welche Plattformen werden unterstützt?', a: 'macOS (Intel und Apple Silicon), Windows und Linux.' },
          { q: 'Brauche ich eine Internetverbindung?', a: 'Ja, Slay bietet keinen vollständigen Offline-Modus.' },
          { q: 'Wie funktionieren Updates?', a: 'Automatisch beim Start oder manuell über „Update“ in deinem Profil.' },
        ],
      },
    ],
  },
}
