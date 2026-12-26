# Rundum

[Direkt spielen](https://mcg385.github.io/Rundum/)

Private Spieleabende im Browser. Erstelle eine Lobby und teile den Einladungslink mit deiner Gruppe. Ihr könnt zwischen Kartentisch, Kritzelblitz, Flottenfunk, Bildsalat, Guess Poker und Memewerk wechseln. Looprace ist eine Vorschau.

Für einen Test ohne weitere Personen kannst du Testspieler hinzufügen. Bildsalat und Memewerk benötigen insgesamt drei Plätze.

Über **Meine Lobby** kommst du jederzeit zurück zur Runde. Während ihr stöbert, bleibt die Gruppe verbunden. Unter **Spielerzahl** passt sich „Unsere Runde“ automatisch der Lobbygröße an. Außerdem könnt ihr nach Kategorie filtern und die Spiele nach Namen oder Spielerzahl sortieren.

Bei **Kritzelblitz** könnt ihr die Zeichenzeit, die Anzahl der Durchgänge und eigene Begriffe festlegen. Nach der letzten Runde könnt ihr die Bilder aus dem gemeinsamen Skizzenbuch als PNG speichern.

Nach einem erkannten Verbindungsabbruch bleibt der Platz fünf Sekunden für einen schnellen Wiedereinstieg reserviert. Danach wird die Person aus der Lobby entfernt. Spielt sie aktiv mit, endet die laufende Partie. Wartende können gehen, ohne die Partie zu unterbrechen.

Nach „Spiel starten“ legt die Leitung die Regeln direkt in Kritzelblitz, Bildsalat und Guess Poker fest. Vor jeder Partie zählen alle gemeinsam von drei herunter. Die Spieltöne kannst du oben über das Lautsprechersymbol ausschalten. Der Browser merkt sich deine Wahl.

Bei **Bildsalat** füllt ihr bis zu drei Lücken mit Handkarten, eigenen Texten und animierten Bildantworten. Eine wechselnde Jury oder die ganze Gruppe wählt den besten Beitrag. Für den Lückentextmodus gibt es 90 Aufgaben und 286 Antworten. Die Bonuskarten nutzen einzelne Wörter aus [Spielwörter](https://github.com/marekventur/spielwoerter) (CC0). Eigene Sets lassen sich im Browser speichern. Externe Bildlinks sind standardmäßig deaktiviert.

## Technische Vorschau

Dieses Repository enthält die veröffentlichte Website für GitHub Pages. Der Browser, der die Lobby erstellt, führt die Spielregeln in WebAssembly aus und muss geöffnet bleiben. Das gilt auch nach Übergabe der Spielleitung. Die Verbindung läuft über WebRTC mit PeerJS zur Vermittlung. Manche Netzwerke blockieren die Direktverbindung. Verwende einen Spitznamen und teile den Link nur mit deiner Gruppe.

Die Lizenzen der eingebundenen Komponenten stehen in [THIRD_PARTY.txt](THIRD_PARTY.txt).
