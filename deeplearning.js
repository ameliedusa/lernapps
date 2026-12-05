(window.MODULES ||= []).push({
  id: "dlm", title: "Deep Learning Methoden", short: "DLM", icon: "🧠",
  colors: ["#bf5af2", "#5e5ce6", "#ff2d55"],
  sub: "Prof. Vetter · MLP, Backprop, Regularisierung, CNN, RNN, NLP, Autoencoder",
  sources: "Vorlesungen V1–V9, Cross-Entropy, Lernfragen V1/V2, Praktika 3/4, Übungsaufgaben",
  chapters: [
  {
    id: "einfuehrung", title: "Grundlagen neuronaler Netze",
    summary: [
      "**Deep Learning** = neuronale Netze mit **vielen Schichten**, die Merkmale selbst lernen (Representation Learning).",
      "**Perzeptron** (Rosenblatt): gewichtete Summe + Schwellwert. Grenze: nur **linear separierbare** Probleme (kein XOR) → Skepsis (Minsky & Papert).",
      "**Backpropagation** (Rumelhart, Hinton, Williams 1986) machte mehrschichtige Netze trainierbar.",
      "Durchbrüche durch **Daten, GPUs, bessere Methoden**: LeNet (CNN, Ziffern), AlexNet (ImageNet 2012), Transformer (2017, Attention).",
      "Klassisches ML: **Feature Engineering** von Hand. DL: Merkmale werden gelernt – Nachteile: viele Daten, Rechenaufwand, schlechte Interpretierbarkeit.",
      "Neuron: $y = f\\left(\\sum_i w_i x_i + b\\right)$; Analogie zum biologischen Neuron ist nur grob.",
      "MLP: Eingabe-, verborgene, Ausgabeschicht. Ohne Nichtlinearität kollabieren alle Schichten zu einer linearen Abbildung.",
      "Trainingszyklus: **Forward Pass → Loss → Backpropagation (Gradienten) → Parameter-Update**. Bewertung auf **Testdaten** (Generalisierung)."
    ],
    cards: [
      ["Künstliches neuronales Netz", "Modell aus verschalteten künstlichen Neuronen, die Eingaben gewichtet summieren und über eine Aktivierungsfunktion weitergeben; Parameter werden aus Daten gelernt."],
      ["Deep Learning", "Teilgebiet des ML mit **tiefen** neuronalen Netzen (viele Schichten), die hierarchisch zunehmend abstrakte Merkmale direkt aus Rohdaten lernen."],
      ["Perzeptron", "Einzelnes Neuron mit Schwellwertfunktion: $y = 1$ falls $\\sum w_i x_i + b > 0$, sonst 0. Kann nur **linear separierbare** Probleme lösen."],
      ["Warum kann ein Perzeptron XOR nicht lösen?", "XOR ist **nicht linear separierbar** – keine einzelne Gerade trennt die Klassen. Man braucht mindestens eine verborgene Schicht mit Nichtlinearität."],
      ["Gründe für die DL-Durchbrüche", "Große Datensätze (ImageNet), GPUs, bessere Aktivierungen (ReLU), Initialisierung, Regularisierung (Dropout), Optimierer."],
      ["LeNet / AlexNet / Transformer stehen für …", "**LeNet**: frühe CNNs (Ziffernerkennung). **AlexNet**: Durchbruch auf ImageNet 2012 mit GPUs + ReLU + Dropout. **Transformer**: Attention-basierte Architektur (2017), Grundlage moderner Sprachmodelle."],
      ["Klassisches ML vs. Deep Learning", "Klassisch: Merkmale werden von Hand entworfen (Feature Engineering), dann einfaches Modell. DL: Merkmale werden **automatisch gelernt** (End-to-End)."],
      ["Representation Learning", "Automatisches Lernen nützlicher Merkmale/Repräsentationen aus Daten; in tiefen Netzen entstehen schichtweise zunehmend abstrakte Merkmale (Kanten → Formen → Objekte)."],
      ["Nachteile von Deep Learning", "Großer Datenbedarf, hoher Rechenaufwand, viele Hyperparameter, geringe Interpretierbarkeit (Black Box)."],
      ["Mathematisches Modell eines Neurons", "$y = f\\left(\\sum_i w_i x_i + b\\right)$ – Eingaben $x_i$, Gewichte $w_i$ (Wichtigkeit), Bias b (Verschiebung der Schwelle), Aktivierungsfunktion f (Nichtlinearität)."],
      ["Schichten eines MLP", "**Eingabeschicht** nimmt Merkmale auf, **verborgene Schichten** transformieren schrittweise, **Ausgabeschicht** liefert Vorhersage (z. B. Logits)."],
      ["Tiefe und Kapazität", "Tiefe = Anzahl der Schichten. Kapazität = Fähigkeit, komplexe Funktionen abzubilden (wächst mit Parametern/Tiefe) – zu hoch → Overfitting."],
      ["Warum nichtlineare Aktivierungen?", "Hintereinander geschaltete lineare Schichten ergeben wieder eine **lineare** Abbildung ($W_2(W_1x) = Wx$). Erst Nichtlinearität macht nicht linear separierbare Probleme lösbar."],
      ["Forward Propagation", "Eingabe Schicht für Schicht durch das Netz rechnen (gewichtete Summe + Aktivierung) bis zur Vorhersage."],
      ["Verlustfunktion (Loss)", "Misst die Abweichung zwischen Vorhersage und Ziel; muss zur Aufgabe passen (MSE für Regression, Cross-Entropy für Klassifikation)."],
      ["Trainingszyklus (Reihenfolge)", "1. Vorhersage (Forward) 2. Verlust berechnen 3. Gradienten per Backpropagation 4. Parameter aktualisieren (`optimizer.step()`, danach `zero_grad()`)."],
      ["Warum reicht hohe Trainingsgenauigkeit nicht?", "Das Modell kann die Trainingsdaten **auswendig lernen** (Overfitting). Entscheidend ist die Leistung auf **ungesehenen Testdaten** (Generalisierung)."],
      ["Train / Validation / Test", "Training: Parameter lernen. Validierung: Hyperparameter wählen, Early Stopping. Test: einmalige, unabhängige Endbewertung."],
      ["Universal Approximation Theorem", "Ein Netz mit einer verborgenen Schicht und genügend Neuronen (nichtlineare Aktivierung) kann jede stetige Funktion auf kompakter Menge beliebig genau approximieren – sagt aber nichts über **Trainierbarkeit** oder Datenbedarf."]
    ],
    quiz: [
      ["Welche Grenze hat ein einzelnes Perzeptron?", ["Kann nur binär ausgeben", "Löst nur linear separierbare Probleme", "Braucht GPUs", "Hat keinen Bias"], 1, "Deshalb z. B. kein XOR."],
      ["Was passiert, wenn alle Schichten linear sind?", ["Das Netz wird tiefer", "Es kollabiert zu einer linearen Abbildung", "Overfitting verschwindet", "Gradienten explodieren"], 1, "Produkt linearer Abbildungen ist linear."],
      ["Wofür steht AlexNet historisch?", ["Erstes Perzeptron", "Durchbruch auf ImageNet 2012", "Erster Transformer", "Erstes RNN"], 1, "Tiefes CNN mit ReLU, Dropout und GPU-Training."],
      ["Korrekte Reihenfolge im Training?", ["Update → Loss → Forward → Backprop", "Forward → Loss → Backprop → Update", "Loss → Forward → Update → Backprop", "Backprop → Forward → Loss → Update"], 1, "Vorhersage, Verlust, Gradienten, Parameter-Update."],
      ["Was garantiert das Universal Approximation Theorem NICHT?", ["Existenz einer Approximation", "Dass das Training sie findet", "Nichtlinearität nötig", "Eine Hidden Layer reicht prinzipiell"], 1, "Es ist eine Existenzaussage."],
      ["Wozu dient der Bias?", ["Gewichte normieren", "Aktivierungsschwelle verschieben", "Lernrate setzen", "Overfitting verhindern"], 1, "Verschiebt die Entscheidungsgrenze unabhängig von den Eingaben."]
    ]
  },
  {
    id: "aktivierung", title: "Aktivierungsfunktionen & Initialisierung",
    summary: [
      "**Sigmoid** $\\sigma(z) = \\frac{1}{1+e^{-z}}$: (0,1), gut für binäre Ausgabe; Ableitung max. 0,25, sättigt, nicht nullzentriert → Vanishing Gradients.",
      "**tanh**: (−1,1), nullzentriert, max. Steigung 1 – sättigt aber ebenfalls.",
      "**ReLU** $\\max(0,z)$: billig, Ableitung 1 für z > 0 → guter Gradientenfluss; Problem **tote Neuronen** (z < 0 → Gradient 0).",
      "**Leaky ReLU** (kleine Steigung α für z < 0), **ELU** (glatt, sättigt bei −α), **GELU/Swish** (glatt, nicht-monoton um 0, teurer).",
      "Vanishing/Exploding entstehen durch das **Produkt vieler Faktoren** in der Kettenregel.",
      "Forward: Varianz der Aktivierungen hängt von **Fan-in** und Var(W) ab; Backward: von **Fan-out**. Ziel: **varianzerhaltende** Initialisierung.",
      "**Zero-Init** scheitert am fehlenden **Symmetriebruch**. **Xavier/Glorot**: $\\text{Var}(W) = \\frac{2}{n_{in}+n_{out}}$ (tanh/Sigmoid). **He/Kaiming**: $\\frac{2}{n_{in}}$ (ReLU, Faktor 2 wegen Rectification).",
      "Weitere: orthogonale Initialisierung, **LSUV**; Diagnose: Aktivierungs-/Gradientenstatistiken, NaNs, Anteil toter Neuronen."
    ],
    cards: [
      ["Sigmoid", "$\\sigma(z) = \\dfrac{1}{1 + e^{-z}}$, Wertebereich (0, 1), $\\sigma'(z) = \\sigma(z)(1-\\sigma(z)) \\le 0{,}25$."],
      ["Warum Sigmoid gut für binäre Ausgaben, schlecht für Hidden Layers?", "Ausgabe als Wahrscheinlichkeit interpretierbar. In Hidden Layers: **Sättigung** (Gradient ≈ 0 bei großem |z|), max. Ableitung 0,25 → Vanishing Gradients, **nicht nullzentriert** → Zickzack-Updates."],
      ["tanh vs. Sigmoid", "tanh: Bereich (−1, 1), **nullzentriert**, max. Steigung **1** (Sigmoid 0,25) → besserer Gradientenfluss. Sättigung bleibt."],
      ["Ableitung von tanh", "$\\tanh'(z) = 1 - \\tanh^2(z)$"],
      ["ReLU", "$\\text{ReLU}(z) = \\max(0, z)$; Ableitung 1 für z > 0, 0 für z < 0. Schnell, kein Sättigen im positiven Bereich."],
      ["Tote Neuronen (Dying ReLU)", "Ist z für alle Eingaben negativ, ist die Ableitung immer 0 → das Neuron lernt nie wieder. Ursache z. B. große Lernrate oder ungünstiger Bias."],
      ["Leaky ReLU", "$f(z) = z$ für z > 0, sonst $\\alpha z$ (z. B. α = 0,01) – kleiner Gradient im Negativen verhindert tote Neuronen; nicht glatt bei 0."],
      ["ELU", "$f(z) = z$ für z > 0, sonst $\\alpha(e^z - 1)$ – glatt, Mittelwert näher an 0, sättigt im Negativen bei −α; teurer (Exponentialfunktion)."],
      ["GELU / Swish", "Glatte, nicht-monotone Varianten (GELU $= z\\,\\Phi(z)$, Swish $= z\\,\\sigma(\\beta z)$); kleine negative Werte möglich, glatter Gradient um 0 – häufig in Transformern; höherer Rechenaufwand."],
      ["Kriterien zur Wahl der Aktivierung", "Gradientenfluss, Sättigung, Nullzentrierung, Rechenaufwand, Architektur (Ausgabe: Sigmoid/Softmax; Hidden: ReLU-Familie; Transformer: GELU)."],
      ["Vanishing Gradient (DL)", "Gradienten werden über viele Schichten durch Faktoren < 1 immer kleiner → frühe Schichten lernen kaum."],
      ["Exploding Gradient (DL)", "Faktoren > 1 lassen Gradienten exponentiell wachsen → instabile Updates, NaN-Werte."],
      ["Fan-in / Fan-out", "Fan-in $n_{in}$: Anzahl Eingänge eines Neurons (bestimmt Varianz im Forward Pass). Fan-out $n_{out}$: Anzahl Ausgänge (bestimmt Varianz im Backward Pass)."],
      ["Ziel varianzerhaltender Initialisierung", "Varianz von Aktivierungen (forward) und Gradienten (backward) soll über alle Schichten etwa **konstant** bleiben."],
      ["Warum scheitert Zero-Initialisierung?", "Alle Neuronen einer Schicht berechnen dasselbe und bekommen denselben Gradienten → **kein Symmetriebruch**, sie bleiben identisch."],
      ["Warum ist unskalierte Zufallsinitialisierung problematisch?", "Zu große Varianz → Aktivierungen/Gradienten explodieren bzw. Sättigung; zu kleine → sie verschwinden über die Tiefe."],
      ["Xavier/Glorot-Initialisierung", "$\\text{Var}(W) = \\dfrac{2}{n_{in} + n_{out}}$ – berücksichtigt Fan-in und Fan-out; geeignet für tanh/Sigmoid (symmetrisch um 0)."],
      ["He/Kaiming-Initialisierung", "$\\text{Var}(W) = \\dfrac{2}{n_{in}}$ – für ReLU. Der Faktor 2 gleicht aus, dass ReLU etwa die Hälfte der Aktivierungen auf 0 setzt (halbiert die Varianz)."],
      ["Orthogonale Initialisierung / LSUV", "Orthogonal: Gewichtsmatrix orthogonal → Normen bleiben erhalten. LSUV (Layer-Sequential Unit-Variance): Schicht für Schicht so skalieren, dass die Ausgabevarianz ≈ 1 ist."],
      ["Typische Kombinationen", "ResNet: ReLU + He. Transformer: GELU + Xavier-artige Init + LayerNorm. GANs: Leaky ReLU (Diskriminator), tanh-Ausgabe (Generator)."],
      ["Diagnose: NaNs, tote Neuronen, verschwindende Gradienten", "Aktivierungs- und Gradientenstatistiken je Schicht loggen, Lernrate senken, Init (He/Xavier) prüfen, Leaky ReLU/GELU, Normalisierung, Gradient Clipping."]
    ],
    quiz: [
      ["Maximale Steigung von tanh?", ["0,25", "0,5", "1", "2"], 2, "Bei z = 0 ist tanh′ = 1."],
      ["Welche Initialisierung passt zu ReLU?", ["Zero", "Xavier", "He/Kaiming", "Konstant 1"], 2, "Var = 2/n_in kompensiert die Rectification."],
      ["Was ist das Problem der Zero-Initialisierung?", ["Explodierende Gradienten", "Fehlender Symmetriebruch", "Zu langsame Inferenz", "Overfitting"], 1, "Alle Neuronen bleiben identisch."],
      ["Welche Aktivierung ist nullzentriert?", ["Sigmoid", "ReLU", "tanh", "Softplus"], 2, "tanh liegt in (−1, 1) symmetrisch um 0."],
      ["Was verursacht „tote Neuronen“?", ["Sigmoid-Sättigung", "ReLU-Gradient 0 für z < 0", "Dropout", "Zu kleine Batches"], 1, "Bleibt z negativ, fließt kein Gradient."],
      ["Xavier-Varianz?", ["2/n_in", "1/n_out", "2/(n_in + n_out)", "n_in/2"], 2, "Mittelt Fan-in und Fan-out."],
      ["Welche Aktivierung ist typisch in Transformern?", ["Sigmoid", "GELU", "Stufenfunktion", "tanh"], 1, "Glatt, nicht-monoton um 0."]
    ]
  },
  {
    id: "backprop", title: "Backpropagation & Computational Graphs",
    summary: [
      "**Computational Graph**: Berechnung als Graph elementarer Operationen; Forward berechnet Werte, Backward die Gradienten.",
      "**Backpropagation** = Kettenregel rückwärts durch den Graphen: lokaler Gradient × eingehender (Upstream-)Gradient.",
      "Gradienten zeigen, wie stark jeder Parameter den Verlust beeinflusst → Richtung für das Update.",
      "Bei Verzweigungen werden Gradienten **addiert**.",
      "PyTorch **Autograd**: `loss.backward()` berechnet alle Gradienten automatisch; vor jedem Schritt `optimizer.zero_grad()`.",
      "Der Gradient der ersten Schicht hängt von allen nachfolgenden Gewichten und Aktivierungsableitungen ab (Produkt) → Tiefe beeinflusst Gradientengröße."
    ],
    cards: [
      ["Computational Graph", "Gerichteter Graph, dessen Knoten elementare Operationen (+, ·, tanh, …) sind; ermöglicht systematisches Rückwärtsrechnen der Ableitungen."],
      ["Kettenregel im Graphen", "Gradient am Knoten = **lokaler Gradient** × **Upstream-Gradient**: $\\frac{\\partial L}{\\partial x} = \\frac{\\partial L}{\\partial y}\\cdot\\frac{\\partial y}{\\partial x}$."],
      ["Additions-Knoten im Backward Pass", "Verteilt den Upstream-Gradienten unverändert an beide Eingänge („Gradient-Verteiler“)."],
      ["Multiplikations-Knoten im Backward Pass", "Gradient an x = Upstream · y, an y = Upstream · x („Vertauscher“)."],
      ["Verzweigung im Graphen", "Wird ein Wert mehrfach verwendet, werden die zurückfließenden Gradienten **summiert**."],
      ["Aufgabe P3: $h = \\tanh(w_1 x)$, $\\hat y = w_2 h$, $L = (\\hat y - y)^2$ mit x = 1, w₁ = 0,5, w₂ = 1, y = 0 – Forward", "$h = \\tanh(0{,}5) \\approx 0{,}4621$, $\\hat y \\approx 0{,}4621$, $L \\approx 0{,}2135$"],
      ["Aufgabe P3 – Gradienten", "$\\frac{\\partial L}{\\partial \\hat y} = 2(\\hat y - y) \\approx 0{,}9242$\n$\\frac{\\partial L}{\\partial w_2} = 0{,}9242 \\cdot h \\approx 0{,}4271$\n$\\frac{\\partial L}{\\partial w_1} = 0{,}9242 \\cdot w_2 (1 - h^2) x \\approx 0{,}7269$"],
      ["Aufgabe P3 – SGD-Schritt (η = 0,1)", "$w_1 \\approx 0{,}5 - 0{,}0727 = 0{,}4273$, $w_2 \\approx 1 - 0{,}0427 = 0{,}9573$"],
      ["PyTorch Autograd", "Zeichnet Operationen auf Tensoren mit `requires_grad=True` auf; `loss.backward()` füllt `.grad` aller Parameter."],
      ["Warum `optimizer.zero_grad()`?", "PyTorch **akkumuliert** Gradienten; ohne Zurücksetzen würden sich Gradienten mehrerer Schritte addieren."],
      ["RMS der Gradienten einer Schicht", "$g_{RMS} = \\sqrt{\\frac{1}{N}\\sum_i g_i^2}$ – Maß für die Gradientengröße je Schicht (Gradientenfluss-Diagnose)."],
      ["Warum hängt der Gradient der 1. Schicht von späteren Schichten ab?", "Kettenregel: Er enthält das Produkt aller nachfolgenden Gewichtsmatrizen und Aktivierungsableitungen."]
    ],
    quiz: [
      ["Was passiert mit Gradienten an einer Verzweigung?", ["Sie werden multipliziert", "Sie werden addiert", "Nur der größte zählt", "Sie werden gemittelt"], 1, "Mehrfachverwendung → Summe der Beiträge."],
      ["Wozu `optimizer.zero_grad()`?", ["Gewichte auf 0 setzen", "Akkumulierte Gradienten zurücksetzen", "Lernrate auf 0", "Modell in Eval-Modus"], 1, "PyTorch summiert Gradienten standardmäßig auf."],
      ["$h = \\tanh(0{,}5) \\approx 0{,}462$. Was ist $\\tanh'(0{,}5)$?", ["0,462", "0,786", "0,214", "1"], 1, "1 − 0,462² ≈ 0,786."],
      ["Multiplikationsknoten $z = x \\cdot y$, Upstream 2, x = 3, y = 4. Gradient an x?", ["2", "6", "8", "12"], 2, "Upstream · y = 2 · 4 = 8."]
    ]
  },
  {
    id: "loss", title: "Cross-Entropy & Verlustfunktionen",
    summary: [
      "Ein Klassifikator sagt eine **Verteilung** $p_\\theta(y = k \\mid x)$ voraus; die harte Entscheidung ist $\\arg\\max$.",
      "0/1-Loss ist nicht differenzierbar → **Maximum-Likelihood**: Parameter, unter denen die Daten am wahrscheinlichsten sind.",
      "Max. Likelihood ⇔ Minimierung der **Negative Log-Likelihood (NLL)**.",
      "Binär (Bernoulli + Sigmoid): **BCE** $= -[y\\log p + (1-y)\\log(1-p)]$. Mehrklassig (kategorial + Softmax): **CE** $= -\\log p_t$.",
      "Informationstheorie: $H(q,p) = H(q) + D_{KL}(q\\|p)$ – CE minimieren = KL-Divergenz minimieren.",
      "Gradienten: Softmax+CE → $\\nabla_z L = p - y$; Sigmoid+BCE → $\\sigma(z) - y$.",
      "Numerische Stabilität: Softmax mit $z - \\max z$, Log-Sum-Exp, **BCEWithLogits**; `CrossEntropyLoss` bekommt **Logits** ohne Softmax.",
      "Varianten: gewichtete CE (Klassenungleichgewicht), Label Smoothing, Multi-Label = eine BCE pro Klasse."
    ],
    cards: [
      ["Maximum-Likelihood-Schätzung (MLE)", "Wähle die Parameter so, dass die Wahrscheinlichkeit (Likelihood), genau die beobachteten Daten zu erhalten, **maximal** wird."],
      ["Warum nicht direkt den 0/1-Loss minimieren?", "Nicht differenzierbar (Sprünge), nicht konvex → Gradientenabstieg nicht anwendbar. CE ist glatter, handhabbarer Ersatz."],
      ["Negative Log-Likelihood (NLL)", "$-\\sum_i \\log P_\\theta(y_i \\mid x_i)$ – Maximieren der Likelihood ⇔ Minimieren der NLL (Log macht aus Produkt eine Summe)."],
      ["Binary Cross-Entropy (BCE)", "$\\text{BCE}(y, p) = -[y \\log p + (1-y)\\log(1-p)]$ – genau die NLL des Bernoulli-Modells."],
      ["Cross-Entropy (mehrklassig)", "$L = -\\sum_k y_k \\log p_k = -\\log p_t$ für One-Hot-Label mit wahrer Klasse t."],
      ["Softmax", "$p_k = \\dfrac{e^{z_k}}{\\sum_j e^{z_j}}$ – wandelt Logits in eine Wahrscheinlichkeitsverteilung um."],
      ["Logit", "Unnormalisierter Ausgabewert des Netzes vor Sigmoid/Softmax."],
      ["Entropie", "$H(q) = -\\sum_k q_k \\log q_k$ – Maß für die Unbestimmtheit einer Verteilung."],
      ["Cross-Entropy (informationstheoretisch)", "$H(q, p) = -\\sum_k q_k \\log p_k$ – erwartete Codelänge, wenn Daten aus q mit einem für p optimierten Code kodiert werden."],
      ["KL-Divergenz", "$D_{KL}(q\\|p) = \\sum_k q_k \\log\\frac{q_k}{p_k} = H(q,p) - H(q) \\ge 0$ – „extra Bits“ durch das falsche Modell; nicht symmetrisch."],
      ["Gradient Softmax + CE", "$\\nabla_z L = p - y$"],
      ["Gradient Sigmoid + BCE", "$\\dfrac{\\partial L}{\\partial z} = \\sigma(z) - y = p - y$"],
      ["BCE-Beispiel: y = 1, p = 0,8", "$L = -\\log 0{,}8 \\approx 0{,}223$; Gradient $p - y = -0{,}2$ → z wird erhöht. Symmetrisch: y = 0, p = 0,2 → ebenfalls 0,223."],
      ["CE-Beispiel: p ≈ (0,61; 0,30; 0,09), wahre Klasse 1", "$L = -\\log 0{,}61 \\approx 0{,}49$, $\\nabla_z L = p - y \\approx (-0{,}39;\\ 0{,}30;\\ 0{,}09)$"],
      ["Warum bestraft CE überkonfidente Fehler stark?", "Bei $p_t \\to 0$ geht $-\\log p_t \\to \\infty$."],
      ["Proper Scoring Rule", "Wer seine Wahrscheinlichkeiten ehrlich angibt, erhält im Mittel den besten Score – CE/BCE erfüllen das."],
      ["Warum CE statt MSE für Klassifikation?", "MSE ignoriert die probabilistische Struktur und liefert bei Sigmoid/Softmax schwache Gradienten in der Sättigung; CE ergibt einfache, starke Gradienten p − y."],
      ["Softmax numerisch stabil", "$\\text{softmax}(z) = \\text{softmax}(z - \\max_j z_j)$ – gleiche Wahrscheinlichkeiten, aber kein Overflow von $e^{z}$."],
      ["BCE with Logits", "Kombiniert Sigmoid und Log stabil direkt auf den Logits (z. B. über $\\log(1-\\sigma(z)) = -\\text{softplus}(z)$)."],
      ["`nn.CrossEntropyLoss` in PyTorch", "Erwartet **Logits** (ohne Softmax) und Klassenindizes; Softmax + NLL sind intern stabil kombiniert."],
      ["Label Smoothing", "Ziel-Label leicht „verschmiert“ (z. B. 0,9 statt 1) – verhindert Überkonfidenz, verbessert Kalibrierung."],
      ["Multi-Label-Klassifikation", "Mehrere Klassen gleichzeitig möglich → pro Klasse eine Sigmoid-Ausgabe und **BCE**."],
      ["Accuracy vs. CE", "Accuracy ist nicht differenzierbar („spröde“); CE liefert dichte Gradienten und ist daher zum Training geeignet."]
    ],
    quiz: [
      ["Gradient von Softmax + CE nach den Logits?", ["y − p", "p − y", "p(1 − p)", "−log p"], 1, "Elegant einfach: Vorhersage minus Ziel."],
      ["BCE für y = 1, p = 0,8?", ["0,8", "0,223", "0,097", "1,609"], 1, "−ln 0,8 ≈ 0,223."],
      ["MLE ist äquivalent zu …", ["Minimierung der MSE", "Minimierung der NLL", "Maximierung der Accuracy", "Minimierung der Entropie"], 1, "Log ist monoton, Vorzeichen umdrehen → NLL minimieren."],
      ["Was bekommt `nn.CrossEntropyLoss` als Eingabe?", ["Softmax-Wahrscheinlichkeiten", "Logits", "One-Hot-Vektoren als Vorhersage", "Log-Wahrscheinlichkeiten"], 1, "Softmax nicht vorher anwenden."],
      ["Welcher Loss für Multi-Label?", ["CE mit Softmax", "BCE je Klasse", "MSE", "Hinge"], 1, "Klassen sind unabhängig, mehrere Einsen erlaubt."],
      ["Warum subtrahiert man max(z) vor Softmax?", ["Bessere Accuracy", "Vermeidet Overflow, Ergebnis gleich", "Regularisierung", "Schnellere Konvergenz"], 1, "Verschiebung kürzt sich im Bruch heraus."],
      ["CE minimieren entspricht …", ["KL(q‖p) minimieren", "Entropie maximieren", "Varianz minimieren", "Accuracy maximieren"], 0, "H(q,p) = H(q) + KL(q‖p), H(q) ist konstant."]
    ]
  },
  {
    id: "regularisierung", title: "Optimierer, Regularisierung & Normalisierung",
    summary: [
      "**Overfitting**: Trainingsfehler ↓, Validierungsfehler ↑. **Bias** = zu einfaches Modell, **Varianz** = zu empfindlich auf Trainingsdaten.",
      "Optimierer: **SGD**, **Momentum**, **Nesterov**, **AdaGrad** (Lernrate sinkt monoton), **RMSProp** (gleitendes Mittel der Quadrate), **Adam** (Momentum + RMSProp, Bias-Korrektur).",
      "**LR-Schedules**: Step/Exponential Decay, Cosine Annealing, OneCycle, Warmup – oft wichtiger als die Wahl des Optimierers.",
      "**Weight Decay / L2**: $L' = L + \\lambda\\|\\theta\\|^2$ → Gewichte schrumpfen. **AdamW** entkoppelt den Decay vom adaptiven Update; Bias & Norm-Parameter ausnehmen.",
      "**Early Stopping**: Abbruch nach *patience* Epochen ohne Verbesserung > *min_delta*, bestes Modell wiederherstellen.",
      "**Dropout** (Rate p, typ. 0,1–0,5): Neuronen zufällig abschalten, verhindert Ko-Adaptation, wirkt wie Ensemble; in Inferenz aus. Varianten: DropConnect, SpatialDropout, Stochastic Depth.",
      "**BatchNorm**: pro Feature über den Batch normieren, dann $\\gamma\\hat x + \\beta$; Inferenz mit **Running Stats**. **LayerNorm**: pro Beispiel über die Features – batch-unabhängig (Transformer/RNN).",
      "GroupNorm (Kanalgruppen), InstanceNorm (pro Beispiel & Kanal, Style Transfer)."
    ],
    cards: [
      ["Overfitting", "Modell lernt Trainingsdaten (inkl. Rauschen) zu genau: Trainingsverlust sinkt, Validierungsverlust steigt wieder."],
      ["Bias (Bias-Varianz)", "Systematischer Fehler eines zu einfachen Modells, das die Struktur der Daten nicht erfassen kann (Underfitting)."],
      ["Varianz (Bias-Varianz)", "Fehler durch zu starke Empfindlichkeit auf die konkreten Trainingsdaten – schlechte Generalisierung (Overfitting)."],
      ["Regularisierung", "Maßnahmen, die die effektive Modellkomplexität begrenzen bzw. die Optimierung stabilisieren, um die **Generalisierung** zu verbessern."],
      ["SGD-Update", "$\\theta_{t+1} = \\theta_t - \\eta\\, g_t$ mit Mini-Batch-Gradient $g_t$."],
      ["Momentum (V4-Notation)", "$v_{t+1} = \\mu v_t + g_t$, $\\theta_{t+1} = \\theta_t - \\eta v_{t+1}$ – glättet Rauschen, beschleunigt entlang Tälern."],
      ["AdaGrad", "$G_t = G_{t-1} + g_t^2$, $\\theta_{t+1} = \\theta_t - \\eta\\, g_t / (\\sqrt{G_t} + \\epsilon)$ – häufige Parameter stark gebremst, Lernrate sinkt **monoton** (oft zu stark)."],
      ["RMSProp", "$E[g^2]_t = \\rho E[g^2]_{t-1} + (1-\\rho) g_t^2$, Update $\\eta\\, g_t/(\\sqrt{E[g^2]_t}+\\epsilon)$ – gleitendes statt kumulatives Mittel, kein zu starkes Absinken."],
      ["Adam (Kurzform)", "Kombination aus Momentum (1. Moment) und RMSProp (2. Moment) mit Bias-Korrektur; Defaults β₁ = 0,9, β₂ = 0,999, ε = 10⁻⁸, η ≈ 3·10⁻⁴."],
      ["Learning-Rate-Warmup", "Mit kleiner Lernrate starten und schrittweise erhöhen → stabiler Trainingsbeginn (große frühe Updates vermeiden)."],
      ["Cosine Annealing", "Lernrate fällt gemäß Kosinuskurve, optional mit Restarts."],
      ["OneCycle Policy", "Lernrate steigt zunächst (Warmup) und fällt dann stark ab."],
      ["Weight Decay / L2-Regularisierung", "$L'(\\theta) = L(\\theta) + \\lambda\\|\\theta\\|_2^2$, Gradient $\\nabla L + 2\\lambda\\theta$ – zieht Gewichte Richtung 0, verhindert große Gewichte."],
      ["AdamW", "Weight Decay als **separater** Schritt $\\theta \\leftarrow \\theta - \\eta\\lambda\\theta$ statt über den Gradienten (der bei Adam adaptiv skaliert würde) → bessere Generalisierung."],
      ["Welche Parameter vom Weight Decay ausnehmen?", "Bias und Normalisierungsparameter (γ, β von BN/LN)."],
      ["Early Stopping", "Training beenden, wenn sich die Validierungsmetrik *patience* Epochen lang nicht um mehr als *min_delta* verbessert; bestes gespeichertes Modell wiederherstellen. Implizite Regularisierung, spart Zeit."],
      ["Dropout", "Während des Trainings werden Neuronen mit Wahrscheinlichkeit p zufällig deaktiviert; verhindert Ko-Adaptation, wirkt wie Mittelung vieler Teilnetze. Inferenz: alle aktiv, passend skaliert (automatisch)."],
      ["Keep-Probability", "$q = 1 - p$ – Wahrscheinlichkeit, dass ein Neuron aktiv bleibt; Inverted Dropout skaliert im Training mit 1/q."],
      ["Wo Dropout platzieren?", "Nach der Aktivierung (z. B. ReLU), nicht vor BatchNorm. Typisch p ∈ [0,1; 0,5] in MLPs."],
      ["DropConnect", "Statt Neuronenausgaben werden zufällig **Gewichte** auf 0 gesetzt."],
      ["SpatialDropout", "Ganze **Feature-Maps** werden abgeschaltet (CNNs), da Nachbarpixel korreliert sind."],
      ["Stochastic Depth", "Ganze Residual-Blöcke werden im Training zufällig übersprungen; Residuum mit 1/p_keep reskaliert. In Inferenz volle Tiefe."],
      ["Batch Normalization – Rezept", "1. $\\mu_B$, $\\sigma_B^2$ pro Feature über den Mini-Batch 2. $\\hat x = \\frac{x-\\mu_B}{\\sqrt{\\sigma_B^2+\\epsilon}}$ 3. $y = \\gamma\\hat x + \\beta$ (lernbar)."],
      ["BatchNorm: Training vs. Inferenz", "Training: Batch-Statistiken (bringt Rauschen → leicht regularisierend). Inferenz: gleitende **Running Mean/Var** → deterministisch, batch-unabhängig. `model.eval()` nicht vergessen!"],
      ["Warum hilft BatchNorm?", "Besser konditioniertes Optimierungsproblem, größere Lernraten, robuster gegen ungünstige Initialisierung, leichte Regularisierung."],
      ["Layer Normalization", "Normiert **pro Beispiel über die Features** (gleiche Formel wie BN); batch-unabhängig, keine Running Stats, kein Inferenz-Wechsel – Standard in Transformern/RNNs."],
      ["BatchNorm vs. LayerNorm: Achsen", "BN: pro Feature über die Beispiele (Achse 0). LN: pro Beispiel über die Features (Achse 1)."],
      ["GroupNorm / InstanceNorm", "GroupNorm: Kanäle in G Gruppen normieren (batch-unabhängig; G = 1 → LN, G = C → InstanceNorm). InstanceNorm: pro Beispiel und Kanal über die Raumachsen (Style Transfer)."],
      ["Pre-LN-Transformer-Block", "LN → Multi-Head Attention → Dropout → Residual-Add → LN → FFN → Dropout → Residual-Add. Stabilisiert tiefe Netze."]
    ],
    quiz: [
      ["Training-Loss ↓, Validierungs-Loss ↑ – Diagnose?", ["Underfitting", "Overfitting", "Lernrate zu klein", "Bug in Daten"], 1, "Klassisches Overfitting-Muster."],
      ["Was unterscheidet AdamW von Adam mit L2?", ["Kein Momentum", "Weight Decay entkoppelt vom adaptiven Update", "Keine Bias-Korrektur", "Größere Lernrate"], 1, "θ ← θ − ηλθ als eigener Schritt."],
      ["Welcher Optimierer lässt die Lernrate monoton sinken?", ["RMSProp", "AdaGrad", "Adam", "SGD"], 1, "Kumulative Summe der Gradientenquadrate wächst immer."],
      ["Worüber normiert LayerNorm?", ["Über den Batch pro Feature", "Über die Features pro Beispiel", "Über Zeit", "Über Kanäle pro Pixel"], 1, "Daher batch-unabhängig."],
      ["Was nutzt BatchNorm in der Inferenz?", ["Aktuelle Batch-Statistik", "Running Mean/Var aus dem Training", "Gar keine Normalisierung", "LayerNorm"], 1, "Deterministisch und batch-unabhängig."],
      ["Dropout-Rate p = 0,3 bedeutet …", ["30 % der Neuronen bleiben aktiv", "30 % werden im Training deaktiviert", "30 % in der Inferenz deaktiviert", "Gewichte × 0,3"], 1, "Keep-Probability 0,7."],
      ["Early Stopping: was passiert nach dem Abbruch?", ["Letztes Modell wird genutzt", "Bestes gespeichertes Modell wird geladen", "Training startet neu", "Testdaten werden genutzt"], 1, "Wiederherstellen des besten Validierungsstands."],
      ["Welcher Faktor hat laut Vorlesung oft größeren Einfluss als die Optimizerwahl?", ["Batch-Größe 1", "Gut gewählter LR-Schedule", "Anzahl GPUs", "Seed"], 1, "Praxis-Hinweis aus V4."]
    ]
  },
  {
    id: "cnn", title: "Convolutional Neural Networks",
    summary: [
      "Fully-Connected auf Bildern: riesige Parameterzahl (Pixel × Neuronen), Fluch der Dimensionalität, ignoriert lokale Struktur.",
      "CNNs nutzen **lokale Konnektivität** und **Gewichtsteilung**: kleine lernbare Filter (z. B. 3×3) werden über das ganze Bild geschoben → Feature-Maps.",
      "Conv2d berechnet eine **Kreuzkorrelation** (Kernel nicht gespiegelt), vergleichbar mit einem FIR-Filter.",
      "Ausgabegröße je Achse: $\\left\\lfloor\\frac{N + 2P - F}{S}\\right\\rfloor + 1$ (mit Dilation: $D(F-1)+1$ statt F).",
      "Parameter je Filter: $F \\cdot F \\cdot C_{in} + 1$; gesamt $C_{out}(F^2 C_{in}/g + 1)$.",
      "Typischer Block: **Conv → (BatchNorm) → ReLU → Pooling**. Max-Pooling 2×2/Stride 2 halbiert H und W, Kanäle bleiben.",
      "PyTorch-Tensorform **(B, C, H, W)**; Klassifikationskopf: Flatten/Global Pooling → Linear → K Logits."
    ],
    cards: [
      ["Problem Fully-Connected bei Bildern", "Jedes Pixel ist mit jedem Neuron verbunden → riesige Gewichtsanzahl, große Kapazität, Daten reichen nicht; lokale Nachbarschaft wird ignoriert."],
      ["Gewichtsteilung (Weight Sharing)", "Derselbe Filter wird an allen Bildpositionen angewendet → Parameterzahl hängt von Kernel und Kanälen ab, **nicht** von der Bildgröße; Merkmal wird überall erkannt."],
      ["Convolutional Layer", "Satz lernbarer Filter kleiner Ausdehnung, die über das Bild geschoben werden und an jeder Stelle das Skalarprodukt mit dem Bildausschnitt berechnen."],
      ["Feature-Map", "Ausgabe eines Filters über das ganze Bild; mehrere Filter → gestapeltes Feature-Volume (z. B. 24×24×6)."],
      ["Kreuzkorrelation vs. Faltung", "Conv2d in PyTorch berechnet eine Kreuzkorrelation – der Kernel wird verschoben, aber **nicht gespiegelt**."],
      ["Ausgabegröße eines Conv-Layers", "$O = \\left\\lfloor \\dfrac{N + 2P - F}{S} \\right\\rfloor + 1$ (N Eingabe, P Padding, F Filter, S Stride)"],
      ["N = 28, P = 2, F = 5, S = 1 → O = ?", "$(28 + 4 - 5)/1 + 1 = 28$ – „same“-Padding erhält die Größe."],
      ["N = 28, P = 0, F = 5, S = 1 → O = ?", "$(28 - 5)/1 + 1 = 24$"],
      ["N = 28, P = 1, F = 3, S = 2 → O = ?", "$\\lfloor(28 + 2 - 3)/2\\rfloor + 1 = 13 + 1 = 14$"],
      ["Parameter eines 5×5-Filters auf RGB-Eingabe", "$5 \\cdot 5 \\cdot 3 + 1 = 76$ (inkl. Bias)"],
      ["Parameter: Conv 3 → 16 Kanäle, 3×3", "$16 \\cdot (3 \\cdot 3 \\cdot 3 + 1) = 448$"],
      ["Padding", "Rand mit (meist) Nullen auffüllen, um die räumliche Größe zu steuern und Randpixel zu berücksichtigen."],
      ["Stride", "Schrittweite des Filters; Stride 2 halbiert etwa die Auflösung."],
      ["Pooling – Ziele", "Räumliche Dimension reduzieren, Rechenaufwand senken, **Invarianz** gegen kleine Verschiebungen fördern. Alternative: Conv mit Stride > 1."],
      ["Max-Pooling 2×2, Stride 2", "Maximum pro 2×2-Fenster; halbiert H und W, Kanalzahl bleibt; genaue Position des Maximums geht verloren."],
      ["`nn.Conv2d`-Parameter", "`in_channels`, `out_channels` (Anzahl Filter), `kernel_size`, `stride` (default 1), `padding` (default 0)."],
      ["Tensorform in PyTorch", "(B, C, H, W) = Batch, Kanäle, Höhe, Breite."],
      ["Klassifikationskopf", "Für K Klassen: K Logits pro Bild, Klassenindex als Ziel, `CrossEntropyLoss` ohne vorgeschaltetes Softmax."],
      ["Rezeptives Feld", "Bereich der Eingabe, der einen Ausgabewert beeinflusst; wächst mit Tiefe, Kernelgröße und Stride."]
    ],
    quiz: [
      ["Ausgabegröße: N = 32, F = 3, P = 1, S = 1?", ["30", "31", "32", "34"], 2, "(32 + 2 − 3)/1 + 1 = 32."],
      ["Ausgabegröße: N = 28, F = 3, P = 1, S = 2?", ["13", "14", "15", "28"], 1, "⌊27/2⌋ + 1 = 14."],
      ["Parameter: Conv 3 → 16, Kernel 3×3, mit Bias?", ["432", "448", "144", "160"], 1, "16 · (27 + 1)."],
      ["Was ändert Max-Pooling 2×2/S2 an (B, 64, 32, 32)?", ["(B, 32, 32, 32)", "(B, 64, 16, 16)", "(B, 64, 31, 31)", "(B, 128, 16, 16)"], 1, "H, W halbiert, Kanäle bleiben."],
      ["Warum brauchen CNNs weniger Parameter als FC-Netze auf Bildern?", ["Kleinere Bilder", "Gewichtsteilung und lokale Filter", "Kein Bias", "Pooling"], 1, "Filter werden über alle Positionen geteilt."],
      ["Was berechnet `nn.Conv2d` mathematisch?", ["Faltung mit gespiegeltem Kernel", "Kreuzkorrelation", "Fourier-Transformation", "Matrixinverse"], 1, "Kein Spiegeln des Kernels."]
    ]
  },
  {
    id: "cnnarch", title: "CNN-Architekturen & Objekterkennung",
    summary: [
      "**AlexNet** (2012): 5 Conv + 3 FC, ReLU, zwei GPUs, Datenaugmentation, Dropout; erster Filter 11×11, Stride 4. Top-5-Fehler 15,3 % (Ensemble).",
      "**VGG16**: viele kleine 3×3-Filter hintereinander statt großer Filter (13 Conv + 3 FC); Pooling halbiert die Auflösung.",
      "**ResNet**: **Skip-Verbindungen** $y = x + F(x)$ → Gradient fließt direkt, sehr tiefe Netze trainierbar.",
      "**Objektdetektion**: **Faster R-CNN** (zweistufig: Regionen vorschlagen, dann klassifizieren) vs. **YOLO** (einstufig: Boxen direkt aus Merkmalskarten, danach NMS).",
      "Bewertung: TP/FP/FN, **Precision** = TP/(TP+FP), **Recall** = TP/(TP+FN), **IoU** = Schnitt/Vereinigung, mAP.",
      "Segmentierung: Merkmale zurück auf Pixel abbilden (Upsampling/Decoder) → Logits pro Pixel."
    ],
    cards: [
      ["AlexNet – erster Block", "Eingabe (B, 3, 227, 227), 96 Filter 11×11, S = 4, P = 0 → $\\lfloor(227-11)/4\\rfloor+1 = 55$ → (B, 96, 55, 55); MaxPool 3×3/S2 → 27×27."],
      ["Was machte AlexNet trainierbar?", "ReLU, Training auf zwei GPUs, Datenaugmentation und Dropout in den großen FC-Schichten."],
      ["VGG-Entwurfsidee", "Mehrere kleine 3×3-Filter statt eines großen: gleiches rezeptives Feld (zwei 3×3 ≈ ein 5×5), weniger Parameter, mehr Nichtlinearitäten."],
      ["Residual-/Skip-Verbindung (ResNet)", "$y = x + F(x)$ – der Block lernt nur die Abweichung (Residuum); der Identitätspfad lässt Gradienten ungehindert zurückfließen → sehr tiefe Netze."],
      ["Faster R-CNN", "Zweistufiger Detektor: Region Proposal Network schlägt Regionen vor, dann werden für jede Region Klasse und Box bestimmt."],
      ["YOLO", "Einstufiger Detektor: Merkmalskarten mehrerer Auflösungen liefern direkt Klassenwerte und Boxen; überlappende Vorhersagen werden per NMS gefiltert. Meist schneller."],
      ["Non-Maximum Suppression (NMS)", "Entfernt stark überlappende Boxen desselben Objekts und behält die mit dem höchsten Score."],
      ["True Positive (Detektion)", "Richtige Klasse, ausreichend überlappende Box (IoU ≥ Schwelle), noch nicht zugeordnete Referenz."],
      ["False Positive / False Negative (Detektion)", "FP: Vorhersage ohne gültigen Treffer (z. B. zweite Box für dasselbe Objekt). FN: Referenzobjekt ohne Treffer."],
      ["Precision", "$\\frac{TP}{TP + FP}$ – Anteil der Vorhersagen, die stimmen."],
      ["Recall", "$\\frac{TP}{TP + FN}$ – Anteil der echten Objekte, die gefunden wurden."],
      ["Beispiel: 3 Fahrzeuge, 4 Vorhersagen, 2 Treffer", "Precision = 2/4 = 0,5, Recall = 2/3 ≈ 0,67."],
      ["Intersection over Union (IoU)", "$\\text{IoU} = \\frac{|B \\cap G|}{|B \\cup G|}$. Beispiel: zwei Boxen à 100, Schnitt 80 → 80/120 ≈ 0,67 (reicht für Schwelle 0,5, nicht für 0,75)."],
      ["Warum verlieren grobe Merkmalskarten kleine Objekte?", "Großer Gesamt-Stride → benachbarte Positionen der Karte liegen im Bild weit auseinander; kleine Objekte fallen durchs Raster."],
      ["Semantische Segmentierung – Ausgabeform", "Klasse **pro Pixel**: Logits der Form (B, K, H, W), Ziel (B, H, W) mit Klassenindizes."]
    ],
    quiz: [
      ["Zwei Boxen à 100 Fläche, Schnitt 50. IoU = ?", ["0,5", "0,33", "0,25", "0,67"], 1, "50 / (200 − 50) = 1/3."],
      ["Was ist der Kern von ResNet?", ["11×11-Filter", "Skip-Verbindungen y = x + F(x)", "Zwei GPUs", "Keine Aktivierung"], 1, "Ermöglicht sehr tiefe Netze."],
      ["Welcher Detektor ist zweistufig?", ["YOLOv8", "Faster R-CNN", "SSD", "VGG16"], 1, "Erst Regionen, dann Klassifikation."],
      ["5 Vorhersagen, 3 korrekt, 4 echte Objekte. Recall = ?", ["3/5", "3/4", "4/5", "1"], 1, "TP/(TP + FN) = 3/4."],
      ["AlexNet: (227 − 11)/4 + 1 = ?", ["54", "55", "56", "57"], 1, "216/4 + 1 = 55."]
    ]
  },
  {
    id: "rnn", title: "Rekurrente Netze (RNN, LSTM, GRU)",
    summary: [
      "Sequenzielle Daten (Sensorik, Sprache): Reihenfolge und Kontext zählen – MLPs/CNNs haben kein **Gedächtnis** über die Zeit.",
      "Simple RNN: $h_t = \\tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h)$, Ausgabe $y_t = W_{hy} h_t$; Gewichte über alle Zeitschritte geteilt.",
      "Training mit **Backpropagation Through Time (BPTT)**: RNN über die Zeit entfalten, Gradienten rückwärts durch alle Zeitschritte.",
      "Lange Sequenzen → **Vanishing/Exploding Gradients** (wiederholte Multiplikation mit $W_{hh}$) → langfristige Abhängigkeiten gehen verloren.",
      "**LSTM**: Zellzustand $c_t$ + Forget-, Input-, Output-Gate → additiver Informationsfluss, langes Gedächtnis.",
      "**GRU**: vereinfachtes LSTM mit Update- und Reset-Gate, weniger Parameter.",
      "Vorbereitung von Sensordaten: Normalisierung (Min-Max), **Windowing** (gleitende Fenster), optional Fourier-Merkmale. Anwendung: Anomalie-Erkennung, Predictive Maintenance."
    ],
    cards: [
      ["Warum RNNs statt MLP für Sequenzen?", "Ein MLP behandelt Eingaben unabhängig und ignoriert die Reihenfolge → Kontextverlust. RNNs tragen über den versteckten Zustand ein „Gedächtnis“ durch die Zeit."],
      ["Simple-RNN-Gleichung", "$h_t = \\tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h)$"],
      ["Versteckter Zustand $h_t$", "Zusammenfassung der bisherigen Sequenz bis Zeitpunkt t („Gedächtnis“)."],
      ["Backpropagation Through Time (BPTT)", "RNN zu einem langen Feedforward-Netz über alle Zeitschritte entfalten und Gradienten rückwärts durch die Zeit propagieren."],
      ["Warum leiden RNNs besonders unter Vanishing Gradients?", "Der Gradient enthält das Produkt vieler Faktoren $W_{hh}^\\top \\cdot \\tanh'$ über alle Zeitschritte → schrumpft (oder explodiert) exponentiell."],
      ["Truncated BPTT / Gradient Clipping", "Gradienten nur über begrenzte Zeitfenster zurückführen bzw. die Gradientennorm begrenzen (gegen Exploding)."],
      ["LSTM – Grundidee", "Separater **Zellzustand** $c_t$, der über Gates additiv aktualisiert wird → Gradienten können über lange Zeiträume fließen."],
      ["LSTM – Forget Gate", "$f_t = \\sigma(W_f[h_{t-1}, x_t] + b_f)$ – entscheidet, welcher Teil des alten Zellzustands vergessen wird."],
      ["LSTM – Input Gate & Kandidat", "$i_t = \\sigma(\\dots)$, $\\tilde c_t = \\tanh(\\dots)$ – welche neue Information gespeichert wird."],
      ["LSTM – Zellupdate", "$c_t = f_t \\odot c_{t-1} + i_t \\odot \\tilde c_t$"],
      ["LSTM – Output Gate", "$o_t = \\sigma(\\dots)$, $h_t = o_t \\odot \\tanh(c_t)$"],
      ["GRU", "Gated Recurrent Unit mit **Update-Gate** (wie viel vom alten Zustand bleibt) und **Reset-Gate** (wie viel Vergangenheit in den Kandidaten eingeht); kein separater Zellzustand, weniger Parameter als LSTM."],
      ["Windowing", "Sequenz in gleitende Fenster fester Länge (z. B. 50 Zeitschritte) zerlegen, um Kontext für Vorhersagen bereitzustellen."],
      ["Min-Max-Scaling", "$x' = \\frac{x - x_{min}}{x_{max} - x_{min}}$ → Werte in [0, 1]."],
      ["Anwendungsbeispiel Waschmaschine", "ACC/Gyro-Zeitreihen; RNN sagt den nächsten Vektor voraus; große Vorhersagefehler deuten auf Anomalien (z. B. Lagerschaden)."],
      ["Herausforderungen realer Sensordaten", "Lange Sequenzen (Vergessen), Rauschen, Drift/Lastwechsel → regelmäßiges Nachtrainieren."]
    ],
    quiz: [
      ["Welches Training nutzen RNNs?", ["Standard-Backprop ohne Zeit", "Backpropagation Through Time", "Kein Gradientenverfahren", "Nur Adam"], 1, "Entfalten über die Zeit."],
      ["Wozu dient das Forget-Gate im LSTM?", ["Neue Eingabe speichern", "Teile des alten Zellzustands verwerfen", "Ausgabe skalieren", "Lernrate anpassen"], 1, "$c_t = f_t \\odot c_{t-1} + \\dots$"],
      ["Warum vergisst ein Simple RNN lange Kontexte?", ["Zu wenige Parameter", "Vanishing Gradients über viele Zeitschritte", "Kein Bias", "Falsche Aktivierung am Ausgang"], 1, "Produkt vieler Faktoren < 1."],
      ["Welche Gates hat eine GRU?", ["Forget, Input, Output", "Update, Reset", "Nur Output", "Attention"], 1, "Vereinfachte LSTM-Variante."],
      ["Aktivierung im Simple RNN laut Formel?", ["ReLU", "Sigmoid", "tanh", "Softmax"], 2, "$h_t = \\tanh(\\dots)$."]
    ]
  },
  {
    id: "nlp", title: "NLP, Embeddings & Transformer",
    summary: [
      "NLP: Sprache ist **mehrdeutig** (Bank), **variabel**, **kontextabhängig**, voller Idiome → numerische Repräsentationen nötig.",
      "**Tokenizer** zerlegt Text in Tokens (Wort, Wortteil, Satzzeichen, Bytes) → **Token-IDs** → **Embedding-Matrix** liefert dichte Vektoren.",
      "**One-Hot**: Dimension = Vokabulargröße V, alle Vektoren orthogonal mit Abstand √2 → keine semantische Ähnlichkeit. One-Hot × Embedding-Matrix = Zeilenzugriff.",
      "**Distributionelle Hypothese** (Firth): Wörter sind durch ihre Kontexte charakterisiert → Kookkurrenz-Zählmatrix mit Fensterradius.",
      "Statische Embeddings: **Word2Vec, GloVe, fastText**; Ähnlichkeit z. B. per Kosinus; Analogien wie Berlin − Deutschland + Russland ≈ Moskau (empirisch, nicht exakt).",
      "**Transformer** (2017): verarbeitet Beziehungen per **Attention**; Encoder–Decoder, Encoder-only (BERT), Decoder-only (GPT). Positionsinformation über **Positional Encodings**.",
      "Self-Attention: $\\text{Attention}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$; kontextabhängige Repräsentationen.",
      "**BERT**-Pretraining: 15 % der Tokens maskieren und vorhersagen (bidirektionaler Kontext), danach Fine-Tuning."
    ],
    cards: [
      ["Natural Language Processing (NLP)", "Computergestützte Analyse, Verarbeitung und Erzeugung menschlicher Sprache – Schnittstelle von Informatik, Linguistik und KI."],
      ["Herausforderungen natürlicher Sprache", "Ambiguität (Bank), Variabilität (viele Formulierungen), Kontextabhängigkeit, Umgangssprache/Idiome („nicht mein Bier“)."],
      ["Tokenizer", "Zerlegt Text in Tokens (Wörter, Wortteile, Satzzeichen, Bytefolgen) und ordnet ihnen IDs aus dem Vokabular zu."],
      ["Token-ID vs. Embedding", "Token-ID: diskreter Index im Vokabular. Embedding: gelernter, dichter Vektor für diesen Eintrag (z. B. 1024 Dimensionen)."],
      ["One-Hot-Repräsentation", "Vektor der Länge V mit einer 1. Alle verschiedenen One-Hot-Vektoren sind orthogonal und haben L2-Abstand √2 → keine Ähnlichkeitsinformation."],
      ["One-Hot × Embedding-Matrix", "Entspricht einem **Zeilenzugriff** – daher reicht praktisch die Token-ID."],
      ["Distributionelle Hypothese", "Wörter lassen sich durch ihre typischen sprachlichen Umgebungen charakterisieren; ähnliche Kontexte → ähnliche Verwendung (nach J. R. Firth)."],
      ["Kookkurrenzmatrix", "Zählt, wie oft Kontextwörter innerhalb eines Fensters (Radius r) um ein Zielwort auftreten; Zeilen = Zählvektoren der Dimension V."],
      ["Fensterradius 1 bei „die Katze jagt die Maus“", "Paare: (die,Katze), (Katze,die), (Katze,jagt), (jagt,Katze), (jagt,die), (die,jagt), (die,Maus), (Maus,die) – 8 gerichtete Paare."],
      ["Word2Vec / GloVe / fastText", "Klassische Verfahren, die **statische** Wortvektoren aus Textkorpora lernen (fastText nutzt zusätzlich Wortteile/n-Gramme)."],
      ["Statische vs. kontextabhängige Embeddings", "Statisch: ein Vektor pro Wort, egal in welchem Kontext („Bank“). Kontextabhängig: in Transformer-Schichten je nach Satz unterschiedlich."],
      ["Kosinus-Ähnlichkeit", "$\\cos\\theta = \\dfrac{a \\cdot b}{\\|a\\|\\|b\\|}$ – Ähnlichkeit zweier Vektoren unabhängig von ihrer Länge."],
      ["Wortanalogien im Embedding-Raum", "V(Berlin) − V(Deutschland) + V(Russland) ≈ V(Moskau) – empirische Analogie, keine exakte Gleichung; hängt von Modell und Maß ab."],
      ["t-SNE-Visualisierung", "Zeigt vor allem **lokale** Nachbarschaften; globale Abstände und Clustergrößen sind nicht direkt interpretierbar."],
      ["Transformer", "Neuronale Architektur, die Repräsentationen mithilfe von **Attention** verarbeitet (2017, ursprünglich maschinelle Übersetzung, Encoder–Decoder)."],
      ["Encoder-only / Decoder-only / Encoder–Decoder", "Encoder-only (z. B. BERT): Verstehen/Klassifikation. Decoder-only (z. B. GPT): Text erzeugen. Encoder–Decoder: Übersetzung, Seq2Seq."],
      ["Self-Attention", "Jedes Token berechnet Query, Key, Value; Gewichte $\\text{softmax}(QK^\\top/\\sqrt{d_k})$ bestimmen, wie stark andere Tokens in seine neue Repräsentation einfließen."],
      ["Warum $\\sqrt{d_k}$ in der Attention?", "Skaliert die Skalarprodukte, damit Softmax bei großer Dimension nicht sättigt (stabilere Gradienten)."],
      ["Positional Encoding", "Attention ist reihenfolgeunabhängig → Positionsinformation wird über (sinusförmige oder gelernte) Positionsvektoren hinzugefügt."],
      ["Multi-Head Attention", "Mehrere Attention-Köpfe parallel mit eigenen Projektionen → verschiedene Beziehungsarten gleichzeitig erfassen."],
      ["BERT-Pretraining (Masked Language Modeling)", "Zufällig ~15 % der Tokens durch [MASK] ersetzen und vorhersagen – „Fake Task“, lernt bidirektionalen Kontext; danach Fine-Tuning mit wenig Daten."]
    ],
    quiz: [
      ["Welchen L2-Abstand haben zwei verschiedene One-Hot-Vektoren?", ["0", "1", "√2", "V"], 2, "Zwei verschiedene Einsen: √(1² + 1²)."],
      ["Was entspricht One-Hot × Embedding-Matrix?", ["Matrixinverse", "Zeilenzugriff", "Softmax", "Transposition"], 1, "Es wird genau eine Zeile ausgewählt."],
      ["Wie lautet die distributionelle Hypothese sinngemäß?", ["Wörter sind unabhängig", "Wörter werden durch ihre Kontexte charakterisiert", "Häufige Wörter sind wichtig", "Grammatik bestimmt Bedeutung"], 1, "Nach J. R. Firth."],
      ["Welches Modell ist Encoder-only?", ["GPT", "BERT", "Original-Transformer", "LSTM"], 1, "BERT nutzt nur den Encoder."],
      ["Wozu Positional Encodings?", ["Normalisierung", "Reihenfolgeinformation hinzufügen", "Tokens maskieren", "Vokabular verkleinern"], 1, "Attention selbst kennt keine Reihenfolge."],
      ["Was lernt BERT im Pretraining?", ["Übersetzen", "Maskierte Tokens vorhersagen", "Bilder klassifizieren", "Nächstes Bild"], 1, "Masked Language Modeling."]
    ]
  },
  {
    id: "autoencoder", title: "Autoencoder & Representation Learning",
    summary: [
      "**Representation Learning**: automatisch nützliche, oft niedrigdimensionale Merkmale aus Daten lernen (statt Feature Engineering).",
      "Herausforderungen: Fluch der Dimensionalität, Nichtlinearität, Generalisierung, fehlende Labels (unüberwacht).",
      "**Autoencoder**: Encoder $x \\to z$ (Bottleneck), Decoder $z \\to \\hat x$; minimiert den Rekonstruktionsfehler (z. B. MSE).",
      "Undercomplete (dim z < dim x) erzwingt Kompression; overcomplete braucht Regularisierung, sonst Identität.",
      "PCA = linear, Autoencoder = **nichtlineare** Dimensionsreduktion.",
      "**Denoising AE**: verrauschte Eingabe → saubere Rekonstruktion (robuste Merkmale). **Sparse AE**: L1 oder KL zu kleiner Zielaktivierung ρ. **VAE**: latente Verteilung (μ, σ²), Loss = Rekonstruktion + KL → generativ.",
      "Anwendungen: Kompression/Visualisierung, **Anomalie-Erkennung** (hoher Rekonstruktionsfehler), Bildgenerierung, Denoising, Feature-Extraktion für Klassifikatoren."
    ],
    cards: [
      ["Representation Learning (Feature Learning)", "Teilbereich des ML zur automatischen Extraktion nützlicher Merkmale aus Daten – ohne manuelles Feature Engineering."],
      ["Autoencoder", "Neuronales Netz, das Eingaben über einen Engpass (latenter Vektor z) komprimiert (Encoder) und wieder rekonstruiert (Decoder)."],
      ["Ziel eines Autoencoders", "Minimierung des Rekonstruktionsfehlers, z. B. $\\|x - \\hat x\\|^2$ – die latente Repräsentation muss das Wesentliche enthalten."],
      ["Bottleneck / latenter Raum", "Niedrigdimensionale Zwischenrepräsentation z zwischen Encoder und Decoder."],
      ["Undercomplete vs. overcomplete", "Undercomplete: dim(z) < dim(x) → echte Kompression. Overcomplete: dim(z) ≥ dim(x) → braucht Regularisierung (Sparse, Denoising), sonst lernt das Netz die Identität."],
      ["PCA vs. Autoencoder", "PCA: lineare Dimensionsreduktion. Autoencoder mit nichtlinearen Aktivierungen: **nichtlinear** (ein linearer AE mit MSE entspricht im Wesentlichen PCA)."],
      ["Denoising Autoencoder", "Eingabe wird verrauscht ($\\tilde x = x + \\epsilon$ oder Maskierung), Ziel ist das saubere x: $\\|x - g(f(\\tilde x))\\|$ → robuste, invariante Merkmale."],
      ["Sparse Autoencoder", "Erzwingt, dass nur wenige latente Neuronen aktiv sind: $L = L_{rek} + \\lambda\\sum|z_i|$ oder KL-Divergenz zu kleiner Zielaktivierung ρ (z. B. 0,05) → interpretierbare Merkmale."],
      ["KL-Divergenz (V9)", "$KL(P\\|Q) = \\sum_i P(i) \\log\\frac{P(i)}{Q(i)}$ – „Abstand“ zweier Verteilungen; extra Bits, wenn man mit Q statt P kodiert."],
      ["Variational Autoencoder (VAE)", "Encoder liefert Verteilung $q(z|x)$ (μ, σ²), Decoder erzeugt aus Samples von z. Loss = Rekonstruktion + KL zur Standardnormalverteilung → neue Daten durch Sampling generierbar."],
      ["Anomalie-Erkennung mit Autoencodern", "Auf Normaldaten trainieren; ungewöhnliche Eingaben werden schlecht rekonstruiert → **hoher Rekonstruktionsfehler** signalisiert Ausreißer (Fraud, Industrie-Monitoring)."],
      ["Anwendungen von Autoencodern", "Kompression/Visualisierung, Anomalie-Erkennung, Bildgenerierung (VAE), Rauschentfernung (z. B. medizinische Bilder), Feature-Extraktion/Transfer Learning, Empfehlungssysteme."],
      ["Fluch der Dimensionalität", "In hohen Dimensionen werden Daten dünn verteilt (Sparsity), Volumen wächst exponentiell, Rechenaufwand steigt → mehr Daten nötig."]
    ],
    quiz: [
      ["Was minimiert ein Autoencoder?", ["Klassifikationsfehler", "Rekonstruktionsfehler", "KL zu Labels", "Anzahl Parameter"], 1, "Eingabe soll aus z rekonstruiert werden."],
      ["Wie erkennt ein AE Anomalien?", ["Niedriger Loss", "Hoher Rekonstruktionsfehler", "Aktive Neuronen", "Softmax-Score"], 1, "Ungewohnte Daten werden schlecht rekonstruiert."],
      ["Was ist beim VAE zusätzlich im Loss?", ["L2 auf Gewichte", "KL-Divergenz zur Prior-Verteilung", "Cross-Entropy der Labels", "Dropout"], 1, "Regularisiert den latenten Raum."],
      ["Welcher AE bekommt verrauschte Eingaben?", ["Sparse", "Denoising", "Variational", "Undercomplete"], 1, "Ziel ist die saubere Originaleingabe."],
      ["Hauptunterschied PCA ↔ Autoencoder?", ["PCA ist überwacht", "AE kann nichtlinear reduzieren", "PCA nutzt Gradienten", "AE ist immer linear"], 1, "Nichtlineare Aktivierungen."]
    ]
  }
  ]
});
