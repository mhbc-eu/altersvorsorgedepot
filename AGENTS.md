# Altersvorsorgedepot 2027 (öffentliche Fassung)

- `index.html` ist Quelle und fertige Seite zugleich: eine Datei, ohne Build, ohne fremde Server.
- Der Hinweiskasten steht direkt unter dem Titel, über der Zeile „Beispiele“, und bleibt vollständig: keine Anlage- oder Steuerberatung, keine Empfehlung, keine Provisionen, Offenlegung (Wortlaut nicht ohne Rücksprache ändern), Stand der Daten, keine Garantie, keine Pflicht zur Aktualisierung.
- Der Hinweiskasten ist einklappbar, startet aber bei jedem Aufruf ausgeklappt. Das Einklappen wird nicht gespeichert.
- Keine Anbieterempfehlungen. Die Reihenfolge ergibt sich nur aus den Kosten, bei Gleichstand alphabetisch.
- Keine Ratschläge: Texte beschreiben, was gilt oder möglich ist, und sagen nicht, was jemand tun soll. `pruefen.mjs` sucht nach bekannten Formulierungen.
- Anbieterkosten nur von der Seite des Anbieters übernehmen und die Adresse in `SEITEN` eintragen. Wer dort fehlt, bekommt in der Tabelle automatisch den Zusatz „Nicht auf der Anbieterseite geprüft“. Sperren von Webseiten nicht umgehen.
- Alle Teile der Seite lesen Anbieter aus `LISTE`, nicht direkt aus `ANBIETER`. Dort sind eigene Anbieter und geänderte Kosten des Besuchers enthalten (`setzeEigen`, gespeichert nur im Browser unter `avd2027-eigene`).
- Keine persönlichen Daten, keine Namen, keine echten Einkommen.
- Ändern sich Daten, auch den Stand im Hinweiskasten und unter „Rechenweg“ anpassen.
- Schrift: IBM Plex Sans (400 bis 600), in der Datei eingebettet.
- Farben: nur die Palette in `pruefen.mjs` (`ERLAUBT`), auch in Diagrammen. Die Seite startet immer hell, auch bei dunkel eingestelltem Gerät. Dunkel gibt es nur über den Knopf oben. Überschriften Marine, Links und Knöpfe Dunkelblau, Orange nur für Hinweiskasten, Herz und eine Diagrammreihe.
- Die Hinweise stehen wortgleich auch in `README.md` (GitHub-Startseite). Bei sichtbaren Änderungen die Screenshots in `bilder/` erneuern.
- Vor jedem Commit: `node pruefen.mjs`. Kleine Änderungen an Bedienung und Darstellung dürfen danach direkt veröffentlicht werden. Vorher fragen bei Hinweistexten, Aussagen über den Betreiber, Anbieterdaten, Rechenweg und größeren Umbauten.
- Commit-Nachrichten ohne Co-Autor- oder Werkzeugzeilen. An dem Projekt wird mit verschiedenen Werkzeugen gearbeitet.
