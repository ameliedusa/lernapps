(window.MODULES ||= []).push({
  id: "sv", title: "Signalverarbeitung", short: "SV", icon: "〰️",
  colors: ["#ff9f0a", "#ff375f", "#bf5af2"],
  sub: "Prof. Tan · LTI-Systeme, Faltung, Laplace, Fourier, DFT, digitale & adaptive Filter",
  sources: "Folien SV (KIB), Übungsaufgaben A.1–A.18, Labor 1",
  chapters: [
  {
    id: "grundlagen", title: "Signale & LTI-Systeme",
    summary: [
      "**Signal**: Funktion oder Wertefolge, die Information trägt; zeit-/amplitudenkontinuierlich oder diskret, deterministisch oder **stochastisch** (alle informationstragenden Signale sind stochastisch).",
      "**System**: mathematisches Modell, das Eingangs- in Ausgangssignale umwandelt.",
      "**Linear**: Superposition $a x_1 + b x_2 \\to a y_1 + b y_2$. **Zeitinvariant**: $x(t-\\tau) \\to y(t-\\tau)$. Beides = **LTI**.",
      "Standardsignale: **Sprungfunktion** ε(t), **Rechteckimpuls**, **Dirac-Impuls** δ(t) (Fläche 1, Ableitung der Sprungfunktion).",
      "**Ausblendeigenschaft**: $\\int x(t)\\delta(t - t_0)\\,dt = x(t_0)$.",
      "Komplexe Frequenz $s = \\sigma + j\\omega$; $e^{st}$ ist **Eigenfunktion** von LTI-Systemen, $H(s)$ der Eigenwert (Übertragungsfunktion).",
      "Zeitdiskretes Signal: $x[n] = x(n T_A)$ mit Abtastintervall $T_A$."
    ],
    cards: [
      ["Signal", "Funktion oder Wertefolge, die Information repräsentiert."],
      ["Deterministisches Signal", "Für alle Zeit bekannt und beliebig reproduzierbar, z. B. Sinusfunktion."],
      ["Stochastisches Signal", "Nur über statistische Kenngrößen (Mittelwert, Varianz) beschreibbar, z. B. Sprache, Temperaturverlauf. Alle informationstragenden Signale sind stochastisch."],
      ["System (Signalverarbeitung)", "Mathematisches Modell, das ein oder mehrere Eingangssignale in ein oder mehrere Ausgangssignale umwandelt."],
      ["Linearität", "$T\\{A x_1 + B x_2\\} = A\\,T\\{x_1\\} + B\\,T\\{x_2\\}$ für beliebige Konstanten A, B (Superposition)."],
      ["Zeitinvarianz", "Eine Verschiebung des Eingangs bewirkt dieselbe Verschiebung des Ausgangs: $x(t-\\tau) \\to y(t-\\tau)$."],
      ["LTI-System", "Linear und zeitinvariant (linear time-invariant), z. B. elektrische Schaltungen, Digitalfilter. Vollständig durch die Impulsantwort beschrieben."],
      ["Sprungfunktion ε(t)", "0 für t < 0, 1 für t ≥ 0 – modelliert Einschaltvorgänge."],
      ["Dirac-Impuls δ(t)", "Grenzfall eines Rechteckimpulses mit Fläche 1 und Breite → 0; Ableitung der Sprungfunktion."],
      ["Ausblendeigenschaft des Dirac-Impulses", "$\\int_{-\\infty}^{\\infty} x(t)\\,\\delta(t-t_0)\\,dt = x(t_0)$ und $x(t)\\delta(t-t_0) = x(t_0)\\delta(t-t_0)$."],
      ["Komplexe Frequenz s", "$s = \\sigma + j\\omega$: Realteil σ beschreibt Dämpfung/Anwachsen, Imaginärteil ω die Kreisfrequenz."],
      ["Eigenfunktion eines LTI-Systems", "Eingabe, die ihre Form beim Durchlaufen nicht ändert, sondern nur skaliert wird: $e^{st} \\to H(s)\\,e^{st}$."],
      ["Kernfragen der Systemtheorie", "1. Wie reagiert ein System (Impuls-/Sprungantwort)? 2. Wie beschreibt man es (DGL, Übertragungsfunktion)? 3. Wie entwirft man es (Filterdesign)?"],
      ["Warum linearisieren?", "Um einen Arbeitspunkt herum wird der Zusammenhang als linear modelliert → die gesamte LTI-Theorie für Analyse und Synthese wird nutzbar."]
    ],
    quiz: [
      ["Was ist $\\int x(t)\\delta(t - 2)\\,dt$?", ["x(0)", "x(2)", "2", "δ(2)"], 1, "Ausblendeigenschaft."],
      ["Ein System verstärkt um 2 und addiert 1: y = 2x + 1. Ist es linear?", ["Ja", "Nein", "Nur für x > 0", "Nur zeitinvariant"], 1, "Der Offset verletzt die Superposition (x = 0 ergibt y = 1)."],
      ["Welche Funktion ist Eigenfunktion jedes LTI-Systems?", ["ε(t)", "$e^{st}$", "Rechteck", "t²"], 1, "Wird nur mit H(s) skaliert."],
      ["Ableitung der Sprungfunktion?", ["Rampe", "Dirac-Impuls", "0", "Sinus"], 1, "δ(t) = dε/dt."],
      ["Ein Sprachsignal ist …", ["deterministisch", "stochastisch", "konstant", "periodisch"], 1, "Nur statistisch beschreibbar."]
    ]
  },
  {
    id: "abtastung", title: "Abtastung & Aliasing",
    summary: [
      "Abtastrate $f_A$ [Hz], Abtastintervall $T_A = 1/f_A$, Anzahl Abtastpunkte $N = f_A \\cdot T$.",
      "**Nyquist-Shannon-Abtasttheorem**: $f_A > 2 f_{max}$ für verlustfreie Rekonstruktion.",
      "Verletzung → **Aliasing**: hohe Frequenzen erscheinen als falsche tiefe Frequenzen (auch in Bildern: Moiré).",
      "Abtastung = Multiplikation mit Impulskamm → im Spektrum **periodische Fortsetzung** im Abstand $f_A$; überlappen die Kopien, entsteht Aliasing.",
      "Praxis: $2f$ theoretisch, $4f$ für Phase, $8f$ für Darstellung/FFT, $\\ge 16f$ ideal für Filterung/Feature-Extraktion.",
      "Zu hohe Abtastrate → unnötig viel Speicher und Rechenzeit.",
      "In Python: NumPy (Arrays), SciPy (Signalverarbeitung, Filter), Matplotlib (Plots)."
    ],
    cards: [
      ["Abtastrate $f_A$", "Wie häufig ein zeitkontinuierliches Signal pro Sekunde digitalisiert wird [Hz]; $T_A = 1/f_A$."],
      ["Anzahl Abtastpunkte", "$N = f_A \\cdot T$ für eine Beobachtungsdauer T."],
      ["Nyquist-Shannon-Abtasttheorem", "Die Abtastrate muss **mehr als doppelt so hoch** sein wie die höchste Frequenz im Signal: $f_A > 2 f_{max}$."],
      ["Aliasing", "Bei Unterabtastung überlappen die periodisch fortgesetzten Spektren; hohe Frequenzen erscheinen fälschlich als tiefe."],
      ["Abtastung im Frequenzbereich", "Multiplikation mit einem Impulskamm im Zeitbereich = Faltung mit einem Impulskamm im Frequenzbereich → Spektrum wiederholt sich alle $f_A$."],
      ["Anti-Aliasing", "Vor der Abtastung mit einem Tiefpass alle Frequenzen oberhalb $f_A/2$ entfernen."],
      ["Best Practice Abtastrate für Sinus der Frequenz f", "2f theoretisch · 4f bessere Phasenerkennung · 8f gute Darstellung/FFT · ≥ 16f ideal für Filterung/ML-Features."],
      ["A.15 Ultraschall 48 kHz: Mindestabtastrate?", "$f_A > 2 \\cdot 48\\,\\text{kHz} = 96\\,\\text{kHz}$."],
      ["A.15 Reichweite 4 m, Schall 340 m/s, $f_A$ = 240 kHz: Abtastpunkte?", "Laufzeit hin und zurück $8\\,\\text{m}/340\\,\\text{m/s} \\approx 23{,}5$ ms → $N \\approx 240\\,000 \\cdot 0{,}0235 \\approx 5650$."],
      ["Woher kennt man $f_{max}$?", "Aus Vorwissen über die Anwendung oder per Frequenzanalyse."]
    ],
    quiz: [
      ["Ein Signal enthält Frequenzen bis 20 kHz. Mindestabtastrate?", ["20 kHz", "> 40 kHz", "10 kHz", "80 kHz zwingend"], 1, "Mehr als das Doppelte."],
      ["Was passiert bei Unterabtastung?", ["Rauschen verschwindet", "Aliasing", "Leck-Effekt nur", "Nichts"], 1, "Spektren überlappen."],
      ["$f_A$ = 1 kHz, Dauer 2 s. Wie viele Abtastwerte?", ["500", "1000", "2000", "4000"], 2, "N = f_A · T."],
      ["Wie sieht das Spektrum eines abgetasteten Signals aus?", ["Wie vorher", "Periodisch fortgesetzt im Abstand f_A", "Nur positiv", "Konstant"], 1, "Faltung mit Impulskamm."]
    ]
  },
  {
    id: "faltung", title: "Faltung",
    summary: [
      "Ausgang eines LTI-Systems = **Faltung** des Eingangs mit der Impulsantwort: $y(t) = \\int h(t-\\tau)\\,x(\\tau)\\,d\\tau$.",
      "Diskret: **Faltungssumme** $y[n] = \\sum_k x[k]\\,h[n-k]$.",
      "Länge des Ergebnisses: **N + M − 1** (Signal N, Impulsantwort M).",
      "Methode 1: h spiegeln und über das Signal schieben, Produkte summieren. Methode 2: an jeder Stelle von x eine skalierte, verschobene Kopie von h addieren.",
      "Faltung mit δ(t − t₀) verschiebt; mit Impulskamm → periodische Wiederholung; Rechteck * Rechteck = Dreieck.",
      "Glättungsfilter $\\frac12[1\\ 1]$ (Tiefpass), Differenzfilter $\\frac12[1\\ {-1}]$ (Hochpass/Ableitung)."
    ],
    cards: [
      ["Faltungsintegral", "$y(t) = (x * h)(t) = \\int_{-\\infty}^{\\infty} x(\\tau)\\,h(t-\\tau)\\,d\\tau$"],
      ["Faltungssumme (diskret)", "$y[n] = \\sum_{k} x[k]\\,h[n-k]$"],
      ["Länge des Faltungsergebnisses", "Signal der Länge N, Impulsantwort der Länge M → Ergebnis der Länge **N + M − 1**."],
      ["Diskrete Faltung – Methode 1", "Impulsantwort spiegeln, von links nach rechts über das Signal schieben und an jeder Position die Produkte aufsummieren."],
      ["Diskrete Faltung – Methode 2", "Für jeden Wert x[k] ≠ 0 die mit x[k] skalierte und um k verschobene Impulsantwort hinschreiben und alle aufsummieren."],
      ["Faltung mit verschobenem Dirac", "$x(t) * \\delta(t - t_0) = x(t - t_0)$ – reine Verschiebung."],
      ["Rechteck gefaltet mit Rechteck", "Ergibt ein **Dreieck**."],
      ["A.1: x = [1 0 3 5 7 1 2], h = [−1 2 −1]", "y = [−1, 2, −4, 1, 0, 8, −7, 3, −2] (Länge 7 + 3 − 1 = 9). h ist eine 2. Ableitung → Hochpass, Summe von y = 0."],
      ["Wirkung von h = ½[1 1]", "Mittelwert zweier Nachbarn → **Glättung** (Tiefpass); Signal wird um einen Wert länger."],
      ["Wirkung von h = ½[1 −1]", "Differenz zweier Nachbarn → **Ableitung** (Hochpass)."],
      ["Kaskadierung von Filtern", "$h_2 * (h_1 * x) = (h_2 * h_1) * x$ – man kann zuerst die Filter miteinander falten (Assoziativität)."],
      ["Faltung mit [1 1] zweimal", "Entspricht einer Faltung mit [1 1] * [1 1] = [1 2 1]."]
    ],
    quiz: [
      ["Länge von x (10 Werte) * h (4 Werte)?", ["10", "13", "14", "40"], 1, "N + M − 1."],
      ["[1 2] * [1 1] = ?", ["[1 3 2]", "[1 2 1]", "[2 3]", "[1 1 2 2]"], 0, "1·1, 1·1+2·1, 2·1."],
      ["Was bewirkt h = ½[1 1]?", ["Ableitung", "Glättung (Tiefpass)", "Verstärkung ×2", "Verzögerung um 2"], 1, "Gleitender Mittelwert."],
      ["$x(t) * \\delta(t-3)$ = ?", ["x(3)", "x(t − 3)", "3x(t)", "δ(t)"], 1, "Verschiebung um 3."],
      ["[1 1] * [1 1] = ?", ["[1 1]", "[1 2 1]", "[2 2]", "[1 0 1]"], 1, "Binomialkoeffizienten."]
    ]
  },
  {
    id: "laplace", title: "Laplace-Transformation & Übertragungsfunktion",
    summary: [
      "Laplace: $X(s) = \\int x(t)\\,e^{-st}\\,dt$ zerlegt Signale in Eigenfunktionen; **Faltung → Multiplikation**: $Y(s) = H(s)X(s)$.",
      "**Konvergenzbereich** angeben: endliche Signale → ganze s-Ebene; rechtsseitige → $\\text{Re}\\{s\\} >$ rechtester Pol.",
      "Sätze: Linearität, Verschiebung ($e^{-s\\tau}X(s)$), Modulation ($X(s-s_0)$), Ähnlichkeit, Differentiation ($sX(s) - x(0^-)$), Integration ($X(s)/s$).",
      "Übertragungsfunktion aus DGL: Ableitung → Multiplikation mit s. Beispiel $\\ddot y + 3\\dot y + 2y = x \\Rightarrow H(s) = \\frac{1}{s^2+3s+2}$.",
      "Impulsantwort $h(t) = \\mathcal L^{-1}\\{H(s)\\}$ per **Partialbruchzerlegung**: $\\frac{1}{(s+1)(s+2)} = \\frac{1}{s+1} - \\frac{1}{s+2} \\Rightarrow h(t) = (e^{-t} - e^{-2t})\\varepsilon(t)$.",
      "**Pole**: alle Re < 0 → asymptotisch stabil; ein Re > 0 → instabil; einfache rein imaginäre → grenzstabil. Reell → exponentiell, komplex konjugiert → gedämpfte Schwingung.",
      "**Nullstellen** bei $j\\omega_0$ unterdrücken $\\omega_0$; realisierbar: #Pole ≥ #Nullstellen.",
      "Reihenschaltung: $H_1 H_2$; Parallel: $H_1 + H_2$; Rückkopplung: $\\frac{F}{1 - FG}$ (Mitkopplung) bzw. $\\frac{F}{1+FG}$ (Gegenkopplung)."
    ],
    cards: [
      ["Laplace-Transformation", "$X(s) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-st}\\,dt$ mit $s = \\sigma + j\\omega$."],
      ["Warum Frequenzbereich?", "Das Faltungsintegral im Zeitbereich wird zu einem **einfachen Produkt**: $Y(s) = H(s) \\cdot X(s)$ → Analyse und Entwurf viel einfacher."],
      ["Konvergenzbereich", "Bereich der s-Ebene, in dem das Laplace-Integral konvergiert. Endliche Signale: ganze Ebene. Rechtsseitige: $\\text{Re}\\{s\\} > \\text{Re}\\{\\text{rechtester Pol}\\}$. Nötig für eindeutige Rücktransformation."],
      ["$\\mathcal L\\{e^{-at}\\varepsilon(t)\\}$", "$\\dfrac{1}{s+a}$, Konvergenzbereich $\\text{Re}\\{s\\} > -a$."],
      ["$\\mathcal L\\{\\varepsilon(t)\\}$", "$\\dfrac{1}{s}$"],
      ["$\\mathcal L\\{\\delta(t)\\}$", "$1$"],
      ["$\\mathcal L\\{\\sin(\\omega_0 t)\\varepsilon(t)\\}$", "$\\dfrac{\\omega_0}{s^2 + \\omega_0^2}$ (ein unendlicher Sinus hat keine Laplace-Transformierte)."],
      ["$\\mathcal L\\{\\cos(\\omega_0 t)\\varepsilon(t)\\}$", "$\\dfrac{s}{s^2 + \\omega_0^2}$"],
      ["$\\mathcal L\\{t\\,\\varepsilon(t)\\}$", "$\\dfrac{1}{s^2}$"],
      ["Verschiebungssatz (Laplace)", "$\\mathcal L\\{x(t-\\tau)\\} = e^{-s\\tau} X(s)$"],
      ["Modulationssatz (Laplace)", "$\\mathcal L\\{e^{s_0 t} x(t)\\} = X(s - s_0)$"],
      ["Differentiationssatz (einseitig)", "$\\mathcal L\\{\\dot x(t)\\} = sX(s) - x(0^-)$ – eine Ableitung erzeugt eine Nullstelle bei s = 0."],
      ["Integrationssatz", "$\\mathcal L\\{\\int_0^t x\\,d\\tau\\} = \\dfrac{X(s)}{s}$ – Integration erzeugt einen Pol bei s = 0."],
      ["Übertragungsfunktion H(s)", "$H(s) = \\dfrac{Y(s)}{X(s)}$ – beschreibt das LTI-System vollständig und unabhängig vom Eingangssignal."],
      ["Impulsantwort aus H(s)", "Bei $x(t) = \\delta(t)$ ist $X(s) = 1$, also $Y(s) = H(s)$ → $h(t) = \\mathcal L^{-1}\\{H(s)\\}$."],
      ["DGL → Übertragungsfunktion: $\\ddot y + 3\\dot y + 2y = x$", "$H(s) = \\dfrac{1}{s^2 + 3s + 2} = \\dfrac{1}{(s+1)(s+2)}$; DC: $H(0) = \\frac12$; Tiefpass."],
      ["Partialbruchzerlegung $\\frac{1}{(s+1)(s+2)}$", "$\\frac{A}{s+1} + \\frac{B}{s+2}$: s = −1 → A = 1, s = −2 → B = −1 → $h(t) = (e^{-t} - e^{-2t})\\,\\varepsilon(t)$."],
      ["A.3: $\\ddot y + 8\\dot y + 15y = \\varepsilon(t)$", "$H(s) = \\frac{1}{(s+3)(s+5)}$; $y(t) = \\frac{1}{15} - \\frac16 e^{-3t} + \\frac{1}{10} e^{-5t}$ (t ≥ 0); Pole −3, −5 → stabil."],
      ["Stabilität über die Pole", "Alle Pole mit **negativem Realteil** → asymptotisch stabil. Mindestens einer mit positivem Realteil → instabil. Einfache Pole auf der imaginären Achse → grenzstabil."],
      ["Reelle vs. komplexe Pole", "Reelle Pole: exponentielles Abklingen. Komplex konjugierte Pole: gedämpfte Schwingung. |Realteil| bestimmt die Abklinggeschwindigkeit."],
      ["Ordnung eines Systems", "Anzahl der Pole der Übertragungsfunktion."],
      ["Nullstelle bei $s = j\\omega_0$", "Die Frequenz $\\omega_0$ wird vollständig unterdrückt."],
      ["Pol-Nullstellen-Diagramm", "Pole (×) und Nullstellen (○) in der s-Ebene; alle Pole links der imaginären Achse → stabil. Der Verstärkungsfaktor K ist nicht ablesbar."],
      ["Technische Realisierbarkeit", "Anzahl der Pole ≥ Anzahl der Nullstellen."],
      ["Reihenschaltung (Kaskade)", "$H(s) = H_1(s) \\cdot H_2(s)$ – Reihenfolge vertauschbar."],
      ["Parallelschaltung", "$H(s) = H_1(s) + H_2(s)$"],
      ["Rückkopplung (E = X + G·Y, Y = F·E)", "$H(s) = \\dfrac{F(s)}{1 - F(s)G(s)}$"],
      ["A.4: Tiefpass $H(s) = \\frac{1}{0{,}1s + 1}$ bei ω = 50", "$|H| = \\frac{1}{\\sqrt{1 + 5^2}} \\approx 0{,}196$ → Dämpfung ≈ **14,1 dB**."]
    ],
    quiz: [
      ["Pole bei −1 und −2. Das System ist …", ["instabil", "asymptotisch stabil", "grenzstabil", "nicht kausal"], 1, "Alle Realteile negativ."],
      ["Pole bei ±3j (einfach), sonst links. Das System ist …", ["instabil", "asymptotisch stabil", "grenzstabil", "Hochpass"], 2, "Ungedämpfte Schwingung."],
      ["Was ist $\\mathcal L\\{\\dot x\\}$ (einseitig)?", ["X(s)/s", "sX(s) − x(0⁻)", "X(s − 1)", "s²X(s)"], 1, "Differentiationssatz."],
      ["Kaskade von H₁ und H₂?", ["H₁ + H₂", "H₁ · H₂", "H₁ / H₂", "H₁ − H₂"], 1, "Multiplikation im Frequenzbereich."],
      ["$h(t)$ zu $H(s) = \\frac{1}{s+3}$?", ["$e^{3t}$", "$e^{-3t}\\varepsilon(t)$", "$3e^{-t}$", "$\\sin 3t$"], 1, "Tabelle."],
      ["Komplex konjugierte Pole mit negativem Realteil bewirken …", ["Exponentielles Wachstum", "Gedämpfte Schwingung", "Konstante", "Instabilität"], 1, "Imaginärteil = Schwingfrequenz."],
      ["$H(s) = \\frac{1}{s^2+3s+2}$ bei s = 0?", ["0", "0,5", "1", "2"], 1, "DC-Verstärkung ½."]
    ]
  },
  {
    id: "fourier", title: "Fourier-Transformation",
    summary: [
      "Fourier = Spezialfall der Laplace-Transformation mit $s = j\\omega$ (eingeschwungener Zustand, σ = 0).",
      "$X(f) = \\int x(t)\\,e^{-j2\\pi f t}\\,dt$ – komplexes Spektrum $|X(f)|e^{j\\varphi(f)}$.",
      "Manche Signale (Sinus, Konstante) haben eine Fourier-, aber keine Laplace-Transformierte; umgekehrt z. B. $e^{at}$ mit a > 0.",
      "Wichtige Paare: Rechteck ↔ **si/sinc**, $\\cos(2\\pi f_0 t)$ ↔ $\\frac12[\\delta(f-f_0) + \\delta(f+f_0)]$, $\\sin$ ↔ $\\frac{1}{2j}[\\delta(f-f_0) - \\delta(f+f_0)]$, δ ↔ 1.",
      "Reelle Signale: **konjugiert symmetrisch** – Betrag gerade, Phase/Imaginärteil ungerade.",
      "Sätze: Linearität, Ähnlichkeit (Zeitdauer × Bandbreite = konst.), Verschiebung (nur Phase ändert sich), Modulation (Spektrum verschiebt sich), **Faltungssatz**.",
      "Frequenzgang $H(f)$ = Übertragungsfunktion auf der imaginären Achse.",
      "Endliche Beobachtungsdauer T = Fensterung → Faltung mit sinc; längeres T → feinere Auflösung (aber mehr Latenz)."
    ],
    cards: [
      ["Fourier-Transformation", "$X(f) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-j2\\pi f t}\\,dt$"],
      ["Inverse Fourier-Transformation", "$x(t) = \\int_{-\\infty}^{\\infty} X(f)\\,e^{j2\\pi f t}\\,df$"],
      ["Fourier vs. Laplace", "Fourier ist der Spezialfall $s = j\\omega$ der (zweiseitigen) Laplace-Transformation – sie beschreibt den eingeschwungenen Zustand."],
      ["Warum Fourier-Transformation?", "Existiert auch für Sinus/Konstante (keine Laplace), Spektren sind anschaulich und per Spektralanalyse messbar."],
      ["FT eines symmetrischen Rechtecks der Breite T", "$T \\cdot \\text{si}(\\pi f T)$ bzw. $T\\,\\text{sinc}(fT)$"],
      ["Sinc-/Spaltfunktion", "$\\text{si}(x) = \\frac{\\sin x}{x}$; Impulsantwort des **idealen Tiefpasses**, essenziell für Interpolation bandbegrenzter Signale; Nullstellen an Vielfachen des Abtastintervalls."],
      ["FT von $\\cos(2\\pi f_0 t)$", "$\\frac12\\delta(f - f_0) + \\frac12\\delta(f + f_0)$"],
      ["FT von $\\sin(2\\pi f_0 t)$", "$\\frac{1}{2j}\\delta(f - f_0) - \\frac{1}{2j}\\delta(f + f_0)$"],
      ["FT von δ(t) / von 1", "δ(t) ↔ 1, 1 ↔ δ(f)"],
      ["A.10: $x(t) = 2\\sin(2\\pi\\cdot30t) + 3\\cos(2\\pi\\cdot45t)$", "$X(f) = -j[\\delta(f-30) - \\delta(f+30)] + \\frac32[\\delta(f-45) + \\delta(f+45)]$ – Linien bei ±30 Hz (imaginär, Betrag 1) und ±45 Hz (reell, 1,5)."],
      ["Konjugierte Symmetrie reeller Signale", "$X(-f) = X^*(f)$: Realteil/Betrag gerade, Imaginärteil/Phase ungerade → negative Frequenzen enthalten keine neue Information."],
      ["Ähnlichkeitssatz", "$x(at) \\leftrightarrow \\frac{1}{|a|}X(f/a)$ – kurze Signale haben breite Spektren (Zeitdauer · Bandbreite = konst.)."],
      ["Verschiebungssatz (Fourier)", "$x(t - t_0) \\leftrightarrow X(f)\\,e^{-j2\\pi f t_0}$ – nur die Phase ändert sich, nicht das Betragsspektrum."],
      ["Modulationssatz (Fourier)", "$x(t)\\,e^{j2\\pi f_0 t} \\leftrightarrow X(f - f_0)$ – das Spektrum wird verschoben."],
      ["Faltungssatz", "Faltung im Zeitbereich ↔ Multiplikation im Frequenzbereich (und umgekehrt): $y = h * x \\leftrightarrow Y = H \\cdot X$."],
      ["Frequenzgang", "$H(f)$ bzw. $H(j\\omega)$: Übertragungsfunktion für rein imaginäre s; beschreibt Verstärkung und Phasenverschiebung je Frequenz."],
      ["Einfluss der Beobachtungsdauer T", "Endliches T = Rechteckfenster → Spektrallinien werden zu sinc-Funktionen der Breite ~1/T. Längeres T trennt nahe Frequenzen (z. B. 9 und 10 Hz), kostet aber Latenz."]
    ],
    quiz: [
      ["Die Fourier-Transformierte eines Rechtecks ist …", ["Rechteck", "sinc-Funktion", "Dirac", "Gauß"], 1, "si(πfT)."],
      ["Was ändert eine Zeitverschiebung am Spektrum?", ["Betrag", "Nur die Phase", "Frequenzen", "Nichts"], 1, "Verschiebungssatz."],
      ["Wo liegen die Spektrallinien von $\\cos(2\\pi\\cdot 50 t)$?", ["nur bei 50 Hz", "bei ±50 Hz", "bei 0 Hz", "bei 100 Hz"], 1, "Je ½ bei +50 und −50 Hz."],
      ["Faltung im Zeitbereich entspricht im Frequenzbereich …", ["Addition", "Multiplikation", "Faltung", "Ableitung"], 1, "Faltungssatz."],
      ["Ein Signal wird zeitlich gestaucht (a > 1). Das Spektrum …", ["wird schmaler", "wird breiter", "bleibt gleich", "verschwindet"], 1, "Ähnlichkeitssatz."],
      ["Wie trennt man zwei nahe Frequenzen (9 Hz, 10 Hz) besser?", ["Höhere Amplitude", "Längere Beobachtungsdauer", "Kürzeres Fenster", "Tiefpass"], 1, "Auflösung ~ 1/T."]
    ]
  },
  {
    id: "dft", title: "DTFT, DFT & Spektralanalyse",
    summary: [
      "**DTFT** einer Folge: $X(\\Omega) = \\sum_k x[k]\\,e^{-j\\Omega k}$ mit $\\Omega = 2\\pi f T_A$ – kontinuierlich und **2π-periodisch**.",
      "**DFT**: nur N äquidistante Frequenzen: $X[\\mu] = \\sum_{k=0}^{N-1} x[k]\\,e^{-j2\\pi\\mu k/N}$; **IDFT** mit Faktor $\\frac1N$.",
      "Frequenzauflösung $\\Delta f = \\frac{f_A}{N} = \\frac{1}{T}$ – nur eine längere Beobachtungsdauer verfeinert sie, nicht eine höhere Abtastrate.",
      "**Leck-Effekt**: Signalfrequenz passt nicht ins DFT-Raster (keine ganzen Perioden) → Energie verschmiert über mehrere Bins (Rechteckfenster ↔ sinc).",
      "**Fensterung** (Von-Hann, Hamming, Blackman, Kaiser): kleinere Nebenkeulen, dafür breitere Hauptkeule.",
      "**Zero-Padding**: Nullen anhängen → glatteres Spektrum, bessere Peak-Schätzung, FFT-freundliche Längen – aber **keine** neue Information/echte Auflösung.",
      "**FFT** = schneller Algorithmus für die DFT ($O(N\\log N)$), besonders bei N = Zweierpotenz.",
      "Praxis: Mittelwert entfernen (DC-Peak), **Spektrogramm** = gleitende DFT über die Zeit."
    ],
    cards: [
      ["DTFT (F*-Transformation)", "$X(\\Omega) = \\sum_{k=-\\infty}^{\\infty} x[k]\\,e^{-j\\Omega k}$, normierte Kreisfrequenz $\\Omega = \\omega T_A = 2\\pi f T_A$. Kontinuierlich und 2π-periodisch."],
      ["Inverse DTFT", "$x[k] = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(\\Omega)\\,e^{j\\Omega k}\\,d\\Omega$ – Integration nur über **eine** Periode."],
      ["DFT", "$X[\\mu] = \\sum_{k=0}^{N-1} x[k]\\,e^{-j2\\pi \\mu k / N}$, μ = 0 … N−1."],
      ["IDFT", "$x[k] = \\frac{1}{N}\\sum_{\\mu=0}^{N-1} X[\\mu]\\,e^{j2\\pi \\mu k / N}$"],
      ["Frequenz des DFT-Bins μ", "$f_\\mu = \\mu \\cdot \\frac{f_A}{N}$; Bins über $f_A/2$ entsprechen negativen Frequenzen (Spiegelung)."],
      ["Frequenzauflösung der DFT", "$\\Delta f = \\frac{f_A}{N} = \\frac{1}{T}$ – hängt nur von der Beobachtungsdauer T ab."],
      ["Höhere Abtastrate bei gleicher Dauer – feinere Auflösung?", "Nein. Nur ein **längeres** (ganzperiodisches) Abtasten verfeinert die Auflösung."],
      ["Leck-Effekt (Leakage)", "Passt die Signalfrequenz nicht genau ins DFT-Raster bzw. wird keine ganze Zahl Perioden erfasst, verteilt sich die Energie auf benachbarte Bins (Faltung mit sinc durch das Rechteckfenster)."],
      ["Idealfall ohne Leck-Effekt", "Abtastrate ist Vielfaches der Signalfrequenz und es werden ganze Perioden erfasst, z. B. 20 kHz mit 80 kHz, N = 4 → gesamte Energie in Bin μ = 1."],
      ["Von-Hann-Fenster", "$w[k] = \\frac12\\left(1 - \\cos\\frac{2\\pi k}{N-1}\\right)$ – vor der DFT mit dem Signal multipliziert; reduziert Nebenkeulen, verbreitert die Hauptkeule."],
      ["Fenster-Trade-off", "Kleinere Nebenkeulen (weniger Leakage) ↔ breitere Hauptkeule (geringere Frequenzauflösung). Weitere: Hamming, Blackman, Kaiser."],
      ["Zero-Padding – Gewinn", "Glatteres, besser interpretierbares Spektrum, genauere Peak-Frequenzschätzung, Länge als Zweierpotenz → schnelle FFT."],
      ["Zero-Padding – kein Gewinn", "Keine zusätzliche physikalische Information; die echte Frequenzauflösung bleibt durch die ursprüngliche Länge N bestimmt."],
      ["FFT", "Fast Fourier Transform: effizienter Algorithmus zur DFT-Berechnung durch Ausnutzen von Symmetrien, $O(N\\log N)$ statt $O(N^2)$."],
      ["Spektrogramm", "DFT gleitend über das Signal (kurze Fenster) → zeitliche Änderung des Spektrums (z. B. Brückenvibration)."],
      ["Warum Mittelwert vor der DFT entfernen?", "Der Gleichanteil erzeugt einen großen Peak bei 0 Hz, der das restliche Spektrum (z. B. Herzfrequenz im EKG) überdeckt."],
      ["A.11: $x[k] = \\delta[k-1] + \\delta[k-4]$", "$X(\\Omega) = e^{-j\\Omega} + e^{-j4\\Omega}$; DFT (N = 8): $X[\\mu] = e^{-j\\pi\\mu/4} + e^{-j\\pi\\mu}$ = Abtastwerte von X(Ω) bei $\\Omega = 2\\pi\\mu/8$."]
    ],
    quiz: [
      ["$f_A$ = 1 kHz, N = 500. Frequenzauflösung?", ["0,5 Hz", "2 Hz", "500 Hz", "1 kHz"], 1, "f_A/N."],
      ["Was verbessert die echte Frequenzauflösung?", ["Zero-Padding", "Längere Beobachtungsdauer", "Höhere Abtastrate bei gleicher Dauer", "Hann-Fenster"], 1, "Δf = 1/T."],
      ["Was reduziert ein Hann-Fenster?", ["Hauptkeulenbreite", "Nebenkeulen (Leakage)", "Abtastrate", "Rechenzeit"], 1, "Dafür wird die Hauptkeule breiter."],
      ["Ursache des Leck-Effekts?", ["Aliasing", "Endliche Beobachtungsdauer/kein ganzzahliges Raster", "Quantisierung", "Rauschen"], 1, "Rechteckfenster ↔ sinc."],
      ["Welchen Faktor hat die IDFT?", ["1", "1/N", "N", "2π"], 1, "x[k] = (1/N) Σ …"],
      ["Die DTFT einer Folge ist …", ["diskret", "kontinuierlich und 2π-periodisch", "nur für positive Ω definiert", "reell"], 1, "Frequenzbereich bleibt kontinuierlich."],
      ["Bin μ = 3 bei f_A = 80 kHz, N = 16 entspricht …", ["3 kHz", "15 kHz", "5 kHz", "240 kHz"], 1, "3 · 80/16 = 15 kHz."]
    ]
  },
  {
    id: "filter", title: "Digitale Filter",
    summary: [
      "Von der DGL zur **Differenzengleichung**: Ableitung → Differenz. RC-Tiefpass: $y[k] = (1-\\alpha)x[k] + \\alpha y[k-1]$.",
      "Diskrete LTI-Systeme: $\\sum a_l\\,y[k-l] = \\sum b_n\\,x[k-n]$; $z^{-1}$ = Verzögerung um einen Abtastwert.",
      "**FIR**: keine Rückkopplung, endliche Impulsantwort, **immer stabil**, linearphasig möglich, oft höhere Ordnung.",
      "**IIR**: Rückkopplung (rekursiv), unendliche Impulsantwort, effizient (geringe Ordnung), **kann instabil** sein (Pole außerhalb des Einheitskreises).",
      "Tiefpass ½[1 1], Hochpass ½[1 −1]; **Bandpass** durch Kaskadieren (Frequenzgänge multiplizieren sich).",
      "**Entwurf per IDFT**: $H[\\mu]$ festlegen (symmetrisch spiegeln!) → IDFT → $h[k]$. Danach **FFT-Shift** um $(N-1)/2$ → kausal und linearphasig.",
      "**Parks-McClellan** (Remez): minimale Ordnung für ein Toleranzschema, kausal & linearphasig.",
      "Anwendungen: **Matched Filter** (Muster finden, SNR maximieren), Glättung, **Sobel**-Kantenerkennung."
    ],
    cards: [
      ["Differenzengleichung des RC-Tiefpasses", "$y[k] = (1-\\alpha)\\,x[k] + \\alpha\\,y[k-1]$ mit $\\alpha = \\frac{\\tau}{\\tau + T}$ – nur Multiplikation, Addition und ein Speicher."],
      ["Bedeutung von α beim digitalen Tiefpass", "Großes α: starke Glättung, träge Reaktion auf neue Werte; kleines α: folgt dem Eingang schnell."],
      ["Allgemeine Differenzengleichung", "$\\sum_{l=0}^{L} a_l\\,y[k-l] = \\sum_{n=0}^{M} b_n\\,x[k-n]$ – $b_n$: Vorwärts-, $a_l$: Rückkopplungskoeffizienten. Eindeutig nur mit Anfangsbedingungen."],
      ["$z^{-1}$", "Verzögerungsglied um einen Abtastwert."],
      ["FIR-Filter", "Finite Impulse Response: $y[k] = \\sum b_n x[k-n]$, keine Rückkopplung → endliche Impulsantwort, immer stabil (Pole nur im Ursprung), reine Faltung; oft hohe Ordnung für steile Flanken."],
      ["IIR-Filter", "Infinite Impulse Response: Rückkopplung vergangener Ausgangswerte (z. B. $y[k] = x[k] + 0{,}8\\,y[k-1]$) → unendliche Impulsantwort, effizient, aber potenziell instabil."],
      ["Wann ist ein IIR-Filter instabil?", "Wenn Pole (der z-Übertragungsfunktion) **außerhalb des Einheitskreises** liegen."],
      ["Tiefpass vs. Hochpass (einfach)", "½[1 1] lässt tiefe Frequenzen durch (glättet). ½[1 −1] sperrt tiefe Frequenzen und lässt hohe durch (differenziert)."],
      ["Bandpass durch Kaskade", "Tiefpass und Hochpass hintereinander → Frequenzgänge multiplizieren sich, nur mittlere Frequenzen bleiben (ggf. mit Faktor 2 nachskalieren)."],
      ["A.12: h = [1 3 3 1]", "H[0] = 8 (maximal), H[4] = 1 − 3 + 3 − 1 = 0 → **Tiefpass** (Binomialfilter)."],
      ["FIR-Entwurf per Frequenzabtastung", "1. Gewünschten Frequenzgang $H[\\mu]$ auf dem DFT-Raster ($\\Delta f = f_A/N$) festlegen, **spiegelsymmetrisch** für reelles h 2. IDFT 3. $h[k]$ als Filterkoeffizienten."],
      ["Beispiel: N = 8, $f_A$ = 200 kHz, 50 kHz unterdrücken", "Bins bei 0, 25, 50, … 175 kHz; $H[\\mu] = [1, 1, 0, 0, 0, 0, 0, 1]$ (H[7] = Spiegel von H[1]) → $h[k] = [0{,}375; 0{,}301; 0{,}125; -0{,}051; -0{,}125; -0{,}051; 0{,}125; 0{,}301]$."],
      ["Probleme des einfachen IDFT-Entwurfs", "Große Welligkeit zwischen den Bins, nicht lineare Phase (Verzerrung) und **nicht kausal** (h[k] ab (N−1)/2 gehört wegen periodischer Fortsetzung zu k < 0)."],
      ["A.17: Warum linke und rechte Hälfte der Impulsantwort nach der IDFT tauschen?", "Die IDFT liefert eine um k = 0 zentrierte (periodisch fortgesetzte) Impulsantwort mit Anteilen bei negativen k. Durch den Tausch (FFT-Shift, Verzögerung um (N−1)/2) wird das Filter **kausal** und **linearphasig**."],
      ["Linearphasiges Filter", "$H(e^{j\\omega}) = A(\\omega)\\,e^{-j\\omega k_0}$ mit reellem A und $k_0 = (N-1)/2$ – alle Frequenzen werden gleich verzögert → keine Verzerrung (symmetrische Impulsantwort)."],
      ["Kausales Filter", "Der Ausgang y[k] hängt nur von aktuellen und **vergangenen** Eingangswerten ab."],
      ["Parks-McClellan-Methode", "Iteratives Verfahren (Remez-Exchange), das die Koeffizienten variiert, bis ein Toleranzschema erfüllt ist; liefert minimale Ordnung, kausal und linearphasig."],
      ["Matched Filter", "Empfangssignal mit dem (gespiegelten) bekannten Sendemuster falten; ein Maximum zeigt das gesuchte Muster an; maximiert das SNR (Radar, Sprache, EKG)."],
      ["Sobel-Filter", "2D-Ableitungsfilter mit Glättung zur **Kantenerkennung** in Bildern (x- bzw. y-Richtung)."]
    ],
    quiz: [
      ["Welches Filter ist immer stabil?", ["IIR", "FIR", "Beide", "Keins"], 1, "Keine Rückkopplung."],
      ["$y[k] = x[k] + 0{,}8\\,y[k-1]$ ist ein …", ["FIR-Filter", "IIR-Filter", "Matched Filter", "Fenster"], 1, "Rückkopplung des Ausgangs."],
      ["Warum spiegelt man H[μ] beim Entwurf?", ["Schneller", "Damit h[k] reell wird", "Gegen Aliasing", "Für Kausalität"], 1, "Konjugierte Symmetrie."],
      ["Was macht die FFT-Shift nach der IDFT?", ["Erhöht die Ordnung", "Macht das Filter kausal und linearphasig", "Entfernt Rauschen", "Verdoppelt f_A"], 1, "Verzögerung um (N − 1)/2."],
      ["h = [1 3 3 1] ist ein …", ["Hochpass", "Tiefpass", "Bandsperre", "Allpass"], 1, "Summe groß, alternierende Summe 0."],
      ["Vorteil von IIR gegenüber FIR?", ["Immer linearphasig", "Geringere Ordnung für steile Flanken", "Immer stabil", "Keine Koeffizienten"], 1, "Effizienz durch Rückkopplung."],
      ["Ein Matched Filter maximiert …", ["Bandbreite", "SNR", "Abtastrate", "Phase"], 1, "Optimale Mustererkennung im Rauschen."]
    ]
  },
  {
    id: "adaptiv", title: "Adaptive Filter & LMS",
    summary: [
      "Feste Filter passen sich nicht an veränderliche Umgebungen an (Echo, Störgeräusche, nichtstationäre Signale).",
      "**Adaptives Filter**: Algorithmus passt die Koeffizienten w[k] fortlaufend an, sodass der Fehler $e[k] = d[k] - y[k]$ (Wunschsignal − Filterausgang) minimal wird.",
      "Vier Klassen: **Störungselimination** (Noise Cancelling, e[k] = Nutzsignal), **lineare Prädiktion** (Speech Coding), **Systemidentifikation** (Filter ≈ unbekanntes System), **inverse Modellierung** (Kanal-Entzerrer).",
      "**LMS** (Least Mean Squares): minimiert den MSE $J(w) = E\\{e^2[k]\\}$ mit Momentan-Gradient $\\nabla J \\approx -e[k]\\,x[k]$.",
      "Update: $w[k+1] = w[k] + \\mu\\, e[k]\\, x[k]$ mit Schrittweite μ > 0 – gleiches Prinzip wie **SGD** im ML."
    ],
    cards: [
      ["Warum adaptive Filter?", "Feste Filter können sich nicht an veränderliche Bedingungen anpassen (Echokompensation, Noise Cancelling, nichtstationäre Signale)."],
      ["Fehlersignal beim adaptiven Filter", "$e[k] = d[k] - y[k]$ – Differenz aus Wunschsignal und Filterausgang."],
      ["Adaptives Filter zur Störungselimination", "Referenz der Störung als Eingang; nach Konvergenz ist y[k] die Schätzung der Störung und **e[k] das Nutzsignal** (z. B. Noise-Cancelling-Kopfhörer)."],
      ["Adaptives Filter zur linearen Prädiktion", "Schätzt den aktuellen Wert aus vergangenen Werten; nur der Fehler (Residuum) wird gespeichert/übertragen (Speech Coding, VoIP, MP3)."],
      ["A.16: Adaptives Filter zur Systemidentifikation", "Gleiches Eingangssignal x[k] geht in das unbekannte System (liefert d[k]) und das adaptive Filter (liefert y[k]); minimiert wird der **mittlere quadratische Fehler** $E\\{e^2\\}$ mit e = d − y. Nach Konvergenz entspricht das Filter dem System."],
      ["Adaptives Filter zur inversen Modellierung", "Filter lernt die Inverse eines Kanals → **Kanal-Entzerrer**."],
      ["LMS-Kostenfunktion", "$J(w) = E\\{e^2[k]\\}$ – mittlere quadratische Abweichung (MSE)."],
      ["LMS-Gradientenschätzung", "Erwartungswert unbekannt → Momentanschätzung $\\nabla J(w) \\approx -e[k]\\,x[k]$."],
      ["LMS-Update-Regel", "$w[k+1] = w[k] + \\mu\\, e[k]\\, x[k]$ mit Schrittweite μ > 0."],
      ["LMS und Machine Learning", "LMS folgt demselben Prinzip wie **Stochastic Gradient Descent**: Parameter in Richtung des negativen (geschätzten) Gradienten anpassen."],
      ["Schrittweite μ beim LMS", "Zu groß → Instabilität/Divergenz; zu klein → langsame Konvergenz (vgl. Lernrate)."]
    ],
    quiz: [
      ["Was minimiert der LMS-Algorithmus?", ["Filterordnung", "Mittleren quadratischen Fehler", "Abtastrate", "Phase"], 1, "J = E{e²}."],
      ["LMS-Update?", ["w + μ e x", "w − μ x", "w · μ e", "w / e"], 0, "w[k+1] = w[k] + μ e[k] x[k]."],
      ["Bei der Störungselimination ist das Nutzsignal …", ["y[k]", "e[k]", "d[k] immer", "x[k]"], 1, "Filter schätzt die Störung."],
      ["Welchem ML-Verfahren entspricht LMS?", ["k-Means", "SGD", "PCA", "Entscheidungsbaum"], 1, "Stochastischer Gradientenabstieg."],
      ["Kanal-Entzerrung ist welche Klasse?", ["Systemidentifikation", "Inverse Modellierung", "Prädiktion", "Störungselimination"], 1, "Filter ≈ Kanalinverse."]
    ]
  }
  ]
});
