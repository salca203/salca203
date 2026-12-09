# Spielezimmer

Statische Seite ohne Build-Schritt (läuft direkt über GitHub Pages).

```
index.html            Grundgerüst (Meta, CSP, Body, Skript-Reihenfolge)
css/                  Styles in 7 Schichten (Reihenfolge = Cascade, nicht ändern)
js/config.js          Version + Reihenfolge der Spiele (GAME_IDS)
js/core.js            Hilfsfunktionen, Zustand, Spiele-Register
js/ui.js              Startseite, Karten, Profil, Spielstart
js/data/              Länderliste, Anleitungen
js/thumbs/            Vorschaubilder (große Datenblöcke)
js/games/             ein Spiel = eine Datei
js/features/          Zusatzfunktionen (Schach-Uhr, Suche, Farbschwäche-Modus, Impressum …)
js/main.js            Start der Seite
tools/                bump-version.py (Cache), build-single.py (Einzeldatei)
```

Wichtig: Die Skripte teilen sich globale Variablen, daher bleibt die Reihenfolge in
`index.html` maßgeblich. Neues Spiel: Datei in `js/games/` anlegen, eine
`<script defer src="…">`-Zeile VOR `js/main.js` ergänzen und die ID in `GAME_IDS` eintragen.
Nach Änderungen `python3 tools/bump-version.py` ausführen, damit Browser keine alten Dateien nutzen.
