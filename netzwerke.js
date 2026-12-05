(window.MODULES ||= []).push({
  id: "cnw", title: "Computernetzwerke", short: "CNW", icon: "🌐",
  colors: ["#5ac8fa", "#0a84ff", "#34c759"],
  sub: "Prof. Körner · OSI, Ethernet, Switching, WLAN, Mobilfunk, Sicherheit",
  sources: "Skript CNW, Übungsblätter, 10BASE-T1S-Vortrag, c't „Krypto ganz unkryptisch“",
  chapters: [
  {
    id: "grundlagen", title: "Grundlagen & OSI-Modell",
    summary: [
      "Netzwerkknoten (Switch, Router) übernehmen **Vermittlungsaufgaben**.",
      "Betriebsarten: **Simplex** (nur eine Richtung), **Halbduplex** (beide Richtungen abwechselnd), **Vollduplex** (gleichzeitig).",
      "Netzausdehnung: PAN < LAN (bis ~10 km) < MAN (bis ~100 km) < WAN (interkontinental).",
      "Standardisierung: ITU (Telekommunikation), ISO, IEC, IEEE (802.x), IETF (RFCs), IAB, IRTF.",
      "**OSI-Modell** (ISO 7498-1, 1983): 7 Schichten für Interoperabilität; 1–4 transportorientiert, 5–7 anwendungsorientiert.",
      "Schichten: 1 Bitübertragung, 2 Sicherung, 3 Netzwerk (Routing), 4 Transport (Ende-zu-Ende), 5 Sitzung, 6 Darstellung, 7 Anwendung. Merksatz: „Please Do Not Throw Sausage Pizza Away“.",
      "Moore's Law (Rechenleistung verdoppelt sich alle 18 Monate) vs. Gilder's Law (Bandbreite verdreifacht sich jährlich)."
    ],
    cards: [
      ["Simplex", "Übertragung nur in **einer** Richtung (unidirektional), z. B. Rundfunk."],
      ["Halbduplex", "Übertragung in beide Richtungen, aber **abwechselnd** (z. B. Funkgerät, Ethernet mit Hub)."],
      ["Vollduplex", "Übertragung **gleichzeitig** in beide Richtungen (z. B. switched Ethernet, Telefon)."],
      ["PAN / LAN / MAN / WAN", "Personal (wenige Meter) · Local (Gebäude/Campus, bis ca. 10 km) · Metropolitan (Stadt, bis ca. 100 km) · Wide Area (> 100 km, interkontinental)."],
      ["OSI-Modell", "Open Systems Interconnection, ISO 7498-1 / ITU-T X.200, seit 1983 – 7-Schichten-Referenzmodell für Interoperabilität heterogener Systeme."],
      ["Schicht 1 – Bitübertragungsschicht", "Physikalische Übertragung eines Bitstroms über ein Medium (Leitungscodes, Stecker, Pegel)."],
      ["Schicht 2 – Sicherungsschicht", "Rahmenbildung, Fehlererkennung/-kontrolle, Medienzugriff (MAC); Geräte: Switch/Bridge. Adressen: MAC-Adressen."],
      ["Schicht 3 – Netzwerkschicht", "Routing über mehrere Netze, unabhängig von der Übertragungstechnik; Gerät: Router. Protokoll: IP."],
      ["Schicht 4 – Transportschicht", "Ende-zu-Ende-Datentransport zwischen Prozessen, ggf. Fehler- und Flusskontrolle (TCP, UDP)."],
      ["Schicht 5 – Sitzungsschicht", "Verknüpft Datenströme kommunizierender Anwendungsprozesse (z. B. Videokonferenz)."],
      ["Schicht 6 – Darstellungsschicht", "Datenrepräsentation, Kompression, Verschlüsselung."],
      ["Schicht 7 – Anwendungsschicht", "Schnittstelle zur Anwendungssoftware und spezifische verteilte Dienste (HTTP, DNS, SMTP)."],
      ["Merksatz OSI (1 → 7)", "„**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way“ – Physical, Data Link, Network, Transport, Session, Presentation, Application."],
      ["Logische vs. physikalische Kommunikation", "Gleiche Schichten kommunizieren **logisch** (virtuell) über Protokolle; physikalisch fließen Daten durch alle darunterliegenden Schichten."],
      ["IEEE / IETF", "IEEE: Standards für LAN/WLAN (802.3 Ethernet, 802.11 WLAN, 802.1 Bridging). IETF: Internet-Standards als RFCs."],
      ["Gilder's Law", "Die Gesamtbandbreite von Kommunikationssystemen verdreifacht sich alle 12 Monate."]
    ],
    quiz: [
      ["Auf welcher OSI-Schicht arbeitet ein Router?", ["1", "2", "3", "4"], 2, "Netzwerkschicht – Routing."],
      ["Welche Schicht ist für Ende-zu-Ende-Transport zuständig?", ["Sicherung", "Netzwerk", "Transport", "Sitzung"], 2, "Schicht 4 (TCP/UDP)."],
      ["Gleichzeitig in beide Richtungen heißt …", ["Simplex", "Halbduplex", "Vollduplex", "Broadcast"], 2, "Vollduplex."],
      ["Welche Schicht ist für Kompression/Verschlüsselung vorgesehen?", ["7", "6", "5", "2"], 1, "Darstellungsschicht."],
      ["Welche Schichten gelten als transportorientiert?", ["1–4", "5–7", "1–2", "3–7"], 0, "5–7 sind anwendungsorientiert."]
    ]
  },
  {
    id: "mac", title: "Medienzugriff & Fehlererkennung",
    summary: [
      "Broadcast-Medium: gleichzeitiges Senden → **Kollision**. Lösung: **MAC-Protokoll** als verteilter Algorithmus – ohne separaten Koordinationskanal.",
      "Drei Klassen: **Kanalaufteilung** (TDM, FDM, CDMA), **wahlfreier Zugriff** (CSMA, CSMA/CD, CSMA/CA), **abwechselnder Zugriff** (Polling, Token Passing).",
      "IEEE 802: Schicht 2 = LLC + MAC. MAC-Adresse 48 Bit mit **G/I-Bit** (Gruppe/Einzel) und **U/L-Bit** (universell/lokal).",
      "Fehlerschutz: **ARQ** (erkennen + Wiederholung, braucht Rückkanal, nur für Daten) vs. **FEC** (Korrektur ohne Wiederholung, für Echtzeit/kein Rückkanal, z. B. DAB, DVB, Mobilfunk).",
      "**CRC**: Polynomdivision (XOR) mit Generatorpolynom G(x) vom Grad n; n Prüfbits erkennen alle Fehlerbündel der Länge b ≤ n.",
      "Ethernet/WLAN nutzen **CRC-32**."
    ],
    cards: [
      ["Medium Access Control (MAC)", "Verteilter Algorithmus, der festlegt, wann welche Station auf einem gemeinsam genutzten Kanal senden darf – Koordination über denselben Kanal (kein Out-of-Band-Kanal)."],
      ["Kanalaufteilung (Channel Partitioning)", "Kanal wird statisch in Teile zerlegt (Zeitschlitze, Frequenzen, Codes), die Stationen exklusiv nutzen: **TDM, FDM, CDMA**."],
      ["Wahlfreier Zugriff (Random Access)", "Keine Aufteilung; Kollisionen sind erlaubt und werden durch koordinierte Neuübertragung behandelt: **CSMA, CSMA/CD, CSMA/CA**."],
      ["Abwechselnder Zugriff (Taking Turns)", "Stationen wechseln sich ab: **Polling** (Master fragt ab) oder **Token Passing** (Token-Frame wird reihum weitergegeben)."],
      ["LLC und MAC (IEEE 802)", "Schicht 2 wird geteilt in Logical Link Control (oben, einheitlich) und Medium Access Control (unten, medienspezifisch)."],
      ["MAC-Adresse", "48 Bit, weltweit eindeutig je Netzwerkadapter (z. B. 71-65-F7-2B-08-53). G/I-Bit: Gruppen-/Einzeladresse; U/L-Bit: universell vergeben/lokal administriert."],
      ["ARQ (Automatic Repeat Request)", "Fehler werden über Zusatzinformation im Rahmen **erkannt** und durch **Wiederholung** korrigiert. Wenig Overhead, braucht Rückkanal, ungeeignet für Echtzeit."],
      ["FEC (Forward Error Correction)", "Redundanz im Bitstrom (Schicht 1) ermöglicht **Korrektur ohne Wiederholung** – für Systeme ohne Rückkanal (DAB, DVB) oder mit hoher Fehlerrate (Mobilfunk)."],
      ["Paritätsbit", "Einfachste Fehlererkennung: Bit ergänzt die Anzahl der Einsen auf gerade/ungerade; erkennt nur ungerade viele Bitfehler."],
      ["CRC – Prinzip", "Nachricht als Polynom; n Nullen anhängen, durch Generatorpolynom G(x) (Grad n) per XOR-Polynomdivision teilen; der **Rest** (n Bit) ist die Prüfsumme."],
      ["CRC – Regel für die Polynomdivision", "Ist das MSB des partiellen Rests 1, wird mit dem Generatorpolynom **XOR**-verknüpft, sonst mit 0."],
      ["CRC – Prüfung beim Empfänger", "Gesamten Rahmen (Daten + CRC) durch G(x) teilen: Rest 0 → fehlerfrei (sehr wahrscheinlich), Rest ≠ 0 → Fehler."],
      ["G(x) = x⁴ + x³ + 1 als Bitfolge", "`11001` (Grad n = 4 → 4 Prüfbits)."],
      ["Fehlerbündel", "Abstand zwischen erstem und letztem verfälschten Bit im Rahmen; ein CRC mit n Bit erkennt **alle** Bündel mit b ≤ n."],
      ["CRC-32", "Bei Ethernet und WLAN: $x^{32} + x^{26} + x^{23} + \\dots + x + 1$; steht im FCS-Feld."]
    ],
    quiz: [
      ["Welches Verfahren eignet sich für DVB (kein Rückkanal)?", ["ARQ", "FEC", "CSMA/CD", "Polling"], 1, "Korrektur ohne Wiederholungsanforderung."],
      ["Token Passing gehört zu …", ["Kanalaufteilung", "wahlfreiem Zugriff", "abwechselndem Zugriff", "FEC"], 2, "Stationen wechseln sich ab."],
      ["Wie viele Prüfbits liefert ein CRC mit G(x) vom Grad 4?", ["3", "4", "5", "8"], 1, "Rest hat Grad < n → n Bit."],
      ["Welche Fehlerbündel erkennt ein CRC mit n Prüfbits sicher?", ["alle mit b ≤ n", "alle", "nur Einzelbitfehler", "keine"], 0, "Längere nur mit hoher Wahrscheinlichkeit."],
      ["Was ist TDM?", ["Frequenzmultiplex", "Zeitmultiplex", "Codemultiplex", "Zufallszugriff"], 1, "Time Division Multiplexing."]
    ]
  },
  {
    id: "ethernet", title: "Ethernet & CSMA/CD",
    summary: [
      "Rahmen: **Präambel** (10101010…), **SFD** (10101011), Ziel-/Quell-MAC, Length/Type, Daten, **PAD**, **FCS** (CRC-32).",
      "Min. Rahmengröße **64 Byte (512 Bit)**, max. 1518 Byte; **MTU 1500 Byte**.",
      "**CSMA/CD**: Carrier Sense („listen before talk“), bei Kollision („listening while talking“) Abbruch, **Jam Sequence** (32 Bit), zufälliger **Backoff**.",
      "Kollisionserkennung dauert bis $2 t_{prop}$ → Senden muss mindestens so lange dauern: $F_{min} = 2 t_{prop} \\cdot V_D$ (2,5 km, 10 Mbit/s: 250 Bit → Standard 512 Bit mit Faktor 2).",
      "**Binary Exponential Backoff**: Wartezeit $R \\cdot t_{slot}$ mit $0 \\le R \\le 2^K - 1$, $K = \\min(N, 10)$; Slot Time 51,2 µs bei 10 Mbit/s.",
      "Fast Ethernet (100 Mbit/s): Bitzeit 10 ns, Stern; Leitungscodes **4B5B + NRZI** (Glas) bzw. **4B5B + MLT-3** (Twisted Pair).",
      "Gigabit: Slot Time 512 Byte, **Carrier Extension** (Halbduplex), 1000Base-T mit **4D-PAM5** auf 4 Adernpaaren. 10 GE: kein CSMA/CD mehr, PAM16.",
      "Vollduplex mit Switch: nur Host und Port am Medium → **keine Kollisionen, kein CSMA/CD**."
    ],
    cards: [
      ["Präambel & SFD", "Präambel `10101010…` zur **Bitsynchronisation**; Start Frame Delimiter `10101011` zur **Rahmensynchronisation**."],
      ["Felder eines Ethernet-Rahmens", "Präambel · SFD · Ziel-MAC · Quell-MAC · Length/Type · Daten · PAD · FCS (32-Bit-CRC)."],
      ["Length/Type-Feld", "Gibt die Länge des Datenfeldes an oder identifiziert das Schicht-3-Protokoll (EtherType, z. B. 0x0800 IPv4)."],
      ["PAD-Feld", "Füllt kurze Rahmen auf die minimale Rahmengröße (64 Byte) auf."],
      ["Minimale / maximale Ethernet-Rahmengröße", "Min. 64 Byte (512 Bit), max. 1518 Byte (inkl. Header); MTU = 1500 Byte Nutzdaten."],
      ["CSMA/CD – Bedeutung", "**CS** Carrier Sense (Medium abhören), **MA** Multiple Access (mehrere Stationen am Medium), **CD** Collision Detection (Kollision während des Sendens erkennen)."],
      ["Carrier Sense – Algorithmus", "1. Medium frei → senden. Belegt → 2. warten bis frei, dann 1."],
      ["Ablauf bei erkannter Kollision", "Senden abbrechen, 32-Bit-**Jam Sequence** senden, zufälliges Backoff-Intervall abwarten, erneut versuchen."],
      ["Kollisionsintervall t_c", "$t_c = 2 \\cdot t_{prop}$ – Zeit, bis die sendende Station im schlimmsten Fall (Stationen an den Enden) die Kollision bemerkt."],
      ["Berechnung minimale Rahmengröße (10 Mbit/s, 2,5 km, 2·10⁸ m/s)", "$t_{prop} = 12{,}5\\,\\mu s$, $t_c = 25\\,\\mu s$, $F_{min} = 25\\,\\mu s \\cdot 10\\,\\text{Mbit/s} = 250$ Bit → Standard 512 Bit (Sicherheitsfaktor 2)."],
      ["Warum muss ein Frame mindestens t_c lang gesendet werden?", "Sonst ist der Sender schon fertig, bevor die Kollision zu ihm zurückkommt – er würde sie nicht bemerken und den Frame für erfolgreich halten."],
      ["Slot Time", "Zeit zum Senden eines Rahmens minimaler Größe: 51,2 µs bei 10 Mbit/s, 5,12 µs bei Fast Ethernet."],
      ["Binary Exponential Backoff", "Vor dem N-ten Wiederholungsversuch wartet die Station $R \\cdot t_{slot}$ mit Zufallszahl $0 \\le R \\le 2^K - 1$, $K = \\min(N, 10)$ (Backoff Limit 10)."],
      ["Inter Frame Gap (IFG)", "Pflichtpause zwischen zwei Rahmen: 96 Bitzeiten (Fast Ethernet: 960 ns)."],
      ["Hub vs. Switch", "Hub (Schicht 1): leitet alle Signale an alle Ports weiter → eine Kollisionsdomäne. Switch (Schicht 2): leitet gezielt nach MAC weiter, jeder Port eigene Kollisionsdomäne (Mikrosegmentierung)."],
      ["Fast Ethernet (802.3u, 1995)", "100 Mbit/s, gleiches MAC-Protokoll, Bitzeit 10 statt 100 ns → max. Kabellänge um Faktor 10 kürzer; nur Sternverkabelung."],
      ["NRZI", "Non Return to Zero Invert on ones: bei einer logischen **1** wird der Pegel invertiert, bei 0 bleibt er."],
      ["4B5B-Code", "Blockcode: 4 Datenbits → 5 Codebits; garantiert genug Pegelwechsel zur Taktrückgewinnung, bietet Steuerzeichen (Idle, J/K = Start, T/R = Ende)."],
      ["MLT-3", "Multi-Level Transmit mit drei Pegeln {−1, 0, +1}: bei 0 kein Wechsel, bei 1 Wechsel zum nächsten Pegel der Folge 0, +1, 0, −1 – braucht weniger Bandbreite als NRZI (für Twisted Pair)."],
      ["Gigabit Ethernet – Carrier Extension", "Slot Time auf 512 Byte erhöht; Rahmen < 512 Byte werden im Halbduplex nach dem CRC erweitert. Im Vollduplex mit Switch unnötig."],
      ["1000Base-T – Leitungscode", "4D-PAM5: fünf Pegel {−2 … +2}, 4 Adernpaare parallel im Duplex, 125 MBaud, 2 Bit/Schritt je Paar."],
      ["10 Gigabit Ethernet", "802.3ae (2002): kein CSMA/CD mehr (nur Vollduplex); über Kupfer 802.3an mit PAM16, 100 m Cat 6a."]
    ],
    quiz: [
      ["Minimale Ethernet-Rahmengröße?", ["46 Byte", "64 Byte", "512 Byte", "1500 Byte"], 1, "64 Byte = 512 Bit."],
      ["Kollisionsintervall bei t_prop = 12,5 µs?", ["12,5 µs", "25 µs", "51,2 µs", "6,25 µs"], 1, "2 · t_prop."],
      ["Nach der 3. Kollision wählt eine Station R aus …", ["{0, 1}", "{0 … 3}", "{0 … 7}", "{0 … 1023}"], 2, "2³ − 1 = 7."],
      ["Wann ist CSMA/CD nicht mehr nötig?", ["Bei Hubs", "Bei Vollduplex-Verbindung zum Switch", "Bei Glasfaser immer", "Bei kleinen Frames"], 1, "Keine geteilte Kollisionsdomäne mehr."],
      ["Wozu dient die Präambel?", ["Fehlererkennung", "Bitsynchronisation", "Adressierung", "Längenangabe"], 1, "SFD markiert dann den Rahmenbeginn."],
      ["Welcher Leitungscode wird bei 100Base-T (Twisted Pair) genutzt?", ["4B5B + NRZI", "4B5B + MLT-3", "PAM5", "Manchester"], 1, "NRZI wird bei Glasfaser (100Base-FX) verwendet."],
      ["Was sendet eine Station nach erkannter Kollision?", ["ACK", "Jam Sequence", "RTS", "Präambel"], 1, "32-Bit-Störsignal."]
    ]
  },
  {
    id: "switching", title: "Switching, Spanning Tree & VLAN",
    summary: [
      "Switch (Transparent Bridging): arbeitet auf der MAC-Schicht, **promiscuous mode**, für Hosts transparent („plug and play“).",
      "**Address Learning**: Quell-MAC + Eingangsport in die **Filtering Database** (mit Timer). **Forwarding**: Ziel bekannt → gezielt (gleicher Port → verwerfen), unbekannt → **fluten** (alle außer Eingang).",
      "Redundante Pfade ohne STP → Duplikate, falsches Lernen, **Broadcast-Stürme** (Frames kreisen endlos).",
      "**Spanning Tree Protocol** (802.1D): 1. **Root Bridge** = niedrigste Bridge ID 2. je Bridge **Root Port** (geringste Root Path Cost) 3. je Segment **Designated Bridge/Port** – alle übrigen Ports **blockieren**.",
      "BPDUs ⟨RootID, RPC, SenderID⟩ an Multicast 01-80-C2-00-00-00; Bridge ID = Priorität (16 Bit) + MAC (48 Bit). Rapid STP konvergiert schneller.",
      "**VLAN** (802.1Q): logische Gruppierung, Isolation, Broadcasts begrenzt. Tag: TPID 0x8100 + TCI mit 3 Bit Priorität und **12 Bit VLAN-ID** (4094 nutzbar).",
      "**Trunk** trägt mehrere VLANs (getaggt); ungetaggter Verkehr → **natives VLAN** (empfohlen ≠ 1, z. B. 99). Default VLAN = 1.",
      "Inter-VLAN-Routing über **Layer-3-Switch** mit SVI je VLAN als Gateway."
    ],
    cards: [
      ["Switch – Funktion", "Netzelement, das Rahmen anhand der **MAC-Adressen selektiv** weiterleitet; Rahmen werden nicht verändert."],
      ["Filtering Database", "Tabelle im Switch: MAC-Adresse → Port (mit Alterungs-Timer)."],
      ["Address Learning", "Trifft ein Rahmen ein, wird die **Quell**-MAC-Adresse mit dem Eingangsport eingetragen bzw. aktualisiert."],
      ["Forwarding-Regeln des Switches", "1. Ziel-MAC nachschlagen 2. gefunden: an diesen Port senden (gleicher Port wie Eingang → verwerfen) 3. nicht gefunden: an **alle Ports außer dem Eingangsport fluten**."],
      ["Probleme bei Redundanz ohne STP", "Rahmen werden mehrfach zugestellt, Switches lernen falsche Ports, Broadcasts kreisen endlos (Broadcast-Sturm)."],
      ["Spanning Tree", "Baum, der jeden Knoten erreicht, sodass zwischen zwei Knoten **genau ein Weg** existiert; nur Ports im Baum leiten weiter."],
      ["Bridge ID", "Priorität (16 Bit, manuell) + MAC-Adresse (48 Bit). Kleinste Bridge ID gewinnt."],
      ["BPDU", "Bridge Protocol Data Unit (Multicast an 01-80-C2-00-00-00): enthält Root-Bridge-ID, Root Path Cost und Bridge/Port ID des Senders."],
      ["STP Schritt 1: Root Bridge", "Jede Bridge hält sich zunächst für Root; die Bridge mit der **niedrigsten Bridge ID** wird Root, alle anderen hören auf, Root-BPDUs zu senden."],
      ["STP Schritt 2: Root Port", "Jede Nicht-Root-Bridge wählt den Port mit den **geringsten Pfadkosten zur Root** (bei Gleichstand niedrigere Port ID)."],
      ["STP Schritt 3: Designated Port", "Pro LAN-Segment wird die Bridge mit der geringsten Root Path Cost zur Designated Bridge (Gleichstand: kleinere Bridge ID); ihr Port dort ist Designated Port. Die Root Bridge hat nur Designated Ports."],
      ["Welche Ports leiten im STP weiter?", "Nur **Root Ports** und **Designated Ports**; alle anderen werden **Blocking Ports**."],
      ["Root Path Cost (RPC)", "Summe der Portkosten (abhängig von der Datenrate) auf dem Weg zur Root Bridge; Root sendet RPC = 0, jede Bridge addiert die Kosten ihres Eingangsports."],
      ["Rapid Spanning Tree", "Schnellere Variante (z. B. Hello Time 20 ms, Rekonfiguration im Bereich hunderter ms statt ~30–50 s)."],
      ["VLAN – Vorteile", "Isolation/Sicherheit, Broadcasts nur im VLAN, Organisationsstruktur abbildbar, räumlich unabhängige Arbeitsgruppen, Umzug ohne Umverkabelung."],
      ["802.1Q-Tag", "4 Byte im Ethernet-Rahmen: **TPID = 0x8100** + TCI (3 Bit User Priority, 1 Bit DEI/CFI, **12 Bit VLAN-ID**)."],
      ["Anzahl möglicher VLANs", "12 Bit → 4096 Werte; 0 und 4095 reserviert → **4094** nutzbare VLANs."],
      ["VLAN-Trunk", "Punkt-zu-Punkt-Verbindung zwischen Switches, die Rahmen **mehrerer VLANs** (getaggt) überträgt."],
      ["Natives VLAN", "VLAN, dem ein Trunk-Port **ungetaggten** Verkehr zuordnet (Abwärtskompatibilität). Empfehlung: nicht VLAN 1, sondern z. B. 99."],
      ["Default VLAN", "VLAN 1 – alle Ports nach Werksreset."],
      ["Statisches vs. dynamisches VLAN", "Statisch: Ports manuell zugeordnet. Dynamisch: Zuordnung über VMPS nach MAC/IP oder per Authentifizierung (802.1X)."],
      ["Layer-3-Switch / SVI", "Kombination aus Switch und Router; pro VLAN ein **Switch Virtual Interface** mit IP-Adresse als Standard-Gateway → Inter-VLAN-Routing."]
    ],
    quiz: [
      ["Was macht ein Switch mit einem Rahmen an eine unbekannte Ziel-MAC?", ["Verwerfen", "An alle Ports außer dem Eingang fluten", "Zurück zum Sender", "An den Router"], 1, "Fluten."],
      ["Welche MAC lernt der Switch aus einem Rahmen?", ["Ziel-MAC", "Quell-MAC", "Broadcast", "Gateway-MAC"], 1, "Quelle + Eingangsport."],
      ["Wer wird Root Bridge?", ["Höchste Bridge ID", "Niedrigste Bridge ID", "Meiste Ports", "Zufällig"], 1, "Priorität + MAC, kleinster Wert gewinnt."],
      ["Welche Ports leiten im Spanning Tree weiter?", ["Alle", "Root und Designated Ports", "Nur Blocking Ports", "Nur Root Ports"], 1, "Rest blockiert."],
      ["Wie viele Bit hat die VLAN-ID?", ["8", "12", "16", "3"], 1, "→ 4094 nutzbare VLANs."],
      ["TPID-Wert eines 802.1Q-Rahmens?", ["0x0800", "0x8100", "0x86DD", "0xFFFF"], 1, "Kennzeichnet getaggte Rahmen."],
      ["Was passiert ohne STP bei Broadcasts in einem Ring?", ["Nichts", "Sie kreisen endlos (Broadcast-Sturm)", "Sie werden verworfen", "Sie werden geroutet"], 1, "Switches fluten sie immer wieder."]
    ]
  },
  {
    id: "wlan", title: "WLAN (IEEE 802.11)",
    summary: [
      "Generationen: 802.11g (54 Mbit/s, 2,4 GHz), n/Wi-Fi 4 (MIMO, bis 600 Mbit/s), ac/Wi-Fi 5 (5 GHz, bis 7 Gbit/s), ax/Wi-Fi 6/6E (bis 11 Gbit/s, 6 GHz), be/Wi-Fi 7 (bis 23 Gbit/s).",
      "Anmeldung: **passiv** (AP sendet Beacons mit SSID → Association Request/Response) oder **aktiv** (Probe Request/Response).",
      "**CSMA/CA** statt CD: Kollisionen sind bei Funk schwer erkennbar (schwache Signale, **Hidden Station**) → Kollisionen **vermeiden**.",
      "Ablauf: Kanal **DIFS** lang frei → senden; belegt → **Random Backoff** (zählt nur bei freiem Kanal, eingefroren bei Belegung), Empfänger bestätigt nach **SIFS** mit **ACK**; kein ACK → Contention Window verdoppeln.",
      "Contention Window: 15, 31, 63, … 1023 (CWmin = 15); Backoff $= n_{rand} \\cdot t_{slot}$.",
      "**RTS/CTS**: kurze Reservierungsrahmen; CTS als Broadcast lässt alle (auch versteckte) Stationen schweigen.",
      "Overhead: DIFS/SIFS kosten ~25 % der Bruttodatenrate → **Frame Aggregation** (A-MPDU, Block ACK).",
      "802.11-Rahmen hat bis zu 4 Adressfelder (u. a. AP-MAC und Router-MAC)."
    ],
    cards: [
      ["Passives Scanning (WLAN)", "AP sendet zyklisch **Beacon Frames** mit SSID; Station sendet Association Request, AP antwortet mit Association Response."],
      ["Aktives Scanning (WLAN)", "Station sendet **Probe Request** (Broadcast), APs antworten mit Probe Response; dann Association Request/Response."],
      ["Warum kein CSMA/CD im WLAN?", "Kollisionen sind kaum erkennbar (eigenes Signal überstrahlt schwache fremde Signale) und manche gar nicht (Hidden Station) → Kollisions**vermeidung** (CA)."],
      ["Hidden Station Problem", "Zwei Stationen erreichen den AP, hören sich aber gegenseitig nicht → beide halten den Kanal für frei, Kollision am AP. Lösung: **RTS/CTS**."],
      ["CSMA/CA – Ablauf", "1. Kanal für **DIFS** frei → ganzen Rahmen senden 2. sonst Random-Backoff-Timer, läuft nur bei freiem Kanal, bei 0 senden 3. kein ACK → Backoff-Intervall vergrößern, wiederholen. Empfänger sendet ACK nach **SIFS**."],
      ["SIFS", "Short Inter-Frame Space: kürzeste Pause, z. B. vor ACK oder CTS → höchste Priorität."],
      ["DIFS", "Distributed Inter-Frame Space = SIFS + 2 · t_slot (z. B. 34 µs): Wartezeit, bevor eine Station einen neuen Datenrahmen senden darf."],
      ["Slot Time (WLAN)", "Zeit, in der eine Station ein konkurrierendes Signal sicher erkennen kann; Einheit des Backoffs."],
      ["Contention Window", "Backoff-Zufallszahl aus [0, CW]; CW = 15, 31, 63, 127, 255, 511, 1023 – nach jedem Fehlschlag nächster Wert."],
      ["Fairness beim Backoff", "Wird der Backoff durch eine andere Station unterbrochen, zählt man beim nächsten Mal **ab dem Reststand** weiter (Timer eingefroren)."],
      ["Backoff bei mehreren Rahmen hintereinander", "Ab dem zweiten Rahmen muss die Station einen Backoff durchführen, um das Medium nicht zu monopolisieren."],
      ["RTS/CTS", "Sender schickt kurzen **Request To Send** an den AP; AP antwortet mit **Clear To Send** als Broadcast → alle anderen halten sich zurück, langer Rahmen wird kollisionsfrei übertragen."],
      ["Frame Aggregation", "Mehrere MPDUs werden aneinandergehängt (Wi-Fi 4: bis 64 kB, Wi-Fi 5/6: bis 1 MB) und mit einem **Block ACK** bestätigt → weniger Overhead."],
      ["MIMO", "Multiple Input Multiple Output: mehrere Antennen senden parallele räumliche Datenströme → höhere Datenrate (ab 802.11n)."],
      ["Rogue Access Point", "Gefälschter AP mit bekannter SSID (z. B. Framework „wifiphisher“), um Clients abzufangen."]
    ],
    quiz: [
      ["Warum nutzt WLAN CSMA/CA statt CSMA/CD?", ["Höhere Datenrate", "Kollisionen sind schwer/nicht erkennbar", "Kein Medium", "Wegen MIMO"], 1, "U. a. Hidden Station."],
      ["Welche Pause ist am kürzesten?", ["DIFS", "SIFS", "Backoff", "Slot × 2"], 1, "SIFS – z. B. für ACKs."],
      ["Was löst RTS/CTS?", ["Exposed Terminal immer", "Hidden-Station-Kollisionen langer Rahmen", "Verschlüsselung", "Roaming"], 1, "CTS erreicht auch versteckte Stationen."],
      ["CW nach dem 2. Fehlschlag (Start 15)?", ["15", "31", "63", "127"], 2, "15 → 31 → 63."],
      ["Womit sucht eine Station aktiv nach APs?", ["Beacon", "Probe Request", "CTS", "BPDU"], 1, "Aktives Scanning."],
      ["Was passiert mit dem Backoff-Timer, wenn der Kanal belegt wird?", ["Neustart", "Er wird eingefroren", "Er läuft weiter", "Er verdoppelt sich"], 1, "Fortsetzung ab Reststand."]
    ]
  },
  {
    id: "mobil", title: "Mobilfunk, WAN & MPLS",
    summary: [
      "Zellfunk (4G/5G) mit **all-IP Enhanced Packet Core**.",
      "**Home Network**: Netz des Vertragsanbieters; **HSS** (Home Subscriber Service) speichert IMSI, Profil, Abrechnung, Standort.",
      "**MME** (Mobility Management Entity), **S-GW** (Serving Gateway), **P-GW** (PDN Gateway zum Internet).",
      "**Roaming**: P-GW des Heimatnetzes arbeitet mit S-GW des besuchten Netzes, MME fragt HSS ab – Voraussetzung: Roaming-Abkommen.",
      "**Handover**: Verbindung über neue Basisstation führen; Source-BS wählt Target-BS, Handover Request, Bestätigung, Pfadumschaltung.",
      "WAN: LANs über weite Entfernungen koppeln (Inter-Working Units), Konzept **Virtual Circuit**.",
      "**MPLS**: kurzes **Label** fester Länge vor dem IP-Header beschleunigt die Weiterleitung (VC-Idee), IP-Adresse bleibt erhalten; Felder Label, Exp, S, TTL."
    ],
    cards: [
      ["Home Network (Mobilfunk)", "Netz des Anbieters, mit dem man einen Vertrag hat (z. B. Telekom, O2)."],
      ["HSS", "Home Subscriber Service: Heimatdatenbank mit IMSI, Profil (Dienste, Präferenzen), Abrechnungsdaten und Standortinformation."],
      ["IMSI", "International Mobile Subscriber Identity – weltweit eindeutige Teilnehmerkennung (auf der SIM)."],
      ["MME", "Mobility Management Entity: Steuerung von Anmeldung, Authentifizierung, Mobilität/Handover im LTE-Kernnetz."],
      ["S-GW / P-GW", "Serving Gateway: Ankerpunkt für Nutzerdaten im (besuchten) Netz. PDN Gateway: Übergang ins Internet/Paketdatennetz, vergibt IP-Adresse."],
      ["Roaming", "Nutzung eines besuchten Netzes; P-GW des Heimatnetzes kommuniziert mit S-GW des besuchten Netzes, MME fragt den HSS ab. Voraussetzung: Roaming-Abkommen."],
      ["Handover", "Übergabe einer laufenden Verbindung an eine andere Basisstation (bessere Signalqualität, Lastausgleich). Source-BS wählt Target-BS, sendet Handover Request, Target bestätigt, Pfad wird umgeschaltet."],
      ["Indirektes Routing (Mobile IP)", "Home Agent empfängt Pakete an die Heimadresse und tunnelt sie zum aktuellen Aufenthaltsort; Korrespondent nutzt weiterhin die Home-IP."],
      ["Virtual Circuit", "Vor der Datenübertragung wird ein (logischer) Pfad aufgebaut; Pakete tragen nur eine kurze Kennung statt der vollen Zieladresse."],
      ["MPLS", "Multiprotocol Label Switching: Router leiten anhand eines kurzen **Labels** fester Länge weiter (schneller als Longest-Prefix-Match), IP-Header bleibt erhalten; ermöglicht Traffic Engineering und VPNs."],
      ["MPLS-Header-Felder", "Label (20 Bit), Exp/Traffic Class (3 Bit), S (Bottom of Stack, 1 Bit), TTL (8 Bit) – zwischen Schicht-2- und IP-Header."]
    ],
    quiz: [
      ["Wo ist die IMSI mit Profil gespeichert?", ["MME", "HSS", "S-GW", "Basisstation"], 1, "Home Subscriber Service."],
      ["Was ist Voraussetzung für Roaming?", ["5G", "Roaming-Abkommen", "VLAN", "MPLS"], 1, "Grundlage der technischen Verbindung P-GW ↔ S-GW."],
      ["Was beschleunigt MPLS?", ["Fehlerkorrektur", "Weiterleitung per Label", "Verschlüsselung", "Funkzugriff"], 1, "Labels fester Länge statt IP-Lookup."],
      ["Wer wählt beim Handover die Target-BS?", ["Das Handy allein", "Die Source-BS (oder MME)", "Der HSS", "Der P-GW"], 1, "Auf Basis von Messberichten."]
    ]
  },
  {
    id: "automotive", title: "Automotive Ethernet (10BASE-T1S)",
    summary: [
      "Fahrzeugnetze waren heterogen (CAN, LIN, FlexRay, MOST) → viele Technologien, schwerer Kabelbaum.",
      "Trend: von der **funktionalen** zur **zonalen Architektur** mit Ethernet als einheitlichem Netz.",
      "**10BASE-T1S** (IEEE 802.3cg): 10 Mbit/s über ein einzelnes verdrilltes Adernpaar, **Multidrop-Bus** möglich.",
      "Medienzugriff per **PLCA** (Physical Layer Collision Avoidance): jeder Knoten bekommt reihum eine **Transmit Opportunity** – kollisionsfrei, deterministisch.",
      "Anwendungsbeispiel Beleuchtung: Matrix-LEDs mit bis zu 40.000 Pixeln; 10BASE-T1S unterstützt bis 48.000 LEDs (CAN-FD < 240)."
    ],
    cards: [
      ["10BASE-T1S", "Ethernet-Variante (IEEE 802.3cg) mit 10 Mbit/s über **ein** Adernpaar (Single Pair Ethernet), auch als Multidrop-Bus für Sensoren/Aktoren im Fahrzeug."],
      ["PLCA", "Physical Layer Collision Avoidance: Knoten senden reihum in zugeteilten **Transmit Opportunities** (TO) – ein Bus-Zyklus, keine Kollisionen, garantierte Latenz."],
      ["Zonale E/E-Architektur", "Steuergeräte werden nach **Einbauort (Zonen)** statt nach Funktion organisiert, verbunden über ein Ethernet-Backbone → weniger Kabel, einfachere Software-Updates."],
      ["Warum Ethernet im Auto?", "Einheitliche Technologie statt vieler Bussysteme (CAN, LIN, FlexRay), höhere Datenraten, IP-basierte Dienste, geringeres Kabelgewicht."],
      ["10BASE-T1S vs. CAN-FD bei Beleuchtung", "10BASE-T1S kann bis zu ~48.000 LEDs ansteuern, CAN-FD unter 240 – wichtig für Matrix-Scheinwerfer mit Projektionen."]
    ],
    quiz: [
      ["Welches Verfahren regelt den Zugriff bei 10BASE-T1S?", ["CSMA/CD", "PLCA", "Token Ring", "RTS/CTS"], 1, "Transmit Opportunities reihum."],
      ["Datenrate von 10BASE-T1S?", ["1 Mbit/s", "10 Mbit/s", "100 Mbit/s", "1 Gbit/s"], 1, "Name: 10BASE."],
      ["Was kennzeichnet die zonale Architektur?", ["Ein Steuergerät pro Funktion", "Organisation nach Einbauort mit Ethernet-Backbone", "Nur CAN", "Kein Netzwerk"], 1, "Spart Kabelbaum."]
    ]
  },
  {
    id: "sicherheit", title: "Netzwerksicherheit & Kryptographie",
    summary: [
      "Schutzziele: **Vertraulichkeit**, **Authentifizierung**, **Integrität** (plus Verfügbarkeit, Zugriffskontrolle). Rollen: Alice, Bob, Angreiferin Trudy.",
      "**Symmetrisch** (gleicher Schlüssel): Caesar, monoalphabetisch, polyalphabetisch, Blockchiffren (DES, 3DES, **AES**) – schnell, aber Schlüsselverteilung.",
      "**Asymmetrisch** (Public/Private Key): **RSA** (Potenzieren mod n, langsam), Diffie-Hellman/ECDHE. Praxis: RSA/DH für den **Sitzungsschlüssel**, AES für die Daten (hybrid).",
      "**Kryptographische Hashfunktion**: Einwegfunktion, kollisionsresistent – besser als Internet-Prüfsumme. **Digitale Signatur** = Hash mit Private Key signiert → nicht fälschbar, nicht abstreitbar.",
      "**Nonce** gegen Replay-Angriffe. **Man-in-the-Middle** ohne Authentifizierung der Schlüssel → **Zertifikate** einer CA.",
      "**TLS 1.3** (RFC 8446): Handshake (Authentifikation, Krypto-Parameter, Schlüsselaustausch mit Nonces), dann verschlüsselte Kommunikation über TCP; MAC über alle Handshake-Nachrichten.",
      "Schlüsselanzahl bei N Nutzern: symmetrisch $\\frac{N(N-1)}{2}$, Public Key $2N$.",
      "CrypTool 2 visualisiert Verfahren wie AES und RSA zum Ausprobieren."
    ],
    cards: [
      ["Vertraulichkeit", "Nachricht ist vor Einsicht durch Dritte geschützt (Verschlüsselung)."],
      ["Authentifizierung", "Sender und Empfänger können die Identität des Gegenübers sicher bestätigen."],
      ["Integrität", "Nachrichten können nicht unbemerkt von Dritten verändert werden (Hash, MAC, Signatur)."],
      ["Symmetrische Verschlüsselung", "Sender und Empfänger nutzen **denselben geheimen Schlüssel** (z. B. AES). Schnell, aber Problem der sicheren Schlüsselverteilung."],
      ["Asymmetrische Verschlüsselung (Public Key)", "Schlüsselpaar: mit dem **öffentlichen** Schlüssel verschlüsseln, nur mit dem **privaten** entschlüsseln (bzw. umgekehrt für Signaturen). Keine geheime Vorabverteilung nötig, aber langsam."],
      ["Caesar-Chiffre", "Jeder Buchstabe wird um k Stellen im Alphabet verschoben – nur 25 Schlüssel, trivial zu brechen."],
      ["Monoalphabetische Substitution", "Jeder Buchstabe wird durch einen festen anderen ersetzt (26! Schlüssel) – über **Häufigkeitsanalyse** angreifbar."],
      ["Polyalphabetische Verschlüsselung", "Mehrere Substitutionen werden in einem zyklischen Muster abwechselnd verwendet (z. B. C1, C2, C2, C1, C2)."],
      ["Known-Plaintext vs. Chosen-Plaintext-Angriff", "Known: Angreifer kennt Paare aus Klartext und Chiffretext. Chosen: Angreifer kann sich **selbst gewählte** Klartexte verschlüsseln lassen."],
      ["Blockchiffre", "Verschlüsselt Blöcke fester Länge (k Bit); ideal wäre eine beliebige Permutation der $2^k$ Eingaben → $(2^k)!$ mögliche Abbildungen. Praxis: DES (56 Bit), 3DES, AES (128/192/256 Bit)."],
      ["AES", "Advanced Encryption Standard: symmetrische Blockchiffre mit 128-Bit-Blöcken; Brute Force praktisch unmöglich (Größenordnung 149 Billionen Jahre bei der Vorlesungsabschätzung)."],
      ["RSA", "Rivest, Shamir, Adleman: Schlüsselpaar aus großen Primzahlen; Ver-/Entschlüsselung durch Potenzieren modulo n. Rechenintensiv – AES ist mindestens 40× schneller."],
      ["Hybride Verschlüsselung", "Public-Key-Verfahren (RSA/Diffie-Hellman) zum Austausch eines symmetrischen **Sitzungsschlüssels**, dann schnelle AES-Verschlüsselung der Daten."],
      ["Modulo-Rechnung im Kopf: (1017 · 1006) mod 1000", "$(17 \\cdot 6) \\bmod 1000 = 102$ – man darf vorher modulo rechnen."],
      ["Schlüsselanzahl: N Nutzer, symmetrisch", "$\\binom{N}{2} = \\frac{N(N-1)}{2}$ (je Paar ein Schlüssel)."],
      ["Schlüsselanzahl: N Nutzer, Public Key", "$2N$ (je Nutzer ein Schlüsselpaar)."],
      ["Kryptographische Hashfunktion", "Bildet beliebig lange Nachricht auf festen Hashwert ab; **Einwegfunktion** (nicht umkehrbar) und **kollisionsresistent** (praktisch unmöglich, zwei Nachrichten mit gleichem Hash zu finden)."],
      ["Warum Hash besser als Internet-Prüfsumme?", "Bei der Prüfsumme kann man leicht eine andere Nachricht mit gleicher Prüfsumme konstruieren; bei einem kryptographischen Hash nicht."],
      ["Kann man einen Hash „entschlüsseln“?", "Nein – Hashfunktionen sind Einwegfunktionen, keine Verschlüsselung; man kann höchstens raten/durchprobieren."],
      ["Digitale Signatur", "Alice signiert den **Hash** der Nachricht mit ihrem privaten Schlüssel; jeder prüft mit ihrem öffentlichen Schlüssel. Eigenschaften: verifizierbar, **nicht fälschbar**, **nicht abstreitbar**."],
      ["Warum Hash signieren statt ganze Nachricht?", "Public-Key-Operationen sind teuer; der kurze Hash ist effizient zu signieren und sichert trotzdem die ganze Nachricht."],
      ["Nonce", "Zahl, die nicht vorhersagbar ist und nur **einmal** (in der Lebensdauer des Protokolls/Schlüssels) verwendet wird – schützt vor **Replay-Angriffen**."],
      ["Man-in-the-Middle-Angriff", "Trudy sitzt unbemerkt zwischen Alice und Bob, gibt sich jeweils als der andere aus und tauscht z. B. öffentliche Schlüssel aus. Abwehr: authentifizierte Schlüssel (Zertifikate)."],
      ["Zertifizierungsstelle (CA)", "Vertrauenswürdige Instanz, die die Bindung eines öffentlichen Schlüssels an eine Identität bestätigt und als **Zertifikat** digital signiert."],
      ["Zertifikat prüfen", "Mit dem (bekannten) öffentlichen Schlüssel der CA die Signatur des Zertifikats prüfen → daraus Bobs öffentlichen Schlüssel vertrauenswürdig entnehmen."],
      ["TLS", "Transport Layer Security (v1.3, RFC 8446), Nachfolger von SSL; sichert TCP (HTTPS). Phasen: Handshake (Authentifikation, Aushandlung, Schlüsselaustausch) und verschlüsselte Datenübertragung."],
      ["TLS-Handshake (vereinfacht)", "1. Client: unterstützte Verfahren + Nonce 2. Server: Auswahl + Zertifikat + Nonce 3. Client prüft Zertifikat, Schlüsselaustausch 4. beide leiten Sitzungsschlüssel ab 5./6. MAC über alle Handshake-Nachrichten (Schutz vor Manipulation)."],
      ["ECDHE", "Elliptic Curve Diffie-Hellman Ephemeral – Schlüsselaustausch mit flüchtigen Schlüsseln → **Forward Secrecy**."],
      ["CrypTool 2", "Freies Lernprogramm, mit dem man Kryptoverfahren (z. B. AES, RSA, klassische Chiffren) grafisch zusammenstecken und Schritt für Schritt nachvollziehen kann."]
    ],
    quiz: [
      ["Wie viele Schlüssel brauchen 10 Nutzer symmetrisch (paarweise)?", ["10", "20", "45", "90"], 2, "10 · 9 / 2."],
      ["Wie viele Schlüssel brauchen 10 Nutzer mit Public Key?", ["10", "20", "45", "100"], 1, "Ein Paar pro Nutzer."],
      ["(1017 · 1006) mod 1000 = ?", ["102", "1023", "17", "6"], 0, "17 · 6 = 102."],
      ["Womit signiert Alice?", ["Bobs Public Key", "Ihrem Private Key", "Ihrem Public Key", "AES-Schlüssel"], 1, "Prüfung mit ihrem Public Key."],
      ["Wozu dient eine Nonce?", ["Kompression", "Schutz vor Replay-Angriffen", "Fehlerkorrektur", "Routing"], 1, "Einmalwert pro Lebensdauer."],
      ["Warum kombiniert man RSA und AES?", ["RSA ist unsicher", "RSA für Schlüsselaustausch, AES schnell für Daten", "AES braucht RSA zum Hashen", "Gesetzlich vorgeschrieben"], 1, "Hybride Verschlüsselung."],
      ["Was schützt gegen Man-in-the-Middle beim Schlüsselaustausch?", ["Größerer Schlüssel", "Zertifikate einer CA", "Kompression", "Nonce allein"], 1, "Authentifizierung der öffentlichen Schlüssel."],
      ["Wie viele mögliche Eingabeblöcke hat eine 16-Bit-Blockchiffre?", ["16", "256", "65.536", "16!"], 2, "2¹⁶."],
      ["Monoalphabetische Chiffren knackt man typischerweise mit …", ["Brute Force über 26!", "Häufigkeitsanalyse", "Quantencomputer", "gar nicht"], 1, "Buchstabenhäufigkeiten der Sprache."]
    ]
  }
  ]
});
