# Lernen – KI-Ingenieurwissenschaften

Lern-App im iOS-Stil (Liquid Glass) für alle Module des Semesters. Läuft im Browser und lässt sich auf dem iPhone über **Teilen → Zum Home-Bildschirm** wie eine App installieren (offline-fähig).

**Live:** https://ameliedusa.github.io/lernapps/

## Module
- Datenbanken
- Numerische Methoden der KI
- Deep Learning Methoden
- Algorithmen & Datenstrukturen
- Computernetzwerke
- Signalverarbeitung

## Funktionen
- **Karteikarten** mit Spaced Repetition (Leitner-System), Wischgesten und Umdrehen
- **Quiz** (Multiple Choice mit Erklärungen) pro Kapitel oder Modul
- **Begriffe-Quiz**: Definition lesen, passenden Begriff wählen
- **Zusammenfassungen** je Kapitel, **Glossar** und **globale Suche**
- **Fortschritt**: Lernserie, Beherrschung je Modul, Export/Import
- Formeln mit KaTeX, Dark Mode, offline per Service Worker

Der Lernfortschritt wird nur lokal im Browser gespeichert.

## Inhalte bearbeiten
Jedes Modul ist eine eigene Datei (`datenbanken.js`, `numerik.js`, …) mit Kapiteln aus `summary`, `cards` (`[Frage/Begriff, Antwort]`) und `quiz` (`[Frage, [Optionen], Index richtig, Erklärung]`). Unterstützt `**fett**`, `` `code` ``, Listen mit `- ` und Mathe in `$…$`.

Die Inhalte sind eigene Zusammenfassungen; die Original-Vorlesungsunterlagen sind nicht Teil des Repos.
