# Altersvorsorgedepot 2027 (öffentliche Fassung)

- `index.html` ist Quelle und fertige Seite zugleich: eine Datei, ohne Build, ohne fremde Server.
- Der Hinweiskasten steht direkt unter dem Titel, über der Zeile „Beispiele“, und bleibt vollständig: keine Anlage- oder Steuerberatung, keine Empfehlung, Stand der Daten, keine Garantie, keine Pflicht zur Aktualisierung.
- Keine Anbieterempfehlungen. Die Reihenfolge ergibt sich nur aus den Kosten, bei Gleichstand alphabetisch.
- Keine persönlichen Daten, keine Namen, keine echten Einkommen.
- Ändern sich Daten, auch den Stand im Hinweiskasten und unter „Rechenweg“ anpassen.
- Schrift: IBM Plex Sans (400 bis 600), in der Datei eingebettet.
- Farben: nur die Palette in `pruefen.mjs` (`ERLAUBT`), auch in Diagrammen. Die Seite startet immer hell, auch bei dunkel eingestelltem Gerät. Dunkel gibt es nur über den Knopf oben. Überschriften Marine, Links und Knöpfe Dunkelblau, Orange nur für Hinweiskasten, Herz und eine Diagrammreihe.
- Die Hinweise stehen wortgleich auch in `README.md` (GitHub-Startseite). Bei sichtbaren Änderungen die Screenshots in `bilder/` erneuern.
- Vor jedem Commit: `node pruefen.mjs`. Veröffentlicht wird nur nach Freigabe.
- Commit-Nachrichten ohne Co-Autor- oder Werkzeugzeilen. An dem Projekt wird mit verschiedenen Werkzeugen gearbeitet.
