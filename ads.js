(window.MODULES ||= []).push({
  id: "ads", title: "Algorithmen & Datenstrukturen", short: "ADS", icon: "🌳",
  colors: ["#30d158", "#00c7be", "#0a84ff"],
  sub: "Prof. Heger · Komplexität, Sortieren, Listen, Bäume, Hashing, C++",
  sources: "Skript Barth/Bohli (WS 26/27), Vorlesungsfolien",
  chapters: [
  {
    id: "grundbegriffe", title: "Algorithmen, Datenstrukturen & ADT",
    summary: [
      "**Algorithmus**: endliche, eindeutige Handlungsvorschrift zur Lösung eines Problems in Einzelschritten.",
      "Eigenschaften: **Finitheit** (endliche Beschreibung), **Ausführbarkeit**, **Terminierung**, **Determiniertheit** (gleiche Eingabe → gleiches Ergebnis), **Determinismus** (eindeutiger nächster Schritt).",
      "**Datenstruktur**: Art, Daten im Speicher zu organisieren, zusammen mit den Operationen darauf.",
      "**Abstrakter Datentyp (ADT)**: beschreibt Werte und Operationen nur über ihr Verhalten (Schnittstelle), unabhängig von der Implementierung → Austauschbarkeit.",
      "Standarddatenstrukturen haben unterschiedliche Realisierungen (Liste als Feld oder verkettet, Menge/Abbildung als Baum oder Hashing) mit verschiedenen Laufzeiten.",
      "Die Abstraktionsebene nicht durchbrechen (z. B. nicht mit Bitshift multiplizieren), sonst ist die Implementierung nicht mehr austauschbar."
    ],
    cards: [
      ["Algorithmus", "Endliche, eindeutige Beschreibung einer Folge von ausführbaren Einzelschritten zur Lösung eines (Klassen von) Problemen."],
      ["Finitheit", "Der Algorithmus ist durch einen **endlichen** Text beschreibbar."],
      ["Terminierung", "Der Algorithmus kommt für jede zulässige Eingabe nach endlich vielen Schritten zum Ende."],
      ["Determiniertheit", "Gleiche Eingabe liefert immer das **gleiche Ergebnis**."],
      ["Determinismus", "Zu jedem Zeitpunkt ist der **nächste Schritt eindeutig** festgelegt."],
      ["Datenstruktur", "Organisationsform von Daten im Speicher plus die darauf definierten Operationen (z. B. Feld, verkettete Liste, Baum, Hashtabelle)."],
      ["Abstrakter Datentyp (ADT)", "Menge von Werten und Operationen, die nur über ihr **Verhalten/Schnittstelle** definiert sind – nicht über die Implementierung (z. B. Stack: push, pop, top, empty)."],
      ["Vorteil eines ADT", "Implementierung ist austauschbar (Feld vs. verkettet), Nutzer hängen nur von der Schnittstelle ab → Kapselung."],
      ["Spezifikation einer Suche (Beispiel lineare Suche)", "Eingabe: Feld a mit n Elementen, Suchwert s. Ausgabe: pos mit a[pos] == s, falls vorhanden, sonst n."]
    ],
    quiz: [
      ["Welche Eigenschaft bedeutet „gleiche Eingabe → gleiches Ergebnis“?", ["Determinismus", "Determiniertheit", "Finitheit", "Terminierung"], 1, "Determinismus meint dagegen den eindeutigen nächsten Schritt."],
      ["Was beschreibt ein ADT?", ["Die Speicherbelegung", "Werte und Operationen über ihr Verhalten", "Den Maschinencode", "Nur die Laufzeit"], 1, "Implementierungsunabhängig."],
      ["Was ist KEIN geeigneter Grund für einen ADT?", ["Austauschbarkeit", "Kapselung", "Direkter Zugriff auf interne Bits", "Wiederverwendbarkeit"], 2, "Das würde die Abstraktion durchbrechen."]
    ]
  },
  {
    id: "komplexitaet", title: "Laufzeit, Komplexität & Suche",
    summary: [
      "Statt Benchmarks (Hardware, Sprache, Compiler) **Einzelschritte zählen** → Laufzeitfunktion T(n) in Abhängigkeit der Eingabegröße n.",
      "Fälle: **bester**, **mittlerer** (Annahmen nötig, z. B. Gleichverteilung), **schlechtester** Fall.",
      "Lineare Suche: bester Fall konstant, schlechtester $3 + 4n$, mittlerer $\\approx 5 + 2n$ → $O(n)$.",
      "**Binäre Suche** auf sortiertem Feld: Suchbereich halbieren → $O(\\log n)$.",
      "**O-Notation**: obere Schranke bis auf Konstanten für große n; Ω untere, Θ scharfe Schranke.",
      "Wachstumsordnung: $1 < \\log n < n < n\\log n < n^2 < n^3 < 2^n < n!$.",
      "**Rekurrenzen** beschreiben rekursive Algorithmen, z. B. $T(n) = 2T(n/2) + n \\Rightarrow \\Theta(n \\log n)$; lösbar durch Einsetzen/Rekursionsbaum, Induktion, Mastertheorem.",
      "Beweise per **vollständiger Induktion** (Induktionsanfang, -voraussetzung, -schritt), z. B. kleiner Gauß $\\sum_{i=1}^n i = \\frac{n(n+1)}{2}$."
    ],
    cards: [
      ["Laufzeitfunktion T(n)", "Bildet die Eingabegröße n auf die Anzahl der Einzelschritte ab – unabhängig von Hardware, Sprache und Compiler."],
      ["Was zählt als Einzelschritt?", "Jeder arithmetische Ausdruck, Test, Feldzugriff, jede Zuweisung – Operationen mit (annähernd) konstanter Dauer (RAM-Modell)."],
      ["Lineare Suche: Laufzeiten", "Bester Fall: konstant (5 Schritte). Schlechtester Fall: $3 + 4n$. Mittlerer Fall (Gleichverteilung, Wächter-Trick): $5 + 2n$ → $O(n)$."],
      ["Wächter (Sentinel) bei der linearen Suche", "Suchwert hinter das letzte Element schreiben → Schleife muss nicht mehr auf das Feldende prüfen; nicht gefunden = Position n."],
      ["Binäre Suche", "Auf **sortiertem** Feld: mittleres Element vergleichen, in der passenden Hälfte weitersuchen → $O(\\log n)$."],
      ["Groß-O (obere Schranke)", "$f \\in O(g)$, wenn es $c > 0$ und $n_0$ gibt mit $f(n) \\le c \\cdot g(n)$ für alle $n \\ge n_0$."],
      ["Omega (untere Schranke)", "$f \\in \\Omega(g)$, wenn $f(n) \\ge c \\cdot g(n)$ für alle $n \\ge n_0$ (mit $c > 0$)."],
      ["Theta (scharfe Schranke)", "$f \\in \\Theta(g)$ ⇔ $f \\in O(g)$ und $f \\in \\Omega(g)$."],
      ["Rechenregeln O-Notation", "Konstanten und niedrigere Terme weglassen: $3n^2 + 5n + 7 \\in O(n^2)$; Summe → Maximum, Produkt → Produkt."],
      ["Wachstumsordnung (aufsteigend)", "$O(1) < O(\\log n) < O(n) < O(n\\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$"],
      ["Verdopplung von n bei $O(n^2)$", "Laufzeit vervierfacht sich ungefähr."],
      ["Kleiner Gauß", "$\\sum_{i=1}^{n} i = \\dfrac{n(n+1)}{2}$ – z. B. 1 + … + 100 = 5050."],
      ["Vollständige Induktion – Aufbau", "1. Induktionsanfang $P(1)$ 2. Induktionsvoraussetzung: $P(n)$ gelte 3. Induktionsschritt $P(n) \\Rightarrow P(n+1)$."],
      ["Rekurrenz", "Gleichung, die T(n) über T kleinerer Eingaben ausdrückt, z. B. $T(n) = 2T(n/2) + cn$."],
      ["$T(n) = 2T(n/2) + n$", "$\\Theta(n \\log n)$ (z. B. MergeSort)"],
      ["$T(n) = T(n/2) + 1$", "$\\Theta(\\log n)$ (binäre Suche)"],
      ["$T(n) = T(n-1) + n$", "$\\Theta(n^2)$ (z. B. QuickSort im schlechtesten Fall)"],
      ["$T(n) = 2T(n-1) + 1$", "$\\Theta(2^n)$ (Türme von Hanoi)"],
      ["Mastertheorem (vereinfachte Form)", "$T(n) = aT(n/b) + \\Theta(n^d)$: $d > \\log_b a$ → $\\Theta(n^d)$; $d = \\log_b a$ → $\\Theta(n^d \\log n)$; $d < \\log_b a$ → $\\Theta(n^{\\log_b a})$."]
    ],
    quiz: [
      ["Laufzeit der binären Suche?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 1, "Halbierung des Suchbereichs."],
      ["$4n^3 + 100n^2 \\in$ ?", ["O(n²)", "O(n³)", "O(n⁴) nur", "O(2ⁿ)"], 1, "Höchster Term zählt, Konstanten fallen weg (O(n⁴) wäre auch korrekt, aber nicht scharf)."],
      ["Lösung von $T(n) = 2T(n/2) + n$?", ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"], 1, "Mastertheorem: d = 1 = log₂2."],
      ["Was braucht die binäre Suche?", ["Verkettete Liste", "Sortiertes Feld mit Direktzugriff", "Hashfunktion", "Baum"], 1, "Ohne Sortierung keine Halbierung möglich."],
      ["Lineare Suche, mittlerer Fall ≈ ?", ["n", "n/2 Durchläufe", "log n", "1"], 1, "Im Mittel wird die Hälfte durchlaufen."],
      ["Was wächst schneller: $n\\log n$ oder $n^{1{,}5}$?", ["n log n", "n^1,5", "gleich", "hängt von c ab"], 1, "Jede Potenz n^ε schlägt log n."],
      ["$\\sum_{i=1}^{50} i$ = ?", ["1250", "1275", "2500", "1225"], 1, "50 · 51 / 2."]
    ]
  },
  {
    id: "sortieren1", title: "Einfache Sortierverfahren",
    summary: [
      "**SelectionSort**: Minimum des unsortierten Rests suchen und nach vorne tauschen. Immer $\\Theta(n^2)$ Vergleiche, nur $O(n)$ Vertauschungen; nicht stabil.",
      "**InsertionSort**: nächstes Element in den sortierten Anfangsteil einfügen (verschieben). Bester Fall (vorsortiert) $O(n)$, sonst $O(n^2)$; stabil, gut für kleine/fast sortierte Felder.",
      "**BubbleSort**: benachbarte Fehlstände tauschen, große Elemente „blubbern“ nach hinten; $O(n^2)$, stabil.",
      "Alle arbeiten **in-place** (konstanter Zusatzspeicher).",
      "**Stabilität**: relative Reihenfolge gleicher Schlüssel bleibt erhalten (wichtig bei Datensätzen, z. B. erst nach MatNr, dann nach Note sortieren)."
    ],
    cards: [
      ["SelectionSort – Idee", "Für jede Position i: das **kleinste** Element im unsortierten Rest suchen und mit a[i] tauschen."],
      ["SelectionSort – Komplexität", "Immer $\\Theta(n^2)$ Vergleiche (auch im besten Fall), aber nur $n-1$ Vertauschungen. Nicht stabil."],
      ["InsertionSort – Idee", "Wie Spielkarten aufnehmen: das nächste Element so lange nach links verschieben, bis es an der richtigen Stelle im sortierten Teil steht."],
      ["InsertionSort – Komplexität", "Bester Fall (bereits sortiert): $O(n)$. Mittlerer/schlechtester Fall: $O(n^2)$. Stabil, in-place, adaptiv."],
      ["BubbleSort – Idee", "Wiederholt durch das Feld laufen und benachbarte Elemente in falscher Reihenfolge tauschen; nach Durchlauf i steht das i-größte Element hinten."],
      ["BubbleSort – Komplexität", "$O(n^2)$; mit Abbruch, wenn kein Tausch mehr nötig war, bester Fall $O(n)$. Stabil."],
      ["Stabilität (Sortieren)", "Elemente mit gleichem Schlüssel behalten ihre ursprüngliche relative Reihenfolge."],
      ["Beispiel für Bedeutung der Stabilität", "Studis erst nach MatNr sortiert, dann stabil nach Note → innerhalb gleicher Note bleiben die MatNr aufsteigend."],
      ["In-place", "Sortieren mit nur konstantem zusätzlichem Speicher (Elemente werden innerhalb des Feldes umgeordnet)."],
      ["Welches einfache Verfahren für fast sortierte Daten?", "**InsertionSort** – nahezu linear, da kaum verschoben werden muss."]
    ],
    quiz: [
      ["Welches Verfahren ist im besten Fall linear?", ["SelectionSort", "InsertionSort", "Beide", "Keins"], 1, "Bei sortierter Eingabe nur ein Vergleich je Element."],
      ["Welches einfache Verfahren macht die wenigsten Vertauschungen?", ["BubbleSort", "InsertionSort", "SelectionSort", "Alle gleich"], 2, "Genau ein Tausch pro Position."],
      ["Ist SelectionSort stabil?", ["Ja", "Nein", "Nur bei n gerade", "Nur in-place"], 1, "Der weite Tausch kann gleiche Elemente überspringen."],
      ["[5, 2, 4, 1] nach dem 1. SelectionSort-Schritt?", ["[2, 5, 4, 1]", "[1, 2, 4, 5]", "[1, 5, 4, 2]", "[2, 4, 5, 1]"], 1, "Minimum 1 wird mit 5 getauscht: [1, 2, 4, 5] – hier zufällig schon sortiert."]
    ]
  },
  {
    id: "sortieren2", title: "Effiziente Sortierverfahren",
    summary: [
      "**MergeSort** (Teile und Herrsche): halbieren, rekursiv sortieren, **mischen**. Immer $\\Theta(n\\log n)$, stabil, braucht $O(n)$ Zusatzspeicher, gut parallelisierbar – guter Allrounder.",
      "**QuickSort**: Pivot wählen, **partitionieren** (kleiner links, größer rechts), rekursiv. Mittel $O(n\\log n)$, schlechtester Fall $O(n^2)$ (ungünstiges Pivot, z. B. sortierte Eingabe), in-place, nicht stabil, in der Praxis meist am schnellsten.",
      "Pivot-Strategien: zufällig oder Median aus drei gegen den schlechtesten Fall.",
      "**HeapSort**: Max-Heap aufbauen ($O(n)$), wiederholt Maximum ans Ende tauschen und versickern → immer $O(n\\log n)$, in-place, nicht stabil.",
      "Untere Schranke für **vergleichsbasiertes** Sortieren: $\\Omega(n \\log n)$."
    ],
    cards: [
      ["MergeSort – Ablauf", "1. Feld halbieren 2. beide Hälften rekursiv sortieren 3. die sortierten Hälften **mischen** (merge) – jeweils das kleinere vordere Element übernehmen."],
      ["MergeSort – Eigenschaften", "Immer $\\Theta(n\\log n)$ (bester = mittlerer = schlechtester Fall), stabil (bei `<=` im Merge), $O(n)$ Zusatzspeicher, gut parallelisierbar."],
      ["Wie wird MergeSort stabil?", "Beim Mischen bei Gleichheit das Element aus der **linken** Hälfte zuerst übernehmen (`a[li] <= a[re]`)."],
      ["QuickSort – Ablauf", "Pivot wählen, Feld so partitionieren, dass links alle ≤ Pivot und rechts alle ≥ Pivot stehen, dann beide Teile rekursiv sortieren."],
      ["QuickSort – Komplexität", "Bester/mittlerer Fall $O(n\\log n)$, schlechtester Fall $O(n^2)$ (Pivot immer Minimum/Maximum, z. B. bei sortierter Eingabe und Pivot = Rand). In-place, nicht stabil."],
      ["Warum ist QuickSort in der Praxis oft schneller als MergeSort?", "Kein Zusatzspeicher und kein Rückkopieren, gute Cache-Nutzung – solange die Pivotwahl gut ist."],
      ["Pivot-Strategien", "Zufälliges Element oder **Median aus drei** (erstes, mittleres, letztes) – macht den schlechtesten Fall unwahrscheinlich."],
      ["Heap (Max-Heap)", "Vollständiger Binärbaum (als Feld gespeichert), bei dem jeder Knoten ≥ seinen Kindern ist; Wurzel = Maximum. Kinder von i: $2i+1$, $2i+2$."],
      ["HeapSort – Ablauf", "1. Max-Heap aufbauen 2. Wurzel (Maximum) mit letztem Element tauschen, Heap verkleinern 3. neue Wurzel **versickern** lassen, wiederholen."],
      ["HeapSort – Komplexität", "Immer $O(n\\log n)$, in-place, nicht stabil."],
      ["Untere Schranke vergleichsbasierten Sortierens", "$\\Omega(n\\log n)$ – Entscheidungsbaum mit $n!$ Blättern hat Höhe $\\log_2(n!) \\in \\Theta(n\\log n)$."],
      ["Teile und Herrsche beim Sortieren", "MergeSort: einfaches Teilen, Arbeit beim **Zusammenführen**. QuickSort: Arbeit beim **Teilen** (Partitionieren), Zusammenführen trivial."],
      ["Vergleichstabelle Sortierverfahren", "Selection $n^2$ / nein stabil · Insertion $n^2$ (best $n$) / stabil · Merge $n\\log n$ / stabil, $O(n)$ Speicher · Quick $n\\log n$ (worst $n^2$) / nicht stabil · Heap $n\\log n$ / nicht stabil"]
    ],
    quiz: [
      ["Welches Verfahren ist stabil und garantiert O(n log n)?", ["QuickSort", "HeapSort", "MergeSort", "SelectionSort"], 2, "HeapSort garantiert n log n, ist aber nicht stabil."],
      ["Wann tritt der schlechteste Fall von QuickSort auf?", ["Zufällige Daten", "Pivot ist immer Min/Max", "Viele Duplikate nie", "Bei n gerade"], 1, "Dann entstehen Teilprobleme der Größe n − 1."],
      ["Welches Verfahren braucht O(n) Zusatzspeicher?", ["QuickSort", "HeapSort", "MergeSort", "InsertionSort"], 2, "Für das Mischen."],
      ["Untere Schranke für vergleichsbasiertes Sortieren?", ["Ω(n)", "Ω(n log n)", "Ω(n²)", "Ω(log n)"], 1, "Folgt aus dem Entscheidungsbaum."],
      ["Wo steht im Max-Heap das größte Element?", ["Im letzten Blatt", "In der Wurzel", "In der Mitte", "Zufällig"], 1, "Heap-Eigenschaft."],
      ["Wo passiert bei MergeSort die Hauptarbeit?", ["Beim Teilen", "Beim Mischen", "Beim Pivot-Wählen", "Gar nicht"], 1, "Teilen ist trivial (halbieren)."]
    ]
  },
  {
    id: "muster", title: "Algorithmenmuster",
    summary: [
      "**Rekursion**: Funktion ruft sich selbst auf; braucht **Abbruchbedingung** (Basisfall) und Verkleinerung des Problems. Kosten: Aufrufstapel.",
      "**Teile und Herrsche**: Problem in Teilprobleme zerlegen, rekursiv lösen, Teillösungen kombinieren (MergeSort, QuickSort, binäre Suche).",
      "**Gierige (Greedy) Verfahren**: in jedem Schritt die lokal beste Wahl – oft effizient, liefert aber nicht immer das globale Optimum (lokales Optimum).",
      "**Backtracking**: Zustandsraum systematisch durchsuchen, Teillösung schrittweise erweitern, bei Sackgasse zurücknehmen → findet globales Optimum, aber meist **exponentielle** Laufzeit.",
      "Beispiele: Türme von Hanoi (Rekursion, $2^n - 1$ Züge), Rucksackproblem (Greedy vs. Backtracking), N-Damen-Problem (Backtracking)."
    ],
    cards: [
      ["Rekursion", "Eine Funktion ruft sich selbst mit einem kleineren Teilproblem auf, bis ein **Basisfall** direkt gelöst wird."],
      ["Bestandteile einer korrekten Rekursion", "1. Basisfall (Abbruch) 2. Rekursiver Aufruf mit **kleinerem** Problem 3. Kombination der Ergebnisse."],
      ["Kosten der Rekursion", "Jeder Aufruf belegt einen Rahmen auf dem **Aufrufstapel** (Speicher, Overhead); zu tiefe Rekursion → Stack Overflow."],
      ["Türme von Hanoi – Anzahl Züge", "$2^n - 1$ (Rekurrenz $T(n) = 2T(n-1) + 1$)."],
      ["Türme von Hanoi – rekursive Lösung", "n − 1 Scheiben auf Hilfsstab, größte Scheibe auf Ziel, n − 1 Scheiben vom Hilfsstab aufs Ziel."],
      ["Naive rekursive Fibonacci", "$fib(n) = fib(n-1) + fib(n-2)$ berechnet Teilprobleme mehrfach → exponentielle Laufzeit; iterativ/mit Memoisierung linear."],
      ["Teile und Herrsche", "Teilen in kleinere Teilprobleme → rekursiv lösen (herrschen) → Teillösungen kombinieren."],
      ["Greedy-Verfahren", "Trifft in jedem Schritt die **lokal beste** Entscheidung, ohne sie zu revidieren. Schnell, aber im Allgemeinen nicht optimal."],
      ["Greedy beim Rucksackproblem", "Gegenstände nach Wert/Gewicht-Verhältnis einpacken – optimal für den **teilbaren** Rucksack, beim 0/1-Rucksack nicht garantiert optimal."],
      ["Backtracking", "Systematisches Durchsuchen des Zustandsraums: Teillösung erweitern, bei Verletzung einer Bedingung zurückgehen und Alternative probieren → findet globales Optimum, Laufzeit meist exponentiell."],
      ["N-Damen-Problem", "N Damen so auf einem N×N-Brett platzieren, dass sich keine bedrohen (Zeile, Spalte, Diagonale) – klassisches Backtracking-Beispiel: spaltenweise setzen, bei Konflikt zurück."],
      ["Lokales vs. globales Optimum", "Lokal: besser als alle Nachbarlösungen. Global: beste aller Lösungen. Greedy kann im lokalen Optimum stecken bleiben."]
    ],
    quiz: [
      ["Wie viele Züge braucht Hanoi mit 4 Scheiben?", ["8", "15", "16", "31"], 1, "2⁴ − 1."],
      ["Welches Muster garantiert das globale Optimum, ist aber oft exponentiell?", ["Greedy", "Backtracking", "Teile und Herrsche", "Binäre Suche"], 1, "Vollständige Suche mit Zurücknehmen."],
      ["Was fehlt, wenn eine Rekursion nie endet?", ["Der rekursive Aufruf", "Ein Basisfall bzw. Verkleinerung", "Ein Rückgabewert", "Eine Schleife"], 1, "Abbruchbedingung."],
      ["Greedy ist optimal für …", ["0/1-Rucksack", "teilbaren Rucksack", "N-Damen", "Hanoi"], 1, "Nach Wert/Gewicht sortiert."],
      ["Warum ist naive Fibonacci langsam?", ["Zu wenig Speicher", "Teilprobleme werden mehrfach berechnet", "Keine Abbruchbedingung", "Ganzzahlüberlauf"], 1, "Exponentiell viele Aufrufe."]
    ]
  },
  {
    id: "listen", title: "Listen, Keller & Schlangen",
    summary: [
      "**ADT Liste**: geordnete Folge mit Einfügen, Löschen, Zugriff über Position.",
      "**Sequenziell (Feld)**: Zugriff $O(1)$; Einfügen/Löschen in der Mitte $O(n)$ (verschieben); Anhängen amortisiert $O(1)$ bei Verdopplung der Kapazität.",
      "**Keller (Stack)**: LIFO – `push`, `pop`, `top`, `empty`, alles $O(1)$. Anwendungen: Funktionsaufrufe, Klammerprüfung, Undo, Auswertung von Ausdrücken.",
      "**Schlange (Queue)**: FIFO – `enqueue`, `dequeue`, `front`. Effizient im Feld als **Ringpuffer** (Indizes modulo Kapazität).",
      "Zeiger auf das oberste Element vs. nächste freie Stelle beeinflusst Präfix/Postfix von ++/−−."
    ],
    cards: [
      ["ADT Liste", "Geordnete Folge von Elementen mit Operationen wie Einfügen/Löschen an Position, Zugriff, Länge."],
      ["Sequenziell gespeicherte Liste – Zugriff", "Direktzugriff über Index in $O(1)$."],
      ["Sequenziell gespeicherte Liste – Einfügen in der Mitte", "$O(n)$, da nachfolgende Elemente verschoben werden müssen."],
      ["Amortisiert O(1) beim Anhängen", "Ist das Feld voll, wird die Kapazität **verdoppelt** und umkopiert; über viele Operationen gemittelt kostet ein Anhängen konstant."],
      ["Keller / Stack", "LIFO (Last In, First Out): das zuletzt eingefügte Element wird zuerst entnommen."],
      ["Stack-Operationen", "`push(x)` oben ablegen, `pop()` oberstes entfernen, `top()` oberstes lesen, `empty()` – alle $O(1)$."],
      ["Anwendungen eines Stacks", "Aufrufstapel bei Funktionsaufrufen/Rekursion, Klammerprüfung, Undo, Auswertung von Postfix-Ausdrücken, Tiefensuche."],
      ["Schlange / Queue", "FIFO (First In, First Out): das zuerst eingefügte Element wird zuerst entnommen."],
      ["Queue-Operationen", "`enqueue(x)`/`push` hinten anfügen, `dequeue()`/`pop` vorne entnehmen, `front()` – $O(1)$."],
      ["Ringpuffer", "Queue im Feld fester Größe: Kopf- und Endindex laufen im Kreis (`(i + 1) % kapazität`) → keine Verschiebungen, $O(1)$."],
      ["Ringpuffer: voll oder leer?", "Kopf == Ende ist mehrdeutig → Zähler mitführen oder einen Platz frei lassen."],
      ["Klammerprüfung mit Stack", "Öffnende Klammer pushen; bei schließender: Stack nicht leer und Top passt → pop, sonst Fehler; am Ende muss der Stack leer sein."],
      ["Stack in C++-STL / Queue in C++-STL", "`std::stack` (push, pop, top), `std::queue` (push, pop, front) – Adapter über `std::deque`."]
    ],
    quiz: [
      ["Welches Prinzip hat ein Stack?", ["FIFO", "LIFO", "Priorität", "Zufall"], 1, "Last In, First Out."],
      ["push(1), push(2), pop(), push(3), pop() – was liegt oben?", ["1", "2", "3", "leer"], 0, "Nach den Operationen bleibt nur 1."],
      ["enqueue(1), enqueue(2), dequeue() liefert?", ["1", "2", "nichts", "Fehler"], 0, "FIFO."],
      ["Warum Ringpuffer für Queues im Feld?", ["Weniger Speicher", "Kein Verschieben beim Entnehmen", "Sortierung", "Thread-Sicherheit"], 1, "Indizes laufen modulo um."],
      ["Einfügen in der Mitte eines Feldes kostet …", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "Nachfolger verschieben."]
    ]
  },
  {
    id: "verkettet", title: "Verkettete Listen & Iteratoren",
    summary: [
      "**Einfach verkettet**: Knoten mit Wert und `next`-Zeiger; Kopfzeiger `head`. Einfügen/Löschen am Kopf $O(1)$, Zugriff auf Position $O(n)$.",
      "**Doppelt verkettet**: zusätzlich `prev` → Löschen eines bekannten Knotens $O(1)$, Durchlauf in beide Richtungen.",
      "Implementierungsoptionen: Dummy-/Sentinel-Knoten, Tail-Zeiger, Ringliste – vermeiden Sonderfälle.",
      "Speicher: Knoten mit `new` anlegen, mit `delete` freigeben (keine Speicherlecks!).",
      "**Iteratoren** abstrahieren das Durchlaufen (`begin()`, `end()`, `++`, `*`) – gleiche Schnittstelle für Feld und Liste."
    ],
    cards: [
      ["Knoten einer einfach verketteten Liste", "```cpp\nstruct Node {\n  char value;\n  Node* next;\n};\n```"],
      ["Einfügen am Kopf (einfach verkettet)", "Neuen Knoten anlegen, `n->next = head; head = n;` → $O(1)$."],
      ["Zugriff auf Position pos (verkettet)", "Von `head` aus pos-mal `next` folgen → $O(n)$ (im Gegensatz zu $O(1)$ beim Feld)."],
      ["Doppelt verkettete Liste", "Jeder Knoten kennt Vorgänger (`prev`) und Nachfolger (`next`) → Löschen eines gegebenen Knotens in $O(1)$, Rückwärtsdurchlauf möglich; mehr Speicher pro Knoten."],
      ["Sentinel-/Dummy-Knoten", "Leerer Kopfknoten (bei Ringlisten auch Ende), damit Einfügen/Löschen keine Sonderfälle für leere Liste oder Rand braucht."],
      ["Feld vs. verkettete Liste", "Feld: Direktzugriff $O(1)$, Einfügen Mitte $O(n)$, kompakt/cachefreundlich. Liste: Zugriff $O(n)$, Einfügen/Löschen an bekannter Stelle $O(1)$, Zeiger-Overhead."],
      ["Speicherleck", "Mit `new` angelegter Speicher wird nie mit `delete` freigegeben – z. B. beim Löschen eines Knotens vergessen."],
      ["Iterator", "Objekt, das auf ein Element einer Sammlung zeigt und mit `++` weiterläuft, mit `*` dereferenziert wird; `end()` zeigt **hinter** das letzte Element."],
      ["Range-based for in C++", "`for (auto& x : liste) {…}` nutzt intern `begin()`/`end()` und Iteratoren."]
    ],
    quiz: [
      ["Laufzeit für Zugriff auf das k-te Element einer verketteten Liste?", ["O(1)", "O(log n)", "O(k) bzw. O(n)", "O(n²)"], 2, "Man muss den Zeigern folgen."],
      ["Vorteil der doppelt verketteten Liste?", ["Weniger Speicher", "Löschen eines bekannten Knotens in O(1)", "Direktzugriff", "Automatisch sortiert"], 1, "Vorgänger ist bekannt."],
      ["Wohin zeigt `end()`?", ["Auf das letzte Element", "Hinter das letzte Element", "Auf den Anfang", "Auf nullptr immer"], 1, "Halboffenes Intervall [begin, end)."],
      ["Was passiert, wenn man beim Löschen `delete` vergisst?", ["Absturz", "Speicherleck", "Doppeltes Löschen", "Nichts"], 1, "Speicher bleibt belegt."]
    ]
  },
  {
    id: "baeume", title: "Bäume & Suchbäume",
    summary: [
      "**Baum**: Knoten + Kanten, eine **Wurzel**, jeder andere Knoten genau einen Vorgänger; Blätter ohne Nachfolger.",
      "Begriffe: Grad, Tiefe/Ebene, **Höhe**, innerer Knoten, Teilbaum. **Binärbaum**: max. 2 Kinder.",
      "Vollständiger Binärbaum der Höhe h hat bis zu $2^{h+1} - 1$ Knoten → Höhe ≥ $\\lfloor\\log_2 n\\rfloor$.",
      "Traversierungen: **PreOrder** (W-L-R), **InOrder** (L-W-R), **PostOrder** (L-R-W), **LevelOrder** (ebenenweise mit Queue).",
      "**Binärer Suchbaum**: links < Knoten < rechts → InOrder liefert sortierte Folge.",
      "Suchen/Einfügen/Löschen $O(h)$: im Mittel $O(\\log n)$, **entartet** bei sortierter Einfügereihenfolge zur Liste → $O(n)$.",
      "Löschen: Blatt entfernen; ein Kind → umhängen; zwei Kinder → durch **InOrder-Nachfolger** (kleinstes im rechten Teilbaum) ersetzen."
    ],
    cards: [
      ["Baum (Definition)", "Zusammenhängende, kreisfreie Struktur aus Knoten und Kanten mit einer Wurzel; jeder Knoten außer der Wurzel hat genau einen Vorgänger (Elternknoten)."],
      ["Wurzel / Blatt / innerer Knoten", "Wurzel: Knoten ohne Vorgänger. Blatt: Knoten ohne Nachfolger. Innerer Knoten: Knoten mit mindestens einem Nachfolger."],
      ["Höhe eines Baums", "Länge des längsten Pfades von der Wurzel zu einem Blatt (Anzahl Kanten)."],
      ["Binärbaum", "Baum, in dem jeder Knoten höchstens zwei Kinder (links, rechts) hat."],
      ["Max. Knotenzahl eines Binärbaums der Höhe h", "$2^{h+1} - 1$"],
      ["PreOrder", "Wurzel – links – rechts (z. B. zum Kopieren eines Baums)."],
      ["InOrder", "Links – Wurzel – rechts; beim Suchbaum **sortierte** Ausgabe."],
      ["PostOrder", "Links – rechts – Wurzel (z. B. zum Löschen/Freigeben eines Baums, Auswertung von Ausdrucksbäumen)."],
      ["LevelOrder", "Ebene für Ebene von links nach rechts – mit einer **Queue** implementiert."],
      ["Binärer Suchbaum (Suchbaumeigenschaft)", "Für jeden Knoten: alle Schlüssel im linken Teilbaum sind kleiner, alle im rechten größer."],
      ["Suchen im Suchbaum", "Bei der Wurzel beginnen; kleiner → links, größer → rechts, gleich → gefunden, nullptr → nicht vorhanden. Aufwand $O(h)$."],
      ["Entartung eines Suchbaums", "Sortierte Einfügereihenfolge (1, 2, 3, …) erzeugt eine lineare Kette → Höhe n, Operationen $O(n)$."],
      ["Löschen eines Knotens mit zwei Kindern", "Durch den **InOrder-Nachfolger** (Minimum im rechten Teilbaum) oder -Vorgänger ersetzen, diesen dann an alter Stelle löschen."],
      ["Implementierung eines Binärbaumknotens", "```cpp\nstruct Node {\n  int key;\n  Node* left;\n  Node* right;\n};\n```"],
      ["Rekursive Höhe", "`h(nullptr) = -1`, `h(n) = 1 + max(h(n->left), h(n->right))`"]
    ],
    quiz: [
      ["Welche Traversierung liefert bei Suchbäumen sortierte Werte?", ["PreOrder", "InOrder", "PostOrder", "LevelOrder"], 1, "Links – Wurzel – rechts."],
      ["Einfügen von 1, 2, 3, 4, 5 in einen leeren Suchbaum ergibt …", ["Balancierten Baum", "Entarteten Baum (Liste)", "Heap", "Fehler"], 1, "Jeder Wert geht nach rechts."],
      ["Welche Datenstruktur braucht LevelOrder?", ["Stack", "Queue", "Hashtabelle", "Heap"], 1, "FIFO pro Ebene."],
      ["PreOrder von Baum Wurzel 2, links 1, rechts 3?", ["1 2 3", "2 1 3", "1 3 2", "3 2 1"], 1, "Wurzel zuerst."],
      ["Womit ersetzt man beim Löschen einen Knoten mit zwei Kindern?", ["Mit dem linken Kind", "Mit dem InOrder-Nachfolger", "Mit der Wurzel", "Mit nullptr"], 1, "Kleinstes Element im rechten Teilbaum."],
      ["Max. Knoten eines Binärbaums der Höhe 3?", ["7", "8", "15", "16"], 2, "2⁴ − 1."]
    ]
  },
  {
    id: "rotschwarz", title: "2-3-4- und Rot-Schwarz-Bäume",
    summary: [
      "Ziel: **garantiert logarithmische Höhe** (kein Entarten) – Ansätze: AVL-Baum, Rot-Schwarz-Baum.",
      "**2-3-4-Baum**: Knoten mit 1, 2 oder 3 Werten (2, 3 oder 4 Kindern); alle Blätter auf derselben Ebene → perfekt balanciert.",
      "**Top-Down-Einfügen**: beim Absteigen jeden **4er-Knoten aufteilen** (mittleres Element nach oben) → im Blatt ist immer Platz.",
      "**Rot-Schwarz-Baum** = Binärbaum-Darstellung eines 2-3-4-Baums: rote Kanten/Knoten verbinden Werte desselben 2-3-4-Knotens.",
      "Regeln: Wurzel schwarz; kein roter Knoten hat ein rotes Kind; jeder Pfad Wurzel → Blatt hat gleich viele schwarze Knoten.",
      "Folge: Höhe $\\le 2\\log_2(n+1)$ → Suchen, Einfügen, Löschen in $O(\\log n)$. Reparatur durch **Umfärben** und **Rotationen**."
    ],
    cards: [
      ["Warum balancierte Suchbäume?", "Normale Suchbäume entarten bei sortierter Eingabe zu $O(n)$; balancierte garantieren $O(\\log n)$ pro Operation."],
      ["2-3-4-Baum", "Suchbaum, dessen Knoten 1, 2 oder 3 Schlüssel und entsprechend 2, 3 oder 4 Kinder haben; alle Blätter liegen auf derselben Tiefe."],
      ["Aufteilen eines 4er-Knotens", "Mittleren Schlüssel in den Elternknoten hochziehen, die beiden äußeren werden je ein 2er-Knoten."],
      ["Top-Down-Einfügen (2-3-4)", "Beim Absteigen jeden 4er-Knoten vorsorglich aufteilen → das Blatt hat garantiert Platz, kein Hochpropagieren nötig."],
      ["Wann wächst ein 2-3-4-Baum in der Höhe?", "Nur wenn die **Wurzel** (4er-Knoten) aufgeteilt wird – der Baum wächst nach oben, daher bleibt er perfekt balanciert."],
      ["Rot-Schwarz-Baum", "Binärer Suchbaum mit Farbe pro Knoten, der einen 2-3-4-Baum repräsentiert; rote Verbindungen = innerhalb eines 2-3-4-Knotens."],
      ["Rot-Schwarz-Eigenschaften", "1. Jeder Knoten rot oder schwarz 2. Wurzel schwarz 3. Kein roter Knoten hat ein rotes Kind 4. Alle Pfade von einem Knoten zu den Blättern enthalten gleich viele schwarze Knoten."],
      ["Höhe eines Rot-Schwarz-Baums", "$h \\le 2\\log_2(n+1)$ → alle Operationen $O(\\log n)$."],
      ["Rotation", "Lokale Umstrukturierung (links/rechts), die die Suchbaumeigenschaft erhält und die Höhenverhältnisse ändert – zum Rebalancieren."],
      ["4er-Knoten im Rot-Schwarz-Baum", "Schwarzer Knoten mit zwei roten Kindern; Aufteilen = **Umfärben** (Kinder schwarz, Knoten rot), ggf. Rotation bei zwei roten in Folge."],
      ["AVL-Baum", "Balancierter Suchbaum, bei dem sich die Höhen der Teilbäume jedes Knotens um höchstens 1 unterscheiden (Balance durch Rotationen)."],
      ["Rot-Schwarz-Baum in der C++-STL", "`std::map` und `std::set` sind typischerweise als Rot-Schwarz-Bäume implementiert (sortiert, $O(\\log n)$)."]
    ],
    quiz: [
      ["Wie viele Kinder kann ein Knoten im 2-3-4-Baum haben?", ["1–2", "2, 3 oder 4", "genau 4", "beliebig"], 1, "Mit 1, 2 oder 3 Schlüsseln."],
      ["Was passiert beim Aufteilen eines 4er-Knotens?", ["Er wird gelöscht", "Der mittlere Schlüssel wandert nach oben", "Er wird ein Blatt", "Er wird rot"], 1, "Zwei 2er-Knoten bleiben übrig."],
      ["Welche Regel gilt im Rot-Schwarz-Baum?", ["Wurzel ist rot", "Rote Knoten haben keine roten Kinder", "Alle Blätter rot", "Höchstens ein schwarzer Knoten pro Pfad"], 1, "Keine zwei Roten hintereinander."],
      ["Höhe eines Rot-Schwarz-Baums mit n Knoten?", ["O(n)", "O(log n)", "O(√n)", "O(1)"], 1, "≤ 2 log₂(n + 1)."],
      ["Wie wächst ein 2-3-4-Baum in die Höhe?", ["An den Blättern", "An der Wurzel", "In der Mitte", "Gar nicht"], 1, "Deshalb sind alle Blätter immer auf gleicher Ebene."]
    ]
  },
  {
    id: "hashing", title: "Hashing",
    summary: [
      "Prinzip: **Hashfunktion** h(k) berechnet aus dem Schlüssel direkt die Position in einer Tabelle der Größe m → im Mittel $O(1)$.",
      "Gute Hashfunktion: schnell, **gleichverteilt**, deterministisch; z. B. Divisionsrest $h(k) = k \\bmod m$ mit **Primzahl** m; Strings über Polynom/Horner.",
      "**Kollision**: zwei Schlüssel, gleiche Position – unvermeidbar.",
      "**Verkettung der Überläufer**: jede Position hat eine Liste. **Offene Adressierung/Sondieren**: alternativen freien Platz suchen (linear, quadratisch, doppeltes Hashing).",
      "Lineares Sondieren → **Clusterbildung**; quadratisches Sondieren erreicht bei Primzahlen $m = 4i + 3$ alle Plätze.",
      "Löschen beim Sondieren nur durch **Markieren** als gelöscht (sonst bricht die Suchkette ab).",
      "Aufwand hängt vom **Belegungsfaktor** $\\alpha = n/m$ ab; bei zu hoher Belegung **vergrößern und neu einfügen** (Rehashing, dynamisches/erweiterbares Hashing).",
      "Hashing ist meist schneller als Rot-Schwarz-Bäume, liefert aber **keine Sortierung** (`unordered_map` vs. `map`)."
    ],
    cards: [
      ["Prinzip des Hashings", "Schlüssel k wird über eine Hashfunktion h(k) direkt auf einen Index der Tabelle abgebildet → Einfügen/Suchen/Löschen im Mittel $O(1)$."],
      ["Eigenschaften einer guten Hashfunktion", "Schnell berechenbar, deterministisch, verteilt Schlüssel möglichst **gleichmäßig** über alle Plätze (wenige Kollisionen)."],
      ["Divisionsrestverfahren", "$h(k) = k \\bmod m$; m am besten eine **Primzahl** (nicht nahe einer Zweierpotenz)."],
      ["Hashfunktion für Strings", "Zeichen als Polynom auswerten (Horner-Schema), z. B. $h = (h \\cdot 31 + c) \\bmod m$ für jedes Zeichen c."],
      ["Kollision", "Zwei verschiedene Schlüssel werden auf dieselbe Position abgebildet."],
      ["Verkettung der Überläufer", "Jeder Tabellenplatz verweist auf eine (verkettete) Liste aller Elemente mit diesem Hashwert; Belegungsfaktor kann > 1 sein."],
      ["Offene Adressierung / Sondieren", "Alle Elemente liegen in der Tabelle; bei Kollision wird nach einer festen **Sondierungsfolge** ein freier Platz gesucht."],
      ["Lineares Sondieren", "$h_i(k) = (h(k) + i) \\bmod m$ – einfach, aber **primäre Clusterbildung** (lange belegte Blöcke)."],
      ["Quadratisches Sondieren", "$h_i(k) = (h(k) \\pm i^2) \\bmod m$ – weniger Cluster. Mit Primzahl $m = 4i + 3$ (z. B. 11, nicht 17) werden alle Plätze erreicht."],
      ["Doppeltes Hashing", "$h_i(k) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$ – Schrittweite hängt vom Schlüssel ab, vermeidet Cluster."],
      ["Löschen bei offener Adressierung", "Eintrag nur als **gelöscht markieren** (Tombstone), sonst würde eine spätere Suche an der Lücke fälschlich abbrechen."],
      ["Suche bei offener Adressierung", "Sondierungsfolge durchlaufen, bis Schlüssel gefunden, ein **freier** Platz erreicht oder man wieder am Startplatz ist."],
      ["Belegungsfaktor α", "$\\alpha = n / m$ (Elemente / Plätze). Der Aufwand beim Sondieren hängt nur von α ab und wächst stark für α → 1."],
      ["Erwartete Sondierungen (erfolglos, ideal)", "Etwa $\\frac{1}{1-\\alpha}$ – bei α = 0,5 ca. 2, bei α = 0,9 ca. 10."],
      ["Dynamisches Hashing / Rehashing", "Bei zu hohem Belegungsfaktor Tabelle vergrößern (z. B. verdoppeln auf nächste Primzahl) und alle Elemente neu einfügen; erweiterbares Hashing teilt nur einzelne Buckets."],
      ["Hashing vs. Rot-Schwarz-Baum", "Hashing: im Mittel $O(1)$, ungeordnet (`std::unordered_map`). RS-Baum: garantiert $O(\\log n)$, sortiert, Bereichsanfragen (`std::map`)."]
    ],
    quiz: [
      ["m = 7, h(k) = k mod 7. Wohin kommt 23?", ["1", "2", "3", "6"], 1, "23 = 3 · 7 + 2."],
      ["Welche Kollisionsstrategie führt zu primärer Clusterbildung?", ["Verkettung", "Lineares Sondieren", "Doppeltes Hashing", "Quadratisches Sondieren"], 1, "Belegte Blöcke wachsen zusammen."],
      ["Warum markiert man gelöschte Einträge beim Sondieren?", ["Speicher sparen", "Damit die Suche nicht vorzeitig abbricht", "Für Sortierung", "Wegen Primzahlen"], 1, "Eine echte Lücke würde die Sondierungskette unterbrechen."],
      ["Welche Primzahl ist für quadratisches Sondieren gut?", ["13", "17", "11", "29"], 2, "11 = 4 · 2 + 3; 13, 17, 29 sind von der Form 4i + 1."],
      ["Belegungsfaktor bei 30 Elementen und 40 Plätzen?", ["0,25", "0,75", "1,33", "30"], 1, "α = n/m."],
      ["Welche Struktur liefert sortierte Iteration?", ["Hashtabelle", "Rot-Schwarz-Baum", "Beide", "Keine"], 1, "std::map ist sortiert, unordered_map nicht."],
      ["m = 7, lineares Sondieren, Einfügen 3, 10, 17. Wo landet 17?", ["3", "4", "5", "6"], 2, "Alle hashen auf 3; 10 → 4, 17 → 5."]
    ]
  },
  {
    id: "cpp", title: "C++-Grundlagen für ADS",
    summary: [
      "Zeiger `int* p` speichert eine Adresse; `*p` dereferenziert, `&a` liefert die Adresse. **Referenz** `int& r = a` ist ein Alias.",
      "`const`-Kombinationen: `const int* p` (Wert konstant), `int* const p` (Zeiger konstant), `const int* const p` (beides).",
      "Initialisierung mit geschweiften Klammern: `int x{42};`. **Funktionsüberladung**: gleicher Name, verschiedene Parametertypen.",
      "Freispeicher: `new`/`delete` bzw. `new[]`/`delete[]` (typisiert, im Gegensatz zu malloc/free); ungültiger Zeiger: `nullptr`.",
      "Standardbibliothek: `std::vector`, `std::string`, `std::stack`, `std::queue`, `std::map`, `std::unordered_map`; Ein-/Ausgabe mit `cin`/`cout`."
    ],
    cards: [
      ["Zeiger vs. Referenz", "Zeiger: speichert Adresse, kann umgesetzt werden und nullptr sein. Referenz: fester Alias auf ein Objekt, muss initialisiert werden, nicht umsetzbar."],
      ["`const int* p`", "Zeiger auf **konstanten Wert**: `*p = 1` verboten, `p = &b` erlaubt."],
      ["`int* const p`", "**Konstanter Zeiger**: `p = &b` verboten, `*p = 1` erlaubt."],
      ["`const int* const p`", "Weder Zeiger noch Wert dürfen geändert werden."],
      ["`new` vs. `malloc`", "`new` ist typisiert (liefert `int*` statt `void*`) und ruft Konstruktoren auf; Freigabe mit `delete` (bzw. `delete[]` für Felder)."],
      ["`nullptr`", "Einziger Wert des Typs `nullptr_t`; ungültiger Zeiger, in jeden Zeigertyp konvertierbar (ersetzt 0/NULL)."],
      ["Funktionsüberladung", "Mehrere Funktionen gleichen Namens mit unterschiedlichen Parametertypen, z. B. `long quadrat(long)` und `double quadrat(double)`."],
      ["Call by Value vs. Call by Reference", "By Value: Kopie, Änderungen wirken nicht nach außen. By Reference (`T&`): Original wird geändert, keine Kopie; `const T&` für große Objekte ohne Änderung."],
      ["`std::vector`", "Dynamisches Feld: Direktzugriff $O(1)$, `push_back` amortisiert $O(1)$, Einfügen in der Mitte $O(n)$."]
    ],
    quiz: [
      ["`const int* p = &a; p = &b;` ist …", ["Fehler", "erlaubt", "undefiniert", "nur in C"], 1, "Der Zeiger selbst ist nicht konstant."],
      ["`int* const p = &a; *p = 5;` ist …", ["erlaubt", "Fehler", "undefiniert", "Speicherleck"], 0, "Nur der Zeiger ist konstant, der Wert nicht."],
      ["Wie gibt man `new int[10]` frei?", ["delete p", "delete[] p", "free(p)", "gar nicht"], 1, "Felder mit delete[]."],
      ["Was liefert `&a`?", ["Wert von a", "Adresse von a", "Referenz auf Kopie", "nullptr"], 1, "Adressoperator."]
    ]
  }
  ]
});
