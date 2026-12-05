(window.MODULES ||= []).push({
  id: "nmk", title: "Numerische Methoden der KI", short: "NMK", icon: "🧮",
  colors: ["#ffd60a", "#ff9f0a", "#ff375f"],
  sub: "Prof. Krocker · Gleitkomma, Kondition, Nullstellen, LGS, Optimierung",
  sources: "Skript NMK, Vorlesungsfolien, Koch/Stämpfle Kap. 8 Differenzialrechnung",
  chapters: [
  {
    id: "gleitkomma", title: "Gleitkommazahlen & Maschinenpräzision",
    summary: [
      "Zahlen im Rechner folgen **IEEE 754**: Vorzeichen, Exponent (mit Bias), Mantisse (mit impliziter führender 1).",
      "Wert: $(-1)^{S} \\cdot 2^{E - \\text{Bias}} \\cdot (1,M)_2$.",
      "**Single (32 Bit)**: 1 + 8 (Bias 127) + 23 Bit. **Double (64 Bit)**: 1 + 11 (Bias 1023) + 52 Bit.",
      "Folgen endlicher Präzision: Rundungsfehler (summieren sich), Instabilität, **Subtraktionsfehler (Auslöschung)**, Konvergenz nur bis Maschinenpräzision prüfbar.",
      "Standard-Rundung: **Round to nearest, ties to even** – vermeidet systematische Verzerrung.",
      "Auslöschung vermeiden: Formel umstellen, höhere Genauigkeit, erst am Ende runden.",
      "Python: `float` ist 64 Bit; `0.1 + 0.1 + 0.1 != 0.3`, `round(2.5) == 2`."
    ],
    cards: [
      ["Bestandteile einer IEEE-754-Gleitkommazahl", "**Vorzeichenbit** (0 = +, 1 = −), **Exponent** (um wie viele Stellen wird das Komma verschoben), **Mantisse** (signifikante Stellen)."],
      ["Aufbau Single Precision (32 Bit)", "1 Bit Vorzeichen · 8 Bit Exponent (Bias **127**) · 23 Bit Mantisse"],
      ["Aufbau Double Precision (64 Bit)", "1 Bit Vorzeichen · 11 Bit Exponent (Bias **1023**) · 52 Bit Mantisse"],
      ["Allgemeine Formel IEEE 754", "$x = (-1)^{S} \\cdot 2^{E-\\text{Bias}} \\cdot (1,M)_2$"],
      ["Wozu dient der Bias im Exponenten?", "Damit auch **negative Exponenten** (Komma nach links) ohne eigenes Vorzeichenbit dargestellt werden können: gespeichert wird $E = e + \\text{Bias}$."],
      ["Wozu die implizite führende 1?", "Normalisierte Zahlen beginnen immer mit 1,… – die 1 muss nicht gespeichert werden → ein Bit mehr Genauigkeit (effizientere Darstellung)."],
      ["−3,75 als 32-Bit-Float", "$-3{,}75 = -11{,}11_2 = -1{,}111_2 \\cdot 2^1$\nS = 1, E = 1 + 127 = 128 = `10000000`, M = `1110…0`\n→ `1 10000000 11100000000000000000000`"],
      ["42 als 32-Bit-Float", "$42 = 101010_2 = 1{,}0101_2 \\cdot 2^5$ → E = 132 = `10000100`\n→ `0 10000100 01010000000000000000000`"],
      ["`0 01111111 000…0` (32 Bit) = ?", "E = 127 → $2^0$, Mantisse 1,0 → **1,0**"],
      ["`1 10000011 1001000…0` (32 Bit) = ?", "S = 1, E = 131 → $2^4$, $1{,}1001_2 = 1{,}5625$ → $-1{,}5625 \\cdot 16 = $ **−25**"],
      ["Maschinenpräzision (Maschinen-Epsilon)", "Kleinster relativer Abstand zweier darstellbarer Zahlen bei 1: float32 $2^{-23} \\approx 1{,}2 \\cdot 10^{-7}$, float64 $2^{-52} \\approx 2{,}2 \\cdot 10^{-16}$."],
      ["Round to nearest, ties to even", "Auf die nächstgelegene darstellbare Zahl runden; liegt die Zahl **genau in der Mitte**, wird die gewählt, deren letztes Bit 0 ist (die „gerade“). Standard in IEEE 754."],
      ["Warum „ties to even“?", "Immer aufrunden bei x,5 würde Rundungsfehler systematisch in eine Richtung verschieben. „Gerade“ liegt mal oben, mal unten → keine systematische Verzerrung."],
      ["Ties to even: 2,5 → ?  3,5 → ?", "2,5 → **2**, 3,5 → **4** (jeweils zur geraden Zahl). Python: `round(2.5) == 2`."],
      ["Subtraktionsfehler (katastrophale Auslöschung)", "Bei der Subtraktion zweier fast gleich großer Zahlen fallen die meisten signifikanten Stellen weg; kleine (Rundungs-)Abweichungen führen zu großem **relativem** Fehler."],
      ["Auslöschungs-Beispiel A = 12345,6789, B = 12345,6781", "Exakt: 0,0008. Auf 3 Nachkommastellen gerundet: 12345,679 − 12345,678 = 0,001 → relativer Fehler **25 %**."],
      ["Strategien gegen Subtraktionsfehler", "- Formel algebraisch umstellen\n- höhere Genauigkeit (mehr Bits)\n- Rundung ans Ende der Rechnung verlegen\n- ggf. Taylor-Entwicklung statt $f(x+h) - f(x)$"],
      ["Stabile Form von $\\sqrt{x^2+1} - x$ für große x", "$\\dfrac{1}{\\sqrt{x^2+1} + x}$ – keine Subtraktion fast gleicher Zahlen mehr."],
      ["Mitternachtsformel bei $x^2 - 10^8 x + 1 = 0$", "Die kleine Nullstelle leidet unter Auslöschung ($-b - \\sqrt{b^2-4ac}$ mit fast gleichen Beträgen). Stabil: $x_{1,2} = \\dfrac{2c}{-b \\mp \\sqrt{b^2-4ac}}$ bzw. Satz von Vieta."],
      ["Warum ist `0.1 + 0.1 + 0.1 != 0.3`?", "0,1 ist im Binärsystem ein **unendlicher periodischer Bruch** und wird gerundet gespeichert; die Rundungsfehler addieren sich. Dezimal-Analogon: 1/3 + 1/3 + 1/3 mit 0,333."],
      ["Probleme durch endliche Maschinenpräzision", "1. Rundungsfehler (summieren sich in Iterationen) 2. sensible Algorithmen weichen ab 3. Subtraktionsfehler 4. Konvergenz nur bis Maschinenpräzision prüfbar (flache Minima/Nullstellen)."]
    ],
    quiz: [
      ["Wie viele Bits hat die Mantisse bei double precision?", ["23", "32", "52", "64"], 2, "Double: 1 + 11 + 52 Bit."],
      ["Welchen Bias hat der Exponent bei 32-Bit-Floats?", ["63", "127", "128", "1023"], 1, "Single: Bias 127; Double: Bias 1023."],
      ["Worauf rundet „round to nearest, ties to even“ die Zahl 4,5 (ganzzahlig)?", ["4", "5", "4,5", "abhängig vom Vorzeichen"], 0, "Genau in der Mitte → zur geraden Zahl 4."],
      ["Wann entsteht ein Subtraktionsfehler?", ["Bei Division durch kleine Zahlen", "Bei Subtraktion fast gleich großer Zahlen", "Bei Multiplikation großer Zahlen", "Bei Overflow"], 1, "Signifikante Stellen löschen sich aus, der relative Fehler wächst stark."],
      ["Was ist $2^{-52}$?", ["Kleinste darstellbare Zahl", "Maschinen-Epsilon für float64", "Bias von double", "Größter Exponent"], 1, "Relativer Abstand zur nächsten darstellbaren Zahl bei 1."],
      ["`1 10000000 11000…0` (32 Bit) entspricht …", ["−3,5", "−3,0", "3,5", "−1,75"], 0, "E = 128 → $2^1$; $1{,}11_2 = 1{,}75$; $-1{,}75 \\cdot 2 = -3{,}5$."],
      ["Welche Strategie hilft NICHT gegen Auslöschung?", ["Formel umstellen", "Höhere Genauigkeit", "Zwischenergebnisse früh runden", "Rundung ans Ende verlegen"], 2, "Frühes Runden verstärkt den Fehler gerade."]
    ]
  },
  {
    id: "kondition", title: "Kondition & Stabilität",
    summary: [
      "Grundannahme: Eingabedaten sind immer **gestört** (Rundung, Messrauschen).",
      "**Kondition** = Fehleranfälligkeit des **mathematischen Problems** (unabhängig vom Algorithmus).",
      "**Stabilität** = Fehleranfälligkeit des **Lösungsalgorithmus**.",
      "Konditionszahl einer Funktion: $\\kappa = \\left| \\dfrac{f'(x_0)\\, x_0}{f(x_0)} \\right|$ – relative Ausgabestörung ≈ κ · relative Eingabestörung. $\\kappa \\approx 1$: keine Verstärkung.",
      "LGS: $\\kappa(A) = \\|A\\| \\cdot \\|A^{-1}\\|$, $\\frac{\\|\\delta x\\|}{\\|x\\|} \\approx \\kappa(A) \\frac{\\|\\delta b\\|}{\\|b\\|}$. Fast parallele Geraden → schlecht konditioniert.",
      "Kondition hängt vom Funktionstyp **und** von den Parametern ab.",
      "**Vorwärtsfehler** $\\Delta y = \\tilde y - y$; **Rückwärtsfehler** = kleinstes Δx mit $\\tilde y = f(x_0 + \\Delta x)$.",
      "Anschauung ist wichtiger als die exakte Berechnung!"
    ],
    cards: [
      ["Kondition", "Beschreibt, wie stark sich Störungen der Eingabe auf die Lösung eines **mathematischen Problems** auswirken – unabhängig vom verwendeten Algorithmus."],
      ["Stabilität", "Beschreibt die Fehleranfälligkeit eines konkreten **Algorithmus**: Ein stabiler Algorithmus ist robust gegen gestörte Eingaben, unvermeidbare Rundungsfehler summieren sich nicht auf."],
      ["Kondition vs. Stabilität am Beispiel Nullstellen", "Kondition: das Problem „quadratische Gleichung mit a, b, c“. Stabilität: das Verfahren (Newton, abc-Formel, …) mit seinen Eigenarten."],
      ["Konditionszahl einer Funktion", "$\\kappa = \\left| \\dfrac{f'(x_0) \\cdot x_0}{f(x_0)} \\right|$ (aus Taylor-Entwicklung 1. Ordnung, relative Fehler)."],
      ["Herleitung der Konditionszahl (Idee)", "Taylor: $f(x) - f(x_0) \\approx f'(x_0)(x - x_0)$. Durch $f(x_0)$ teilen und mit $x_0$ erweitern → relative Ausgabeabweichung = κ · relative Eingabeabweichung."],
      ["Bedeutung κ ≈ 1", "Keine Fehlerverstärkung – gut konditioniert."],
      ["Kondition von $e^x$", "$\\kappa = |x|$. Bei $x = 0{,}1$: κ = 0,1 → gut konditioniert."],
      ["Kondition von $\\ln(x)$ bei x = 1", "$\\kappa = \\left|\\frac{1}{\\ln x}\\right| \\to \\infty$ für $x \\to 1$ → schlecht konditioniert (Funktionswert 0)."],
      ["Kondition von $x^2$", "$\\kappa = \\left|\\frac{2x \\cdot x}{x^2}\\right| = 2$ – überall gleich, gut konditioniert."],
      ["Konditionszahl einer Matrix", "$\\kappa(A) = \\|A\\| \\cdot \\|A^{-1}\\|$ – Norm angeben! In Python: `numpy.linalg.cond(A)`."],
      ["Fehlerabschätzung LGS", "$\\dfrac{\\|\\delta x\\|}{\\|x\\|} \\approx \\kappa(A) \\cdot \\dfrac{\\|\\delta b\\|}{\\|b\\|}$"],
      ["Anschauung: gut/schlecht konditioniertes 2×2-LGS", "Geraden fast **senkrecht** → kurzer „Hebelarm“, Schnittpunkt verschiebt sich kaum (gut). Geraden fast **parallel** → kleine Störung verschiebt Schnittpunkt stark, evtl. keine oder unendlich viele Lösungen (schlecht)."],
      ["Anschauung: Kondition quadratischer Funktionen", "$x^2 - 2x + 1$: Störung erzeugt nur Imaginärteil, Realteil bleibt 1 (gut). $0{,}0001x^2 - 2x + 1$: eine Nullstelle ändert sich stark (schlecht)."],
      ["Norm", "Maßstab für die „Größe“ von Vektoren/Matrizen (z. B. Betrag eines Vektors). Für Matrizen: Maß der Verzerrung durch die lineare Abbildung."],
      ["Vorwärtsfehler", "$\\Delta y = \\tilde y - y$: Abweichung des berechneten vom exakten Ergebnis."],
      ["Rückwärtsfehler", "Kleinstes $\\Delta x$, sodass das berechnete Ergebnis die exakte Lösung des gestörten Problems ist: $\\tilde y = f(x_0 + \\Delta x)$."],
      ["Vorwärtsstabil", "Der relative Vorwärtsfehler ist klein im Vergleich zur Konditionszahl des Problems."],
      ["Rückwärtsstabil", "Das Problem, dessen exakte Lösung wir berechnet haben, weicht nur wenig vom ursprünglichen Problem ab (kleiner relativer Rückwärtsfehler)."],
      ["Einfluss von Mehrfachnullstellen auf die Kondition", "Mehrfachnullstellen sind schlecht konditioniert: kleine Koeffizientenstörungen verschieben/spalten die Nullstellen stark."]
    ],
    quiz: [
      ["Was beschreibt die Kondition?", ["Fehleranfälligkeit des Algorithmus", "Fehleranfälligkeit des mathematischen Problems", "Laufzeit", "Speicherbedarf"], 1, "Kondition ist algorithmusunabhängig."],
      ["Welche Konditionszahl hat $f(x) = x^2$?", ["0", "1", "2", "$x$"], 2, "$|2x \\cdot x / x^2| = 2$."],
      ["Zwei Geraden eines LGS sind fast parallel. Das LGS ist …", ["gut konditioniert", "schlecht konditioniert", "nicht lösbar", "instabil gelöst"], 1, "Kleine Störungen verschieben den Schnittpunkt stark."],
      ["Wie berechnet man κ(A)?", ["det(A)", "‖A‖ · ‖A⁻¹‖", "Spur(A)", "‖A‖ / ‖A⁻¹‖"], 1, "Produkt der Normen von A und ihrer Inversen."],
      ["κ(A) = 1000, relative Störung von b = 0,1 %. Erwartete relative Störung der Lösung?", ["0,1 %", "1 %", "100 %", "0,0001 %"], 2, "1000 · 0,001 = 1 = 100 %."],
      ["Was misst der Rückwärtsfehler?", ["Abweichung des Ergebnisses", "Wie stark das gelöste Problem vom Original abweicht", "Anzahl Iterationen", "Rundungsfehler im Exponenten"], 1, "Kleinstes Δx mit $\\tilde y = f(x_0 + \\Delta x)$."],
      ["Wo ist $\\ln(x)$ schlecht konditioniert?", ["bei x = 100", "bei x ≈ 1", "bei x = e", "nirgends"], 1, "$\\kappa = 1/|\\ln x|$ explodiert bei x → 1."]
    ]
  },
  {
    id: "nn", title: "Numerik neuronaler Netze",
    summary: [
      "Neuron: gewichtete Summe $z_j = \\sum_i w_{ji} x_i + b_j$, dann Aktivierung $a_j = \\phi(z_j)$ (nichtlinear!).",
      "Training: Gewichte zufällig initialisieren → Daten mit bekanntem Ergebnis durchschicken → Verlust (z. B. **MSE**) berechnen → Gewichte/Biase iterativ per Gradientenverfahren anpassen.",
      "**Backpropagation** = wiederholte **Kettenregel**: Fehler vom Output rückwärts durch das Netz propagieren.",
      "$\\delta^{(l)} = (W^{l+1})^\\top \\delta^{(l+1)} \\odot \\phi'(z^l)$; Gradienten: $\\partial L/\\partial W^l = \\delta^{(l)} a^{(l-1)\\top}$, $\\partial L/\\partial b^l = \\delta^{(l)}$.",
      "**Vanishing Gradient**: Produkt vieler Faktoren < 1 (Sigmoid: $\\phi' \\le 0{,}25$) → frühe Schichten lernen nicht. **Exploding**: Faktoren > 1 → Divergenz.",
      "Gegenmittel: ReLU, Batch Normalization, gute Initialisierung, Gradient Clipping.",
      "Numerische Stellschrauben: Präzision (Kap. 1), Initialisierung & Aktivierung (Kap. 2, Kondition), Minimierung des Verlusts (Nullstellen, Optimierung, LGS).",
      "**PCA**: Daten zentrieren/skalieren → Kovarianzmatrix → Eigenwerte/-vektoren → auf Hauptkomponenten mit größter Varianz projizieren."
    ],
    cards: [
      ["Gewichtete Summe eines Neurons", "$z_j = w_{j1}x_1 + \\dots + w_{ji}x_i + b_j$"],
      ["Aktivierungsfunktion – Zweck", "Sorgt dafür, dass **nichtlineare Zusammenhänge** abgebildet werden können: $a_j = \\phi(z_j)$."],
      ["Wie viele Parameter hat ein Netz 2 → 2 (hidden) → 1?", "6 Gewichte (2·2 + 2·1) + 3 Biase = **9** (aus dem Skript-Beispiel „Mittelwert“)."],
      ["Ablauf des Trainings (grob)", "1. Gewichte zufällig initialisieren 2. Daten mit bekanntem Ausgabewert einspeisen 3. Verlustfunktion berechnen (z. B. MSE) 4. Gewichte und Biase iterativ so anpassen, dass der Verlust minimal wird."],
      ["Mean Squared Error (MSE)", "$\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (y_{pred,i} - y_{true,i})^2$"],
      ["Backpropagation", "Effiziente Berechnung aller Gradienten durch **wiederholte Anwendung der Kettenregel** vom Ausgang rückwärts durch das Netz."],
      ["Forward Pass", "Eingaben sukzessive durch das Netz propagieren: $z^1 = W^1 x + b^1$, $a^1 = \\phi(z^1)$, …, $\\hat y$, dann Verlust L."],
      ["Fehlerterm der Ausgabeschicht (L = ½(ŷ − y)²)", "$\\delta^{(3)} = \\dfrac{\\partial L}{\\partial \\hat y} = \\hat y - y$"],
      ["Rekursion der Fehlerterme", "$\\delta^{(l)} = (W^{l+1})^\\top \\delta^{(l+1)} \\odot \\phi'(z^l)$ (⊙ = komponentenweise)"],
      ["Gradienten bzgl. Gewichten und Bias", "$\\dfrac{\\partial L}{\\partial W^l} = \\delta^{(l)} (a^{(l-1)})^\\top$, $\\dfrac{\\partial L}{\\partial b^l} = \\delta^{(l)}$"],
      ["Update-Regel Gradientenabstieg", "$W \\leftarrow W - \\eta \\dfrac{\\partial L}{\\partial W}$, $b \\leftarrow b - \\eta \\dfrac{\\partial L}{\\partial b}$ (η = Lernrate)"],
      ["Vanishing Gradient", "In tiefen Netzen ist der Gradient ein Produkt vieler Faktoren < 1 → er schrumpft exponentiell (z. B. $0{,}5^{10} \\approx 0{,}001$), frühe Schichten lernen kaum."],
      ["Exploding Gradient", "Faktoren > 1 multiplizieren sich (z. B. $1{,}2^{20} \\approx 38$) → riesige Gradienten, numerische Instabilität, Divergenz."],
      ["Ableitung der Sigmoid-Funktion", "$\\sigma'(z) = \\sigma(z)(1 - \\sigma(z)) \\in (0;\\, 0{,}25]$ – immer < 1 → fördert Vanishing Gradients."],
      ["Ableitung von ReLU", "Für z > 0 konstant 1, für z < 0 gleich 0 – vermeidet zu kleine Ableitungen."],
      ["Maßnahmen gegen Vanishing/Exploding Gradients", "ReLU (& Varianten), Batch Normalization, spezielle Gewichtsinitialisierung, Gradient Clipping."],
      ["Hyperparameter", "Vom Anwender festgelegte Einstellungen des Modells/Trainings (Lernrate, Aktivierung, Solver, Batch-Größe, Momentum, …) – nicht gelernt."],
      ["Hauptkomponentenanalyse (PCA)", "Statistisches Verfahren zur **Dimensionsreduktion**: korrelierte Variablen in wenige unkorrelierte Hauptkomponenten überführen, die möglichst viel Varianz erklären."],
      ["Ablauf der PCA", "1. Daten zentrieren & skalieren 2. Kovarianzmatrix 3. Eigenwerte/Eigenvektoren 4. Komponenten mit großer Varianz wählen 5. Daten darauf projizieren."],
      ["Bedeutung von Eigenvektoren/-werten in der PCA", "Eigenvektoren = Richtungen maximaler Streuung (Hauptkomponenten), Eigenwerte = deren „Bedeutung“ (erklärte Varianz)."]
    ],
    quiz: [
      ["Welche mathematische Regel steckt hinter Backpropagation?", ["Produktregel", "Kettenregel", "Quotientenregel", "L'Hospital"], 1, "Die Ableitung wird schichtweise über die Kettenregel zurückpropagiert."],
      ["Maximalwert der Sigmoid-Ableitung?", ["1", "0,5", "0,25", "unbeschränkt"], 2, "$\\sigma(1-\\sigma)$ ist maximal 0,25 bei z = 0."],
      ["Warum fördert Sigmoid Vanishing Gradients?", ["Ableitung immer < 1", "Ableitung immer > 1", "nicht differenzierbar", "zu langsam"], 0, "Viele Faktoren ≤ 0,25 multipliziert → Gradient → 0."],
      ["Was hilft NICHT gegen Exploding Gradients?", ["Gradient Clipping", "Batch Normalization", "Gute Initialisierung", "Lernrate stark erhöhen"], 3, "Eine größere Lernrate verschärft das Problem."],
      ["Wozu dient die PCA vor einem ML-Algorithmus?", ["Mehr Features erzeugen", "Dimensionsreduktion und Dekorrelation", "Labels erzeugen", "Gewichte initialisieren"], 1, "Weniger Variablen → effizientere, stabilere Algorithmen."],
      ["Ausgabe-Fehlerterm bei L = ½(ŷ − y)²?", ["ŷ − y", "(ŷ − y)²", "y − ŷ", "½(ŷ − y)"], 0, "Ableitung von ½(ŷ − y)² nach ŷ."]
    ]
  },
  {
    id: "nullstellen", title: "Nullstellensuche",
    summary: [
      "**Newton**: Funktion lokal durch Tangente ersetzen: $x_{i+1} = x_i - \\dfrac{f(x_i)}{f'(x_i)}$. Konvergiert schnell (quadratisch), findet nur **eine** Nullstelle je Startwert.",
      "Probleme bei Newton: $f'(x_i) = 0$ (Abbruch), Oszillation zwischen zwei Werten → anderen Startwert wählen; Ableitung ist teuer.",
      "**Modifiziertes Newton**: $x_{i+1} = x_i - m\\, \\dfrac{f(x_i)}{f'(x_i)}$ – hilft bei Mehrfachnullstellen (m = Vielfachheit).",
      "**Sekantenverfahren**: Sekante durch zwei Punkte statt Tangente – keine Ableitung nötig, konvergiert etwas langsamer.",
      "**Bisektion**: Intervall mit Vorzeichenwechsel halbieren; konvergiert **immer**, $n > \\log_2\\frac{b-a}{\\epsilon}$ Schritte.",
      "**Fixpunktiteration**: $x_{n+1} = g(x_n)$ für $g(x) = x$; Konvergenz stark abhängig von Steigung und Startwert → wenig praktische Relevanz.",
      "Abbruchbedingungen: $|f(x_i)|$ klein, $|x_{i+1} - x_i|$ klein, max. Iterationen – oft kombiniert."
    ],
    cards: [
      ["Newton-Verfahren: Iterationsvorschrift", "$x_{i+1} = x_i - \\dfrac{f(x_i)}{f'(x_i)}$"],
      ["Newton-Verfahren: Idee", "Die Funktion wird nahe $x_i$ durch ihre **Tangente** $t_i(x) = f'(x_i)(x - x_i) + f(x_i)$ ersetzt; deren Nullstelle ist der nächste Iterationspunkt."],
      ["Typische Abbruchbedingungen", "Funktionswert nahe 0 ($|f(x_i)| < \\epsilon$), kleine Änderung ($|x_{i+1} - x_i| < \\epsilon$), maximale Iterationszahl – in der Praxis kombiniert."],
      ["Probleme beim Newton-Verfahren", "- findet nur eine Nullstelle (Startwerte variieren)\n- $f'(x_i) = 0$ → Tangente ohne Nullstelle\n- Oszillation zwischen zwei Werten\n- Ableitung rechnerisch teuer"],
      ["Konvergenzordnung Newton", "Quadratisch (nahe einer einfachen Nullstelle verdoppelt sich die Anzahl korrekter Stellen pro Schritt)."],
      ["Modifiziertes Newton-Verfahren", "$x_{i+1} = x_i - m \\cdot \\dfrac{f(x_i)}{f'(x_i)}$ – korrigiert zu flache/steile Tangenten, z. B. bei Mehrfachnullstellen (m = 2 bei doppelter Nullstelle). Setzt Wissen über den Funktionsverlauf voraus."],
      ["Sekantenverfahren: Iterationsvorschrift", "$x_{i+1} = x_i - f(x_i) \\cdot \\dfrac{x_i - x_{i-1}}{f(x_i) - f(x_{i-1})}$"],
      ["Sekantenverfahren: Vor- und Nachteil", "Vorteil: keine (numerische) Ableitung nötig. Nachteil: Sekante approximiert schlechter als Tangente → konvergiert i. d. R. langsamer (superlinear, Ordnung ≈ 1,618). Braucht zwei Startwerte."],
      ["Bisektionsverfahren: Voraussetzung", "Vorzeichenwechsel im Intervall: $\\operatorname{sgn}(f(a)) \\ne \\operatorname{sgn}(f(b))$ (stetige Funktion)."],
      ["Bisektionsverfahren: Ablauf", "1. Prüfe Vorzeichenwechsel in [a, b] 2. Falls $b - a < \\epsilon$: fertig 3. Mitte $m = (a+b)/2$ 4. Teilintervall mit Vorzeichenwechsel weiterverwenden."],
      ["Anzahl Schritte beim Bisektionsverfahren", "Nach n Schritten Intervallbreite $\\frac{b-a}{2^n}$ → $n > \\log_2 \\frac{b-a}{\\epsilon}$ (logarithmische Laufzeit, deterministisch)."],
      ["Wann Bisektion statt Newton?", "Wenn die Steigung nahe der Nullstelle klein ist oder Newton/Sekante nicht konvergieren – Bisektion konvergiert **immer** (aber nur linear)."],
      ["Fixpunktproblem", "Problem der Form $f(x) = x$; x heißt Fixpunkt. Nullstellenprobleme lassen sich (auf mehrere Arten) umformen, z. B. $x^2 - x - 1 = 0 \\Leftrightarrow x^2 - 1 = x$."],
      ["Fixpunktiteration", "Folge $x_{n+1} = f(x_n)$ für $n \\to \\infty$; konvergiert (u. a. bei $|f'| < 1$ nahe dem Fixpunkt) – stark abhängig von Steigung und Startpunkt."],
      ["Newton für $f(x) = x^2 - 2$, Start $x_0 = 1$", "$x_1 = 1 - \\frac{-1}{2} = 1{,}5$; $x_2 = 1{,}5 - \\frac{0{,}25}{3} \\approx 1{,}4167$ → $\\sqrt 2$"]
    ],
    quiz: [
      ["Welches Verfahren konvergiert garantiert (bei Vorzeichenwechsel)?", ["Newton", "Sekante", "Bisektion", "Fixpunktiteration"], 2, "Bisektion halbiert das Intervall deterministisch."],
      ["Was ersetzt das Sekantenverfahren gegenüber Newton?", ["Die Funktion", "Die Ableitung durch eine Differenzensteigung", "Den Startwert", "Die Abbruchbedingung"], 1, "Statt Tangente wird die Sekante durch zwei Punkte verwendet."],
      ["Intervall [0, 1], gewünschte Breite 0,001. Wie viele Bisektionsschritte mindestens?", ["5", "10", "100", "1000"], 1, "$2^{10} = 1024 > 1000$."],
      ["Wann bricht das Newton-Verfahren ab?", ["Bei f(x) > 0", "Bei $f'(x_i) = 0$", "Bei negativen x", "Bei Mehrfachnullstellen immer"], 1, "Die Tangente ist waagerecht und hat keine Nullstelle."],
      ["Wofür ist das modifizierte Newton-Verfahren gedacht?", ["Für Funktionen ohne Ableitung", "Für Mehrfachnullstellen/flache Tangenten", "Für LGS", "Für Integrale"], 1, "Der Faktor m vergrößert die Schrittweite."],
      ["Newton für $x^2 - 2$, $x_0 = 1$: $x_1$ = ?", ["1,25", "1,5", "2", "1,4142"], 1, "$1 - (1-2)/(2 \\cdot 1) = 1{,}5$."],
      ["Wie viele Nullstellen findet Newton pro Lauf?", ["alle", "genau eine (falls konvergent)", "zwei", "keine"], 1, "Weitere Nullstellen nur mit anderen Startwerten."]
    ]
  },
  {
    id: "diffint", title: "Numerisch Differenzieren & Integrieren",
    summary: [
      "Ableitung über **Differenzenquotient** (Sekantensteigung) statt Differentialquotient.",
      "**Vorwärts**: $\\frac{f(x_0+h) - f(x_0)}{h}$, **Rückwärts**: $\\frac{f(x_0) - f(x_0-h)}{h}$, **zentral**: $\\frac{f(x_0+h) - f(x_0-h)}{2h}$.",
      "Fehler: vorwärts/rückwärts $O(h)$, zentral $O(h^2)$ – zentral ist meist genauer.",
      "h nicht beliebig klein: unterhalb von ca. $\\sqrt{\\epsilon_{mach}}$ dominiert die **Auslöschung** (Subtraktionsfehler).",
      "Messdaten: h = Abstand der Messpunkte; Rauschen wird durch Ableiten verstärkt (2. Ableitung noch schlimmer) → glätten (gleitender Mittelwert) oder interpolieren.",
      "Integration: **Riemann-Summe**, **Trapezregel**, **Mittelpunktsregel**, **Gauß-Legendre** (n Stützstellen exakt für Polynome bis Grad 2n − 1)."
    ],
    cards: [
      ["Differenzenquotient", "$\\dfrac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$ – Sekantensteigung."],
      ["Differentialquotient", "$f'(x_0) = \\lim_{\\Delta x \\to 0} \\dfrac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$ – Tangentensteigung, punktweise definiert."],
      ["Symbolisches Differenzieren", "Finden der Ableitungs**funktion** auf dem gesamten Definitionsbereich (z. B. $(x^2)' = 2x$)."],
      ["Vorwärtsdifferenzenquotient (rechtsseitig)", "$f'(x_0) \\approx \\dfrac{f(x_0+h) - f(x_0)}{h}$ – Fehler $O(h)$"],
      ["Rückwärtsdifferenzenquotient (linksseitig)", "$f'(x_0) \\approx \\dfrac{f(x_0) - f(x_0-h)}{h}$ – Fehler $O(h)$"],
      ["Zentraler Differenzenquotient", "$f'(x_0) \\approx \\dfrac{f(x_0+h) - f(x_0-h)}{2h}$ – Fehler $O(h^2)$, meist genauer."],
      ["Warum darf h nicht beliebig klein werden?", "$f(x_0+h)$ und $f(x_0)$ werden fast gleich → **Subtraktionsfehler** dominiert. Optimum für Vorwärtsdifferenz grob bei $h \\approx \\sqrt{\\epsilon} \\approx 10^{-8}$ (float64)."],
      ["Ableitung verrauschter Messdaten", "Rauschen wird verstärkt (2. Ableitung noch stärker). Gegenmittel: Daten glätten (gleitender Mittelwert), Interpolation (`scipy.interpolate`)."],
      ["Riemann-Integral (numerisch)", "Fläche durch Summe von Rechtecken annähern: $\\int_a^b f\\,dx \\approx \\sum_i f(\\xi_i) \\Delta x$."],
      ["Trapezregel", "$\\int_a^b f\\,dx \\approx \\dfrac{b-a}{2}\\,(f(a) + f(b))$; zusammengesetzt über viele Teilintervalle."],
      ["Mittelpunktsregel", "$\\int_a^b f\\,dx \\approx (b-a)\\, f\\!\\left(\\frac{a+b}{2}\\right)$ – entspricht der Tangententrapezregel."],
      ["Gauß-Legendre-Quadratur", "Integral als gewichtete Summe an optimal gewählten Stützstellen (Nullstellen der Legendre-Polynome). Mit n Stützstellen **exakt für Polynome bis Grad 2n − 1**."]
    ],
    quiz: [
      ["Welcher Differenzenquotient hat Fehlerordnung $O(h^2)$?", ["Vorwärts", "Rückwärts", "Zentral", "Alle"], 2, "Beim zentralen Quotienten heben sich die Terme 2. Ordnung auf."],
      ["Warum wird die numerische Ableitung für $h = 10^{-15}$ schlechter?", ["Taylor-Restglied", "Subtraktionsfehler/Auslöschung", "Overflow", "h ist negativ"], 1, "f(x+h) und f(x) sind fast gleich."],
      ["Gauß-Legendre mit n = 2 ist exakt bis Polynomgrad …", ["1", "2", "3", "4"], 2, "2n − 1 = 3."],
      ["Was passiert mit Messrauschen beim numerischen Ableiten?", ["Es verschwindet", "Es wird verstärkt", "Bleibt gleich", "Wird halbiert"], 1, "Differenzen kleiner Abstände verstärken Rauschen."]
    ]
  },
  {
    id: "lgs", title: "Lineare Gleichungssysteme",
    summary: [
      "LGS als Matrixgleichung $A\\vec x = \\vec b$; $(A|b)$ = erweiterte Koeffizientenmatrix.",
      "Eindeutig lösbar (quadratisch): $\\det A \\ne 0$ bzw. Rang-Kriterium (Kronecker-Capelli) – in der Praxis aber zu aufwendig/numerisch heikel.",
      "**Direkte Verfahren** (exakt bis auf Rundung, bis ca. N = 1000): Gauß, LU-Zerlegung, Cholesky.",
      "**Gauß**: Vorwärtselimination auf Dreiecksform, dann Rückeinsetzen. **Pivotisierung** (betragsgrößtes Element nach oben) verbessert die numerische Stabilität.",
      "**LU**: $PA = LR$ (P Permutation, L untere normierte, R obere Dreiecksmatrix). Dann $L\\vec y = \\vec b$ vorwärts, $R\\vec x = \\vec y$ rückwärts. Aufwand $O(\\frac{2}{3}n^3)$.",
      "**Cholesky**: $A = LL^\\top$ für symmetrisch positiv definite A, ca. **Faktor 2 schneller** als LU.",
      "**Iterative Verfahren** (Näherung, für große Systeme): **Jacobi** (Gesamtschritt, parallelisierbar) und **Gauß-Seidel** (Einzelschritt, nutzt neue Werte sofort, schneller, nicht parallelisierbar).",
      "Hinreichend für Konvergenz: **strikte Diagonaldominanz**. Bei s.p.d.-Matrizen konvergiert Gauß-Seidel immer."
    ],
    cards: [
      ["Koeffizientenmatrix / erweiterte Koeffizientenmatrix", "A enthält die Koeffizienten; $(A|b)$ zusätzlich die rechte Seite."],
      ["Kriterien für eindeutige Lösbarkeit", "$\\det A \\ne 0$ oder Rang(A) = Rang(A|b) = n (Kronecker-Capelli). In der Praxis so aufwendig wie das Lösen selbst."],
      ["Direkte vs. iterative Verfahren", "Direkt: liefern (bis auf Rundung) exakte Lösung, für Systeme bis ca. 1000 Gleichungen. Iterativ: Näherungslösungen, für große Systeme, konvergieren nicht immer."],
      ["Äquivalenzumformungen beim Gauß-Verfahren", "Zeilen vertauschen · Zeile mit Zahl ≠ 0 multiplizieren · Zeile zu anderer addieren · (Spalten tauschen mit Buchführung)."],
      ["Zwei Schritte des Gauß-Verfahrens", "1. **Vorwärtselimination** auf (obere) Dreiecks-/Stufenform 2. **Rückwärtseinsetzen**."],
      ["Warum Pivotisierung (Zeilentausch)?", "Betragsgrößtes Element auf die Diagonale bringen vermeidet Division durch kleine Zahlen → bessere **numerische Stabilität**."],
      ["Permutationsmatrix", "Quadratische Matrix mit genau einer 1 pro Zeile und Spalte (sonst 0); entsteht aus der Einheitsmatrix durch Zeilenvertauschung und repräsentiert die Pivot-Vertauschungen."],
      ["Dreiecksmatrix / normiert", "Einträge über (untere) bzw. unter (obere) der Diagonale sind 0. Normiert: alle Diagonalelemente = 1."],
      ["Satz zur LU-Zerlegung", "Für jede invertierbare A gibt es P, eine untere normierte Dreiecksmatrix L und eine obere Dreiecksmatrix R mit $PA = LR$."],
      ["LGS lösen mit LU-Zerlegung", "1. $L\\vec y = P\\vec b$ durch Vorwärtseinsetzen 2. $R\\vec x = \\vec y$ durch Rückwärtseinsetzen."],
      ["Aufwand LU-Zerlegung", "$O(\\tfrac{2}{3} n^3)$ – teilweise parallelisierbar. In Python: `P, L, R = scipy.linalg.lu(A)`."],
      ["Symmetrische Matrix", "$A = A^\\top$, d. h. $a_{ij} = a_{ji}$."],
      ["Positiv definite Matrix", "$\\vec x^\\top A \\vec x > 0$ für alle $\\vec x \\ne \\vec 0$. Eigenwerte sind positiv."],
      ["Cholesky-Zerlegung", "Jede symmetrische, positiv definite Matrix lässt sich eindeutig als $A = LL^\\top$ (L untere Dreiecksmatrix) zerlegen. Ca. Faktor 2 schneller als LU. Anwendung z. B. Methode der kleinsten Quadrate."],
      ["Cholesky: Diagonalelemente", "$l_{ii} = \\sqrt{a_{ii} - \\sum_{k<i} l_{ik}^2}$"],
      ["Cholesky: Nebendiagonalelemente", "$l_{ij} = \\frac{1}{l_{jj}}\\left(a_{ij} - \\sum_{k<j} l_{ik} l_{jk}\\right)$ für $i > j$"],
      ["Strikt diagonaldominant", "In jeder Zeile ist $|a_{ii}| > \\sum_{j \\ne i} |a_{ij}|$. Hinreichend für Konvergenz von Jacobi und Gauß-Seidel."],
      ["Jacobi-Verfahren (Gesamtschritt)", "Jede Gleichung i nach $x_i$ auflösen und **nur Werte des vorherigen Schritts** einsetzen: $x_i^{(m+1)} = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j\\ne i} a_{ij} x_j^{(m)}\\right)$. Parallelisierbar."],
      ["Gauß-Seidel-Verfahren (Einzelschritt)", "Wie Jacobi, aber bereits berechnete **neue Werte derselben Iteration sofort** verwenden → schnellere Konvergenz, aber nicht parallelisierbar."],
      ["Jacobi-Beispiel: 4x₁ + x₂ = 7, x₁ + 3x₂ = 7", "$x_1 = (7 - x_2)/4$, $x_2 = (7 - x_1)/3$; Lösung $x_1 = 14/11 \\approx 1{,}2727$, $x_2 = 21/11 \\approx 1{,}9091$."],
      ["Konvergenz bei symmetrisch positiv definiten Matrizen", "Gauß-Seidel konvergiert immer, Jacobi in der Regel."]
    ],
    quiz: [
      ["Wofür ist die Cholesky-Zerlegung anwendbar?", ["Jede invertierbare Matrix", "Symmetrisch positiv definite Matrizen", "Nur Diagonalmatrizen", "Nichtquadratische Matrizen"], 1, "A = LLᵀ existiert nur für s.p.d.-Matrizen."],
      ["Welches Verfahren nutzt neue Werte sofort in derselben Iteration?", ["Jacobi", "Gauß-Seidel", "LU", "Cholesky"], 1, "Einzelschrittverfahren."],
      ["Welches iterative Verfahren lässt sich parallelisieren?", ["Jacobi", "Gauß-Seidel", "Beide", "Keins"], 0, "Jacobi nutzt nur alte Werte; alle Komponenten sind unabhängig berechenbar."],
      ["Ist $\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}$ strikt diagonaldominant?", ["Ja", "Nein", "Nur Zeile 1", "Nur Zeile 2"], 0, "|4| > 1 und |3| > 1."],
      ["Wie groß ist der Aufwand der LU-Zerlegung?", ["O(n)", "O(n²)", "O(⅔ n³)", "O(2ⁿ)"], 2, "Kubisch in der Matrixgröße."],
      ["Warum ist det(A) in der Praxis kein gutes Lösbarkeitskriterium?", ["Ist immer 0", "Aufwendig und numerisch instabil", "Gilt nur für 2×2", "Ist negativ"], 1, "Rundungsfehler können det ≈ 0 vortäuschen oder verdecken."],
      ["Welche Matrix speichert bei PA = LR die Zeilenvertauschungen?", ["L", "R", "P", "A"], 2, "P ist die Permutationsmatrix."],
      ["Cholesky gegenüber LU ist ungefähr …", ["gleich schnell", "doppelt so schnell", "10× langsamer", "nur für 2×2 schneller"], 1, "Ausnutzung der Symmetrie → ca. Faktor 2."]
    ]
  },
  {
    id: "nichtlinear", title: "Nichtlineare Gleichungssysteme",
    summary: [
      "Nichtlineare Systeme (z. B. $x^2 - y = 1$, $x = \\cos y$) sind nicht mit Gauß lösbar.",
      "Jede Gleichung lässt sich als **Nullstellenproblem** schreiben; Schnittpunkte von $f$ und $g$ sind Nullstellen von $f - g$.",
      "**Newton-Raphson**: $\\vec x^{(k+1)} = \\vec x^{(k)} - J^{-1}(\\vec x^{(k)})\\, \\vec F(\\vec x^{(k)})$.",
      "**Jacobi-Matrix** $J$ = Matrix der partiellen Ableitungen; ersetzt $f'$ (Dimension m × n für $\\mathbb R^n \\to \\mathbb R^m$).",
      "Trick: statt invertieren das LGS $J\\,\\Delta\\vec x = -\\vec F$ lösen, dann $\\vec x^{(k+1)} = \\vec x^{(k)} + \\Delta\\vec x$.",
      "Startwert bestimmt, gegen welche Lösung konvergiert wird; nahe der Lösung quadratische Konvergenz."
    ],
    cards: [
      ["Newton-Raphson-Iteration", "$\\vec x^{(k+1)} = \\vec x^{(k)} - J^{-1}(\\vec x^{(k)})\\, \\vec F(\\vec x^{(k)})$"],
      ["Jacobi-Matrix", "Matrix der partiellen Ableitungen von $\\vec f: \\mathbb R^n \\to \\mathbb R^m$: $J_{ij} = \\frac{\\partial f_i}{\\partial x_j}$, Dimension m × n. Beschreibt die lineare Approximation um einen Punkt."],
      ["Warum invertiert man J nicht direkt?", "Invertieren ist aufwendig, numerisch instabil und manchmal unmöglich. Stattdessen LGS $J(\\vec x^{(k)})\\Delta\\vec x^{(k)} = -\\vec F(\\vec x^{(k)})$ lösen."],
      ["Schnittpunkt zweier Funktionen als Nullstellenproblem", "$f(x) = g(x) \\Leftrightarrow f(x) - g(x) = 0$"],
      ["Jacobi-Matrix von $f_1 = x^2 + y^2 - 4$, $f_2 = e^x + y - 1$", "$J = \\begin{pmatrix} 2x & 2y \\\\ e^x & 1 \\end{pmatrix}$"],
      ["Probleme bei Newton-Raphson", "Jacobi-Matrix evtl. nur numerisch bestimmbar; J kann singulär sein (det = 0); Startwert entscheidet über gefundene Lösung/Konvergenz."]
    ],
    quiz: [
      ["Was ersetzt im mehrdimensionalen Newton-Verfahren die Ableitung f′?", ["Hesse-Matrix", "Jacobi-Matrix", "Gradient", "Kovarianzmatrix"], 1, "Die Jacobi-Matrix der partiellen Ableitungen."],
      ["Welche Dimension hat die Jacobi-Matrix von $f: \\mathbb R^3 \\to \\mathbb R^2$?", ["3 × 2", "2 × 3", "3 × 3", "2 × 2"], 1, "m × n = 2 × 3."],
      ["Wie wird der Newton-Schritt praktisch berechnet?", ["J invertieren", "LGS J·Δx = −F lösen", "Bisektion", "Determinante"], 1, "Effizienter und stabiler als Invertieren."]
    ]
  },
  {
    id: "optimierung", title: "Optimierung & Gradientenverfahren",
    summary: [
      "Training = **Minimierung** der Fehlerfunktion $J(\\theta)$ (z. B. MSE) bzgl. der Modellparameter θ.",
      "**Gradient** $\\nabla f$ zeigt in Richtung des steilsten Anstiegs → gegen den Gradienten laufen.",
      "**Gradient Descent**: $\\theta_{neu} = \\theta_{alt} - \\eta\\, \\nabla J(\\theta_{alt})$, η = Lernrate.",
      "η zu groß → Oszillation/Divergenz; η zu klein → sehr langsame Konvergenz.",
      "**SGD**: Gradient nur auf zufälliger Teilmenge – schneller, weniger Speicher, aber verrauschter.",
      "**Momentum**: Trägheit $v_t = \\beta v_{t-1} - \\eta \\nabla J$ (β ≈ 0,9) dämpft Zickzack. **Nesterov (NAG)**: Gradient an vorausschauender Position.",
      "**Adam**: gleitende Mittel von Gradient ($m_t$, β₁ ≈ 0,9) und quadriertem Gradient ($v_t$, β₂ ≈ 0,999), Bias-Korrektur, adaptive Lernrate pro Parameter.",
      "**Quasi-Newton / BFGS**: Hesse-Matrix (2. Ableitungen) wird über Sekantenbedingung approximiert – schnellere Konvergenz, aber teurer."
    ],
    cards: [
      ["Gradient", "Vektor der partiellen Ableitungen $\\nabla f = (\\partial f/\\partial x_1, …, \\partial f/\\partial x_n)^\\top$; zeigt in Richtung des **steilsten Anstiegs**, seine Länge ist die Änderungsrate."],
      ["Warum ist Optimierung ein Nullstellenproblem?", "Extremstellen liegen bei Nullstellen der ersten Ableitung (des Gradienten)."],
      ["Update-Regel Gradient Descent", "$\\theta_{neu} = \\theta_{alt} - \\eta \\cdot \\nabla J(\\theta_{alt})$"],
      ["Algorithmus Gradient Descent", "1. θ initialisieren 2. Gradient über den Datensatz berechnen 3. θ aktualisieren 4. wiederholen bis Abbruchkriterium (Konvergenz, max. Iterationen)."],
      ["Lernrate zu groß", "Schnell am Anfang, aber Oszillation um das Minimum oder **Divergenz**."],
      ["Lernrate zu klein", "Sehr langsame Konvergenz, evtl. maximale Iterationszahl erreicht."],
      ["Stochastic Gradient Descent (SGD)", "Fehlerfunktion in jedem Schritt nur für eine **zufällige Teilmenge** (Mini-Batch) – weniger Rechenzeit/Speicher, aber anfälliger für statistische Fluktuationen."],
      ["GD-Beispiel: $J(\\theta) = \\frac12(\\theta-3)^2$, $\\theta_0 = 0$, η = 0,1", "Gradient $\\theta - 3$; $\\theta_1 = 0 - 0{,}1 \\cdot (-3) = 0{,}3$, $\\theta_2 = 0{,}57$, … → 3"],
      ["Momentum", "$v_t = \\beta v_{t-1} - \\eta \\nabla J(\\theta_t)$, $\\theta_{t+1} = \\theta_t + v_t$, β ≈ 0,9. Wie eine rollende Kugel: beschleunigt bei gleicher Richtung, dämpft Oszillationen."],
      ["Nesterov Accelerated Gradient (NAG)", "$v_t = \\beta v_{t-1} - \\eta \\nabla J(\\theta_t + \\beta v_{t-1})$ – Gradient an der **vorausschauenden** Position; meist schneller und stabiler."],
      ["Adam (Adaptive Moment Estimation)", "$m_t = \\beta_1 m_{t-1} + (1-\\beta_1) \\nabla J$\n$v_t = \\beta_2 v_{t-1} + (1-\\beta_2) (\\nabla J)^2$\nBias-korrigiert: $\\hat m_t = \\frac{m_t}{1-\\beta_1^t}$, $\\hat v_t = \\frac{v_t}{1-\\beta_2^t}$\n$\\theta_{t+1} = \\theta_t - \\eta \\frac{\\hat m_t}{\\sqrt{\\hat v_t} + \\varepsilon}$"],
      ["Typische Adam-Hyperparameter", "β₁ ≈ 0,9, β₂ ≈ 0,999, ε ≈ 10⁻⁸."],
      ["Warum Bias-Korrektur bei Adam?", "$m_t$ und $v_t$ starten bei 0 und werden anfangs **unterschätzt**."],
      ["Vorteil von Adam", "Eigene adaptive Lernrate je Parameter: große Gradienten werden gedämpft, kleine verstärkt → schnelle, stabile Konvergenz auch bei anisotropen Problemen."],
      ["Vergleich auf $J = x^2 + 10y^2$ (schmales Tal)", "GD oszilliert in steiler y-Richtung, Momentum glättet den Pfad, Adam erreicht das Minimum am schnellsten/stabilsten."],
      ["Newton-Verfahren zur Minimierung (n-dim.)", "$x_{k+1} = x_k - H_k^{-1} \\nabla f(x_k)$ mit Hesse-Matrix $H = \\nabla^2 f$."],
      ["Quasi-Newton-Verfahren", "Ersetzt die teure Hesse-Matrix durch eine Approximation $B_k$ (symmetrisch, positiv definit), die über die **Sekantenbedingung** $B_{k+1} s_k = y_k$ aktualisiert wird ($s_k = x_{k+1} - x_k$, $y_k = \\nabla f(x_{k+1}) - \\nabla f(x_k)$)."],
      ["BFGS", "Bekanntes Quasi-Newton-Update für $B_k$ (Start $B_0 = I$); konvergiert schneller als Gradientenverfahren, ist aber rechenintensiver."],
      ["Rosenbrock-Funktion", "Klassische Testfunktion für Minimierungsverfahren mit gekrümmtem, flachem Tal: $f(x,y) = (a-x)^2 + b(y-x^2)^2$."]
    ],
    quiz: [
      ["In welche Richtung bewegt sich Gradient Descent?", ["Richtung des Gradienten", "Entgegen dem Gradienten", "Senkrecht zum Gradienten", "Zufällig"], 1, "Der Gradient zeigt bergauf; zum Minimieren geht man bergab."],
      ["$J = \\frac12(\\theta - 3)^2$, θ = 0, η = 0,1. Erster Schritt θ₁ = ?", ["0,1", "0,3", "3", "−0,3"], 1, "0 − 0,1 · (0 − 3) = 0,3."],
      ["Was passiert bei zu großer Lernrate?", ["Langsame Konvergenz", "Oszillation/Divergenz", "Exakte Lösung", "Nichts"], 1, "Man springt über das Minimum hinweg."],
      ["Was berechnet Nesterov anders als Momentum?", ["Kein Gradient", "Gradient an vorausschauender Position", "Zweite Ableitung", "Andere Lernrate"], 1, "$\\nabla J(\\theta_t + \\beta v_{t-1})$."],
      ["Wofür steht das $v_t$ bei Adam?", ["Geschwindigkeit wie bei Momentum", "Gleitendes Mittel der quadrierten Gradienten", "Validierungsverlust", "Varianz der Daten"], 1, "Zweites Moment → adaptive Skalierung der Lernrate."],
      ["Was approximiert ein Quasi-Newton-Verfahren?", ["Den Gradienten", "Die Hesse-Matrix", "Die Lernrate", "Die Daten"], 1, "Teure 2. Ableitungen werden über die Sekantenbedingung genähert."],
      ["Vorteil von SGD gegenüber Batch-GD?", ["Deterministisch", "Weniger Rechenzeit/Speicher pro Schritt", "Immer genauer", "Keine Lernrate nötig"], 1, "Dafür verrauschter."]
    ]
  },
  {
    id: "differenzial", title: "Differenzialrechnung (Grundlagen)",
    summary: [
      "Ableitung = Steigung der **Tangente**: $f'(x_0) = \\lim_{h\\to0} \\frac{f(x_0+h)-f(x_0)}{h}$.",
      "Regeln: Faktor-, Summen-, **Produkt-**, **Quotienten-**, **Kettenregel**; Ableitung der Umkehrfunktion, logarithmisches und implizites Differenzieren.",
      "**L'Hospital** für Grenzwerte der Form 0/0 oder ∞/∞.",
      "Kurvendiskussion: Monotonie (f′), Krümmung (f″), lokale Extrema ($f' = 0$, $f'' \\ne 0$), Wendepunkte ($f'' = 0$ mit Vorzeichenwechsel).",
      "**Mittelwertsatz**: es gibt ξ mit $f'(\\xi) = \\frac{f(b)-f(a)}{b-a}$.",
      "Anwendungen: Fehlerrechnung ($\\Delta f \\approx f'(x)\\Delta x$), Extremwertaufgaben, Momentan- vs. Durchschnittsgeschwindigkeit."
    ],
    cards: [
      ["Differenzierbarkeit", "f ist in $x_0$ differenzierbar, wenn der Grenzwert des Differenzenquotienten existiert (eindeutige, nicht senkrechte Tangente)."],
      ["Differenzial", "$df = f'(x)\\,dx$ – lineare Näherung der Funktionsänderung."],
      ["Produktregel", "$(uv)' = u'v + uv'$"],
      ["Quotientenregel", "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$"],
      ["Kettenregel", "$(f(g(x)))' = f'(g(x)) \\cdot g'(x)$ – „äußere mal innere Ableitung“."],
      ["Ableitung der Umkehrfunktion", "$(f^{-1})'(y) = \\dfrac{1}{f'(x)}$ mit $y = f(x)$."],
      ["Logarithmisches Differenzieren", "Für Funktionen wie $x^x$: $\\ln f$ ableiten, $f' = f \\cdot (\\ln f)'$ → $(x^x)' = x^x(\\ln x + 1)$."],
      ["Implizites Differenzieren", "Gleichung $F(x, y) = 0$ nach x ableiten, y als Funktion von x behandeln, nach $y'$ auflösen."],
      ["Regel von L'Hospital", "Bei „0/0“ oder „∞/∞“: $\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$ (falls dieser existiert)."],
      ["Mittelwertsatz der Differenzialrechnung", "Für stetige, differenzierbare f auf [a, b] gibt es ξ ∈ (a, b) mit $f'(\\xi) = \\frac{f(b) - f(a)}{b - a}$."],
      ["Lokales Extremum (hinreichend)", "$f'(x_0) = 0$ und $f''(x_0) \\ne 0$: Minimum bei $f'' > 0$, Maximum bei $f'' < 0$."],
      ["Wendepunkt", "$f''(x_0) = 0$ mit Vorzeichenwechsel von $f''$ (bzw. $f''' \\ne 0$) – Krümmungswechsel."],
      ["Monotonie", "$f' > 0$ → streng monoton steigend, $f' < 0$ → streng monoton fallend."],
      ["Krümmung", "$f'' > 0$ → linksgekrümmt (konvex), $f'' < 0$ → rechtsgekrümmt (konkav)."],
      ["Lineare Fehlerfortpflanzung", "$\\Delta f \\approx |f'(x)| \\cdot \\Delta x$"],
      ["Ableitungen: $\\sin$, $\\cos$, $e^x$, $\\ln x$", "$\\sin' = \\cos$, $\\cos' = -\\sin$, $(e^x)' = e^x$, $(\\ln x)' = 1/x$"]
    ],
    quiz: [
      ["$(\\sin(x^2))'$ = ?", ["$\\cos(x^2)$", "$2x\\cos(x^2)$", "$2x\\sin(x^2)$", "$\\cos(2x)$"], 1, "Kettenregel: äußere · innere Ableitung."],
      ["Bei $f'(x_0) = 0$, $f''(x_0) = 3$ liegt …", ["ein Maximum", "ein Minimum", "ein Wendepunkt", "nichts Sicheres"], 1, "f″ > 0 → Linkskrümmung → Minimum."],
      ["$\\lim_{x\\to0} \\frac{\\sin x}{x}$ mit L'Hospital?", ["0", "1", "∞", "existiert nicht"], 1, "$\\cos(0)/1 = 1$."],
      ["$(x^x)'$ = ?", ["$x \\cdot x^{x-1}$", "$x^x \\ln x$", "$x^x(\\ln x + 1)$", "$x^x$"], 2, "Logarithmisches Differenzieren."]
    ]
  }
  ]
});
