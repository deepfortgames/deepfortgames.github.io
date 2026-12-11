/* Turncore und Streetcrown auf Deutsch (Übersetzung; maßgeblich ist die französische Fassung). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Datenschutzerklärung von Turncore', updated: 'Zuletzt aktualisiert: 11. Dezember 2026',
    s: [
      ['Wer sind wir?', [`Turncore ist ein Spiel von Deepfort Games ({{SOCIETE}}). Verantwortlicher: Deepfort Games. Bei Fragen: ${SUP} oder {{EMAIL}}.`]],
      ['Das Wichtigste', [
        '• Kein Konto, keine Anmeldung. Deepfort Games hat keinen Server für das Spiel und erhält keine personenbezogenen Daten, außer wenn du uns schreibst.',
        '• Dein Fortschritt und deine Einstellungen bleiben auf deinem Gerät.',
        '• Das Spiel zeigt keine Werbung und nutzt keine Statistik- oder Tracking-Tools.',
        '• Käufe laufen über den App Store oder Google Play: Wir sehen deine Zahlungsdaten nie.']],
      ['Auf deinem Gerät gespeicherte Daten', [
        'Das Spiel speichert auf deinem Gerät: dein Spielerlevel, deine Zahnräder und Edelsteine, deine Rekorde, was du freigeschaltet hast (Werkstatt, Notizbuch, Abzeichen, Pass), deine laufende Partie, deine Einstellungen (Sprache, Ton, Musik, Akkusparmodus) und die Liste der bereits gelieferten Käufe. Diese Daten werden nicht an uns gesendet.',
        'Sie werden gelöscht, wenn du das Spiel deinstallierst oder seine Daten löschst; du kannst auch alles zurücksetzen unter Einstellungen › Konto › Fortschritt löschen. Wenn die Sicherung deines Geräts (iCloud oder Android-Sicherung) aktiviert ist, können diese Daten darin enthalten sein; diese Sicherung wird von Apple oder Google verwaltet, nicht von uns.']],
      ['Werbung und Statistiken', [
        'Derzeit zeigt Turncore keine Werbung, enthält kein Tool zur Reichweitenmessung und nutzt nicht die Werbe-ID deines Geräts.',
        'Sollten wir eines Tages Werbung oder Statistiken hinzufügen, wird diese Erklärung vorher aktualisiert, der Anbieter wird hier genannt, und das Spiel fragt nach deiner Einwilligung, wenn das Gesetz es verlangt.']],
      ['Käufe im Spiel', [
        'Edelsteine, „Keine Werbung“, das Startpaket und der Goldpass werden über das In-App-Kaufsystem des App Store (Apple) oder von Google Play (Google) bezahlt, nach deren eigenen Datenschutzrichtlinien. Deepfort Games erhält weder deinen Namen noch deine E-Mail-Adresse noch deine Zahlungsdaten. Das Spiel erhält auf deinem Gerät nur, was nötig ist, um dir den gekauften Inhalt zu geben (Produkt- und Bestellkennungen). „Käufe wiederherstellen“ fragt beim App Store oder bei Google Play nach. Für eine Erstattung wende dich an den Store, in dem du bezahlt hast.']],
      ['Wenn du uns schreibst', [
        `Wenn du uns kontaktierst (Formular „Hilfe und Kontakt“ unter ${SUP} oder E-Mail), erhalten wir deine E-Mail-Adresse, deine Nachricht und, wenn du aus dem Spiel kommst, den Namen des Spiels, seine Version und deinen Gerätetyp (iPhone, iPad oder Android). Das Formular wird über den Dienst Web3Forms (https://web3forms.com) übermittelt, der uns die Nachricht per E-Mail weiterleitet. Wir nutzen diese Angaben nur, um dir zu antworten (Grundlage: unser berechtigtes Interesse an der Bearbeitung deiner Anfrage), und bewahren sie höchstens 3 Jahre nach unserem letzten Austausch auf.`]],
      ['Was wir nicht tun', [
        '• Kein Konto, kein Chat zwischen Spielern, keine Standortermittlung.',
        '• Kein Zugriff auf deine Kontakte, Fotos, Dateien, dein Mikrofon oder deine Kamera.',
        '• Kein Verkauf und keine Vermietung von Daten.']],
      ['Alter', ['Turncore richtet sich an Spieler ab 13 Jahren; es ist nicht für Kinder unter 13 Jahren gedacht. Minderjährige müssen vor jedem Kauf die Erlaubnis eines Elternteils einholen.']],
      ['Rechtsgrundlagen, Speicherdauer und Übermittlungen', ['Die auf deinem Gerät gespeicherten Daten sind für das Funktionieren des Spiels nötig (Speichern deines Fortschritts) und bleiben dort, solange das Spiel installiert ist oder bis du sie löschst. Die Lieferung und Wiederherstellung von Käufen ist nötig, um dir zu geben, was du gekauft hast. Apple, Google und Web3Forms können Daten außerhalb der Europäischen Union verarbeiten, nach ihren eigenen Regeln und mit den im europäischen Recht vorgesehenen Garantien.']],
      ['Deine Rechte', [`Du kannst Auskunft über deine Daten, ihre Berichtigung oder Löschung verlangen oder ihrer Nutzung widersprechen. Da Deepfort Games keine Spieldaten über dich speichert, nutzt du am einfachsten Einstellungen › Konto › Fortschritt löschen im Spiel. Du kannst uns auch über ${SUP} oder an {{EMAIL}} schreiben und dich in Frankreich an die CNIL wenden (https://www.cnil.fr).`]],
      ['Änderungen', ['Wenn sich diese Erklärung ändert, wird das Datum oben auf der Seite aktualisiert; wichtige Änderungen werden im Spiel angekündigt.']],
    ],
  },
  tcFaq: { faq: 'Häufige Fragen', q: [
    ['Wann erscheint Turncore?', ['Das Spiel ist in Arbeit. Das Erscheinungsdatum wird auf dieser Seite und auf der Seite des Spiels angekündigt: https://deepfortgames.com/turncore/']],
    ['Auf welchen Geräten kann man spielen?', ['Turncore erscheint für iPhone und iPad (App Store) und Android (Google Play). Es wird im Querformat gespielt.']],
    ['Ich habe bezahlt, aber meinen Kauf nicht erhalten', [
      '1. Prüfe deine Internetverbindung, schließe das Spiel vollständig und starte es neu.',
      '2. Gehe zu Einstellungen › Konto › Käufe wiederherstellen.',
      '3. Prüfe, ob du mit demselben Google- oder Apple-Konto angemeldet bist wie beim Kauf.',
      '4. Wenn sich nichts ändert, schreib uns über das Formular unten und gib die Bestellnummer aus der Quittung per E-Mail an (Google Play: beginnt mit GPA.; oder die Apple-Bestellnummer).',
      `Zahlungen und Erstattungen werden von Google und Apple abgewickelt, nicht von uns. Google Play: ${G} · App Store: ${A}`]],
    ['Wie stelle ich meine Käufe wieder her?', [
      'Gehe zu Einstellungen › Konto › Käufe wiederherstellen (die Schaltfläche ist auch unten im Shop), angemeldet mit dem Google- oder Apple-Konto, das du für den Kauf genutzt hast. „Keine Werbung“ und das Startpaket kommen kostenlos zurück, auf demselben oder einem neuen Gerät.',
      'Edelsteine und der Goldpass werden beim Kauf verbraucht: Sie können nicht wiederhergestellt werden.',
      'Ein Kauf auf Android lässt sich nicht auf iPhone oder iPad wiederherstellen und umgekehrt: Jeder Store verwaltet seine eigenen Käufe.']],
    ['Ich habe meinen Fortschritt verloren', [
      'Turncore hat kein Konto: Dein Spielstand wird nur auf deinem Gerät gespeichert. Wir haben keine Kopie davon und können ihn nicht wiederherstellen.',
      'Er wird gelöscht, wenn du das Spiel deinstallierst, seine Daten löschst oder Einstellungen › Konto › Fortschritt löschen nutzt.',
      'Um ihn beim Gerätewechsel zu behalten, aktiviere die Gerätesicherung (Google-Sicherung auf Android, iCloud auf iPhone und iPad) und stelle sie auf dem neuen Gerät wieder her: Je nach Gerät werden die Spieldaten mitgenommen.',
      'Deine Käufe „Keine Werbung“ und Startpaket lassen sich immer wiederherstellen (siehe vorherige Frage).']],
    ['Welche Daten nutzt das Spiel?', ['Keine Daten verlassen dein Gerät: kein Konto, keine Werbung, keine Statistiken. Alles wird in der Datenschutzerklärung erklärt: https://deepfortgames.com/turncore/confidentialite/']],
    ['Ich möchte das Spiel vor dem Erscheinen testen', ['Schreib uns über das Formular unten und nenne dein Gerät (iPhone, iPad oder Android). Wir melden uns, sobald eine Testversion bereit ist.']],
  ] },
  scPrivacy: {
    title: 'Datenschutzerklärung von Streetcrown', updated: 'Zuletzt aktualisiert: 11. Dezember 2026',
    s: [
      ['Wer sind wir?', [`Streetcrown ist ein Spiel von Deepfort Games ({{SOCIETE}}). Verantwortlicher: Deepfort Games. Bei Fragen: ${SUP} oder {{EMAIL}}.`]],
      ['Das Wichtigste', [
        '• Kein Konto, keine Anmeldung. Deepfort Games hat keinen Server für das Spiel und erhält keine personenbezogenen Daten, außer wenn du uns schreibst.',
        '• Dein Fortschritt, dein Profil und deine Einstellungen bleiben auf deinem Handy.',
        '• Das Spiel zeigt keine Werbung, nutzt keine Statistik- oder Tracking-Tools und kontaktiert keinen fremden Server: Bilder, Videos, Texte und Schriften sind in der App enthalten.',
        '• Eventuelle Käufe laufen über den App Store oder Google Play: Wir sehen deine Zahlungsdaten nie.']],
      ['Auf deinem Handy gespeicherte Daten', [
        'Das Spiel speichert auf deinem Gerät: dein Spielerprofil (den Spitznamen, den du wählst, Startfigur, Spielzeit), den Verlauf deiner Leben (Richtung, Figur, Punktzahl, erreichtes Vermögen, Datum), deine Erfolge, deine laufende Partie und deine Einstellungen (Musik, Effekte, Vibration, Benachrichtigungen, Sprache, Datenschutzeinstellungen). Diese Daten werden nicht an uns gesendet.',
        'Du kannst sie jederzeit unter Optionen › Meine Daten herunterladen oder löschen. Sie werden auch gelöscht, wenn du das Spiel deinstallierst oder seine Daten löschst. Wenn die Sicherung deines Handys (iCloud oder Android-Sicherung) aktiviert ist, können diese Daten darin enthalten sein; diese Sicherung wird von Apple oder Google verwaltet, nicht von uns. Der Spitzname bleibt auf deinem Handy: Verwende lieber nicht deinen echten Namen.']],
      ['Werbung und Statistiken', [
        'Derzeit zeigt Streetcrown keine Werbung, enthält kein Tool zur Reichweitenmessung und nutzt nicht die Werbe-ID deines Handys. Die Schalter „Statistiken“ und „Werbung“ unter Optionen › Einwilligungen sind standardmäßig aus und senden nichts.',
        'Sollten wir eines Tages Werbung oder Statistiken hinzufügen, wird diese Erklärung vorher aktualisiert, der Anbieter wird hier genannt, und das Spiel fragt vor jeder Erhebung nach deiner Einwilligung.']],
      ['Käufe im Spiel', ['Falls das Spiel kostenpflichtige Inhalte anbietet, werden sie über das In-App-Kaufsystem des App Store (Apple) oder von Google Play (Google) bezahlt, nach deren eigenen Datenschutzrichtlinien. Deepfort Games erhält weder deinen Namen noch deine E-Mail-Adresse noch deine Zahlungsdaten. Das Spiel erhält auf deinem Handy nur, was nötig ist, um dir den gekauften Inhalt zu geben (Produkt- und Bestellkennungen). „Meine Käufe wiederherstellen“ fragt beim App Store oder bei Google Play nach. Für eine Erstattung wende dich an den Store, in dem du bezahlt hast.']],
      ['Wenn du uns schreibst', [`Wenn du uns kontaktierst (Formular „Hilfe und Kontakt“ unter ${SUP} oder E-Mail), erhalten wir deine E-Mail-Adresse, deine Nachricht und, wenn du aus dem Spiel kommst, den Namen des Spiels, seine Version und deinen Handytyp (iPhone oder Android). Das Formular wird über den Dienst Web3Forms (https://web3forms.com) übermittelt, der uns die Nachricht per E-Mail weiterleitet. Wir nutzen diese Angaben nur, um dir zu antworten (Grundlage: unser berechtigtes Interesse an der Bearbeitung deiner Anfrage), und bewahren sie höchstens 3 Jahre nach unserem letzten Austausch auf.`]],
      ['Was wir nicht tun', [
        '• Kein Konto, kein Chat zwischen Spielern, keine Standortermittlung.',
        '• Kein Zugriff auf deine Kontakte, Fotos, Dateien, dein Mikrofon oder deine Kamera.',
        '• Kein Verkauf und keine Vermietung von Daten.']],
      ['Alter', ['Streetcrown behandelt erwachsene Themen (Armut, Geld, leichte Gewalt). Es richtet sich an Jugendliche und Erwachsene und ist nicht für Kinder unter 13 Jahren gedacht. Minderjährige müssen vor jedem Kauf die Erlaubnis eines Elternteils einholen.']],
      ['Rechtsgrundlagen, Speicherdauer und Übermittlungen', ['Die auf deinem Handy gespeicherten Daten sind für das Funktionieren des Spiels nötig (Speichern deines Fortschritts) und bleiben dort, solange das Spiel installiert ist oder bis du sie löschst. Die Lieferung und Wiederherstellung von Käufen ist nötig, um dir zu geben, was du gekauft hast. Apple, Google und Web3Forms können Daten außerhalb der Europäischen Union verarbeiten, nach ihren eigenen Regeln und mit den im europäischen Recht vorgesehenen Garantien.']],
      ['Deine Rechte', [`Du kannst Auskunft über deine Daten, ihre Berichtigung oder Löschung verlangen oder ihrer Nutzung widersprechen. Da Deepfort Games keine Spieldaten über dich speichert, nutzt du am einfachsten Optionen › Meine Daten im Spiel. Du kannst uns auch über ${SUP} oder an {{EMAIL}} schreiben und dich in Frankreich an die CNIL wenden (https://www.cnil.fr).`]],
      ['Änderungen', ['Wenn sich diese Erklärung ändert, wird das Datum oben auf der Seite aktualisiert; wichtige Änderungen werden im Spiel angekündigt.']],
    ],
  },
  scFaq: { faq: 'Häufige Fragen', q: [
    ['Wann erscheint Streetcrown?', ['Das Spiel ist in Arbeit. Das Erscheinungsdatum wird auf dieser Seite und auf der Seite des Spiels angekündigt: https://deepfortgames.com/streetcrown/']],
    ['Auf welchen Handys kann man spielen?', ['Streetcrown erscheint für iPhone (App Store) und Android (Google Play). Es wird im Hochformat gespielt, mit einer Hand.']],
    ['Worum geht es im Spiel?', ['Du spielst einen Menschen, der alles verloren hat, auf der Straße schläft und bei null anfängt. Jede Szene endet mit einer Entscheidung: Deine Entscheidungen verändern dein Geld, deine Gesundheit, deinen Ruf und den Rest deiner Geschichte.']],
    ['Ich habe bezahlt, aber meinen Kauf nicht erhalten', [
      '1. Prüfe deine Internetverbindung, schließe das Spiel vollständig und starte es neu.',
      '2. Gehe zu Optionen › Meine Käufe wiederherstellen.',
      '3. Prüfe, ob du mit demselben Google- oder Apple-Konto angemeldet bist wie beim Kauf.',
      '4. Wenn sich nichts ändert, schreib uns über das Formular unten und gib die Bestellnummer aus der Quittung per E-Mail an (Google Play: beginnt mit GPA.; oder die Apple-Bestellnummer).',
      `Der Shop des Spiels ist noch nicht geöffnet. Sobald er öffnet, werden Zahlungen und Erstattungen von Google und Apple abgewickelt, nicht von uns. Google Play: ${G} · App Store: ${A}`]],
    ['Wie stelle ich meine Käufe wieder her?', [
      'Gehe zu Optionen › Meine Käufe wiederherstellen, angemeldet mit dem Google- oder Apple-Konto, das du für den Kauf genutzt hast. Dauerhaft gekaufte Inhalte kommen kostenlos zurück, auf demselben oder einem neuen Handy.',
      'Ein Kauf auf Android lässt sich nicht auf dem iPhone wiederherstellen und umgekehrt: Jeder Store verwaltet seine eigenen Käufe.']],
    ['Ich habe meinen Fortschritt verloren', [
      'Streetcrown hat kein Konto: Dein Spielstand wird nur auf deinem Handy gespeichert. Wir haben keine Kopie davon und können ihn nicht wiederherstellen.',
      'Er wird gelöscht, wenn du das Spiel deinstallierst, seine Daten löschst oder Optionen › Meine Daten › Meine Daten und meinen Fortschritt löschen nutzt.',
      'Um ihn beim Handywechsel zu behalten, aktiviere die Sicherung (Google-Sicherung auf Android, iCloud auf dem iPhone) und stelle sie auf dem neuen Handy wieder her. Optionen › Meine Daten › Meine Daten herunterladen gibt dir außerdem eine Kopie.']],
    ['Wie ändere ich meine Datenschutzeinstellungen?', ['Unter Optionen › Meine Einwilligungen verwalten. Das Spiel zeigt keine Werbung und sendet keine Statistiken: Alles wird in der Datenschutzerklärung erklärt: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Ich möchte das Spiel vor dem Erscheinen testen', ['Schreib uns über das Formular unten und nenne dein Handy (iPhone oder Android). Wir melden uns, sobald eine Testversion bereit ist.']],
  ] },
};
