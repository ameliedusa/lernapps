(window.MODULES ||= []).push({
  id: "db", title: "Datenbanken", short: "DB", icon: "🗄️",
  colors: ["#64d2ff", "#0a84ff", "#5e5ce6"],
  sub: "Prof. Heger · ER-Modell, SQL, Normalformen, Relationenalgebra",
  sources: "Vorlesungsfolien Lektion 1–9, Probe-Testat 1",
  chapters: [
  {
    id: "einfuehrung", title: "Einführung & DBMS",
    summary: [
      "Naive Datenhaltung in Dateien/Excel scheitert an **Konsistenz, Redundanz, Mehrbenutzerzugriff, Suche und Sicherheit**.",
      "Ein **DBMS** abstrahiert diese immer wiederkehrenden Probleme der Datenverwaltung.",
      "**DBS = DBMS + DB**. Der Datenbank-Host ist der Rechner, auf dem das DBMS läuft.",
      "Vorgehen: Analyse → **ER-Modell** (konzeptionell) → **logisches Modell** (Tabellen) → Implementierung mit **SQL** → Optimierung.",
      "Relationales Modell: alles sind Tabellen (Relationen), mathematisch fundiert durch die Relationenalgebra.",
      "Drei-Schichten-Architektur (extern / logisch / intern) sorgt für **Datenunabhängigkeit**.",
      "In der Vorlesung: **PostgreSQL** mit dem Client `psql`."
    ],
    cards: [
      ["Datenbankmanagementsystem (DBMS)", "Die Verwaltungssoftware, die Daten speichert, verwaltet und den Zugriff darauf regelt (z. B. PostgreSQL)."],
      ["Datenbank (DB)", "Die eigentlichen, gespeicherten Daten (die Summe aller Tabellen einer Anwendung)."],
      ["Datenbanksystem (DBS)", "Die Kombination aus DBMS und Datenbank: **DBS = DBMS + DB**."],
      ["Datenbank-Host", "Der Rechner, auf dem das DBMS läuft, z. B. `db.inftech.th-mannheim.de`."],
      ["Welche Probleme löst ein DBMS gegenüber Dateien?", "- Datenkonsistenz sicherstellen\n- Redundanz vermeiden\n- Parallelität (mehrere Benutzer gleichzeitig)\n- effizienter Zugriff auf große Datenmengen\n- Sicherheit: Zugriffsrechte und Persistenz"],
      ["Aufgaben eines DBMS (Datenstruktur)", "Integration (einheitliche Verwaltung), Operationen (speichern, ändern, löschen), Katalog/Data Dictionary, Benutzersichten, Konsistenzüberwachung."],
      ["Aufgaben eines DBMS (Sicherheit)", "Zugriffskontrolle (wer darf was?), Datensicherung (Persistenz), Transaktionen (Zusammenfassung von Änderungen)."],
      ["Data Dictionary (Katalog)", "Vom DBMS verwaltete Informationen **über** die Daten (Metadaten), z. B. Relationenschemata."],
      ["Datenmodell", "Modell der realen Welt im Kontext der Datenverwaltung: welche Daten, welche Datentypen, welche Beziehungen, welche Einschränkungen."],
      ["Datenmodelle (Arten)", "Hierarchisch (veraltet, Probleme bei n:m), Netzwerk, **relational** (Tabellen, SQL, Standard), sowie NoSQL, dokumentenorientiert, Knowledge Graphs, Vektordatenbanken."],
      ["Drei-Schichten-Architektur", "Externe Ebene (Sichten der Anwendungen), logische/konzeptionelle Ebene (Tabellen), interne/physische Ebene (Speicherung, Indizes). Ziel: **Datenunabhängigkeit**."],
      ["SQL-Teilsprachen", "**DDL** (Datendefinition: CREATE, ALTER, DROP), **DML** (Datenmanipulation: INSERT, UPDATE, DELETE), **DQL** (Anfragen: SELECT), **DCL** (Rechte, Nutzer)."],
      ["SQLite vs. PostgreSQL", "SQLite ist eine eingebettete DB ohne Client/Server-Mehrbenutzerbetrieb; PostgreSQL ist ein führendes Open-Source-Client/Server-DBMS."],
      ["Wichtige psql-Befehle", "`\\i datei.sql` Skript ausführen · `\\dt` Tabellen anzeigen · `\\d tabelle` Tabelleninfo · `\\l` Datenbanken · `\\q` beenden · `\\?` Hilfe"]
    ],
    quiz: [
      ["Was ist ein Datenbanksystem (DBS)?", ["Nur die Verwaltungssoftware", "DBMS + Datenbank", "Der Rechner, auf dem das DBMS läuft", "Eine einzelne Tabelle"], 1, "DBS = DBMS (Software) + DB (Daten). Der Rechner heißt Datenbank-Host."],
      ["Welcher SQL-Befehl gehört zur DDL?", ["INSERT", "SELECT", "ALTER TABLE", "UPDATE"], 2, "DDL definiert Schemata: CREATE, ALTER, DROP. INSERT/UPDATE sind DML, SELECT ist DQL."],
      ["Welches Datenmodell hatte Probleme mit n:m-Beziehungen und ist heute kaum verbreitet?", ["Relational", "Hierarchisch", "Dokumentenorientiert", "Vektor-DB"], 1, "Im hierarchischen Modell (Baumstruktur) lassen sich n:m-Beziehungen (Autor ↔ Buch) schlecht abbilden."],
      ["Wozu dient die Drei-Schichten-Architektur?", ["Höhere Rechenleistung", "Datenunabhängigkeit", "Verschlüsselung", "Weniger Tabellen"], 1, "Änderungen auf einer Ebene (z. B. physische Speicherung) sollen andere Ebenen (z. B. Anwendungssichten) nicht betreffen."],
      ["Mit welchem psql-Befehl lädt man ein SQL-Skript?", ["\\dt skript.sql", "\\l skript.sql", "\\i skript.sql", "\\q skript.sql"], 2, "`\\i` (include) liest die Datei und führt alle SQL-Befehle darin aus."]
    ]
  },
  {
    id: "er", title: "ER-Modellierung",
    summary: [
      "ER-Modell = **konzeptionelles**, technologieunabhängiges Modell; schafft gemeinsames Verständnis von Auftraggeber und Entwickler.",
      "Chen-Notation: **Rechteck** = Entitätstyp, **Ellipse** = Attribut, **Raute** = Beziehung, **unterstrichen** = Primärschlüssel.",
      "Attributarten: einfach, zusammengesetzt, **mehrwertig** (Doppelrahmen), **abgeleitet** (gestrichelt).",
      "Kardinalitäten (Chen): 1, C (0 oder 1), N (≥1), NC (≥0). Statt N:N schreibt man **M:N**.",
      "Heuristik: **Nomen** → Entitätstypen/Attribute, **Verben** → Beziehungen, **Adjektive** → Attribute.",
      "Rekursive Beziehungen brauchen **Rollennamen** (z. B. Chef/Angestellter).",
      "Redundanzen vermeiden: überflüssige Zyklen, abgeleitete Attribute (außer bei Rabatt/Preisänderung sinnvoll).",
      "Doppelte Linien = **existenzabhängiger** (schwacher) Entitätstyp, z. B. Raum hängt von Gebäude ab."
    ],
    cards: [
      ["Entität", "Ein individuelles, eindeutig identifizierbares Objekt, das durch Attribute (Eigenschaften) charakterisiert wird. Analogie OOP: **Objekt**."],
      ["Entitätstyp", "Schablone mit eindeutigem Namen, die gleichartige Entitäten zusammenfasst und alle Attribute festlegt. Analogie OOP: **Klasse**."],
      ["Attribut", "Besteht aus Namen und Datentyp und modelliert eine Eigenschaft. Datentypen werden bei der ER-Modellierung meist weggelassen."],
      ["Beziehung (Relationship)", "Zwei oder mehr Entitätstypen stehen miteinander in Beziehung. Auch eine Beziehung kann Attribute haben. Darstellung: Raute."],
      ["Kardinalität", "Häufigkeit, mit der ein Entitätstyp in einer Beziehung steht. Anderer Name: **Multiplizität**."],
      ["Zusammengesetztes Attribut", "Besteht aus mehreren einfachen Attributen, z. B. Adresse = Straße + PLZ + Ort."],
      ["Mehrwertiges Attribut", "Kann mehrere Werte aufnehmen (z. B. Autofarbe = rot, weiß). Darstellung: **doppelter Rahmen**."],
      ["Abgeleitetes Attribut", "Lässt sich aus anderen Attributen berechnen (Alter aus Geburtsdatum), enthält keine neue Information. Darstellung: **gestrichelter Rahmen**."],
      ["Schlüssel (ER)", "Ein oder mehrere Attribute, die eine Entität eindeutig identifizieren. Alle Attribute zusammen sind immer ein (trivialer) Schlüssel."],
      ["Schlüsselkandidat", "**Minimale** Menge von Attributen, die eine Entität eindeutig identifiziert. Es kann mehrere geben."],
      ["Primärschlüssel", "Der aus den Schlüsselkandidaten **ausgewählte** Schlüssel. Darstellung: unterstrichen."],
      ["Rekursive Beziehung", "Beziehung eines Entitätstyps mit sich selbst, z. B. Person *heiratet* Person, Mitarbeiter *leitet* Mitarbeiter. Rollennamen angeben!"],
      ["Kardinalitäten in Chen-Notation", "**1** = genau eins · **C** = keins oder eins · **N** = eins oder mehrere · **NC** = keins, eins oder mehrere"],
      ["Chen ↔ UML: 1:N", "[1,1] : [1,*]"],
      ["Chen ↔ UML: C:NC", "[0,1] : [0,*]"],
      ["Chen ↔ UML: MC:NC", "[0,*] : [0,*]"],
      ["Heuristik zum Finden von ER-Elementen", "Nomen → Entitätstypen oder Attribute · Verben → Beziehungen · Adjektive → Attribute (z. B. „stornierte Bestellung“ → Attribut Zustand)."],
      ["Homonym vs. Synonym", "**Homonym**: ein Begriff für verschiedene Dinge (Schloss). **Synonym**: mehrere Begriffe für dasselbe (Auto, Fahrzeug, KFZ)."],
      ["Wann gehört ein Attribut an die Beziehung?", "Wenn sein Wert nur für die **Kombination** der beteiligten Entitäten gilt, z. B. Artikelmenge an „Bestellung enthält Artikel“."],
      ["„is-a“-Beziehung", "Spezialisierung/Generalisierung: gemeinsame Attribute in einem allgemeinen Entitätstyp (vgl. Vererbung in OOP), z. B. Mitarbeiter → Mechaniker, Pilot."],
      ["Existenzabhängiger Entitätstyp", "Doppelte Linien: wird die übergeordnete Entität gelöscht (Gebäude), werden abhängige (Räume) mitgelöscht."],
      ["Wann ist ein redundantes Gesamtpreis-Attribut doch sinnvoll?", "Wenn Rabatte gewährt werden oder sich Artikelpreise ändern: dann lässt sich der Gesamtpreis später nicht aus den Einzelpreisen rekonstruieren."]
    ],
    quiz: [
      ["Wie wird ein mehrwertiges Attribut in Chen-Notation dargestellt?", ["Gestrichelte Ellipse", "Doppelte Ellipse", "Unterstrichen", "Raute"], 1, "Mehrwertig = doppelter Rahmen; abgeleitet = gestrichelt; Primärschlüssel = unterstrichen."],
      ["„Ein Mitarbeiter hat keins oder maximal ein Telefon.“ Welche Kardinalität hat die Telefon-Seite?", ["1", "C", "N", "NC"], 1, "C (conditional) = 0 oder 1."],
      ["Welche Wortart deutet laut Heuristik auf eine Beziehung hin?", ["Nomen", "Adjektiv", "Verb", "Artikel"], 2, "Verben wie „bestellt“, „enthält“ sind Kandidaten für Beziehungen."],
      ["Was ist ein Schlüsselkandidat?", ["Jede Attributmenge, die eindeutig ist", "Eine minimale eindeutig identifizierende Attributmenge", "Immer genau ein Attribut", "Der Fremdschlüssel"], 1, "Minimalität ist entscheidend; es kann mehrere Kandidaten geben, einer wird zum Primärschlüssel."],
      ["Welches Element ist in der Chen-Notation eine Raute?", ["Entitätstyp", "Attribut", "Beziehung", "Kardinalität"], 2, "Rechteck = Entitätstyp, Ellipse = Attribut, Raute = Beziehung."],
      ["Warum ist das Attribut „Alter“ neben „Geburtsdatum“ problematisch?", ["Es ist mehrwertig", "Es ist abgeleitet und damit redundant", "Es ist ein Schlüssel", "Es ist zusammengesetzt"], 1, "Abgeleitete Attribute enthalten keine neue Information und führen zu Redundanz."],
      ["Was braucht eine rekursive Beziehung zusätzlich?", ["Einen Fremdschlüssel", "Rollennamen", "Ein abgeleitetes Attribut", "Eine dritte Entität"], 1, "Rollen (z. B. Chef/Angestellter) machen klar, welche Seite welche Funktion hat."]
    ]
  },
  {
    id: "relmodell", title: "Relationales Modell & Schlüssel",
    summary: [
      "**Kartesisches Produkt** $A \\times B$ = alle geordneten Paare; $|A \\times B| = |A| \\cdot |B|$.",
      "Eine **Relation** ist eine Teilmenge eines kartesischen Produkts: $R \\subseteq A_1 \\times \\dots \\times A_n$, also eine Menge von Tupeln.",
      "**Relationenschema** = Tabellenkopf (Name + Attribute); **Relation** = Tabelleninhalt (Menge von Tupeln).",
      "**Datenbankschema** = alle Relationenschemata + Integritätsbedingungen; **Datenbankinstanz** = alle aktuellen Inhalte.",
      "Primärschlüssel ist immer **UNIQUE und NOT NULL**.",
      "**Fremdschlüssel** verweist auf den Primärschlüssel einer anderen Relation → **referentielle Integrität**.",
      "Notation: Primärschlüssel unterstrichen, Fremdschlüssel gestrichelt unterstrichen."
    ],
    cards: [
      ["Kartesisches Produkt (Kreuzprodukt)", "Menge aller geordneten Paare: $A \\times B = \\{(a,b) \\mid a \\in A, b \\in B\\}$. Mächtigkeit $|A|\\cdot|B|$."],
      ["Relation (mathematisch)", "Teilmenge eines kartesischen Produkts $R \\subseteq A_1 \\times \\dots \\times A_n$ – eine Menge von Tupeln."],
      ["Tupel", "Ein geordnetes Element einer Relation, entspricht einer Zeile/einem Datensatz der Tabelle."],
      ["Relationenschema", "Relationenname + Menge von Attributen, das „Schema“/die Schablone, z. B. `Studierende(Vorname, Name, MatNr)` – der Tabellenkopf."],
      ["Datenbankschema", "Menge aller Relationenschemata $S = \\{R_1, …, R_n\\}$ plus Integritätsbedingungen."],
      ["Datenbankinstanz", "Menge aller Relationen, d. h. die konkreten Inhalte aller Tabellen zu einem Zeitpunkt."],
      ["Schlüssel (relational)", "Attributmenge, die jedes **mögliche** Tupel eindeutig identifiziert – nicht nur die aktuell gespeicherten."],
      ["Fremdschlüssel", "Attribute, die auf den Primärschlüssel einer anderen Relation verweisen. Gleicher Wertebereich, nicht unbedingt gleicher Name."],
      ["Referentielle Integrität", "Jeder Wert eines Fremdschlüssels muss als Primärschlüsselwert in der referenzierten Relation vorkommen."],
      ["Surrogatschlüssel", "Künstlich eingeführter Primärschlüssel (z. B. fortlaufende ID mit SERIAL), wenn kein guter natürlicher Schlüssel existiert."],
      ["Primärschlüssel in SQL", "```sql\nCREATE TABLE studierende(\n  vorname VARCHAR(80),\n  matnr INT PRIMARY KEY\n);\n-- oder: PRIMARY KEY (a1, a2)\n```"],
      ["Fremdschlüssel in SQL", "```sql\nstg VARCHAR(5) REFERENCES studiengang(kuerzel)\n-- oder als eigene Zeile:\nFOREIGN KEY (stg) REFERENCES studiengang(kuerzel)\n```"],
      ["Zeichenketten in SQL", "In **einfache Hochkommata** setzen: `'bth'` – keine doppelten Anführungszeichen."],
      ["SQL-Kommentar", "Zwei Bindestriche: `-- Kommentar bis Zeilenende`"]
    ],
    quiz: [
      ["$|A| = 4$, $|B| = 3$. Wie viele Tupel hat $A \\times B$?", ["7", "12", "64", "81"], 1, "$|A \\times B| = |A| \\cdot |B| = 12$."],
      ["Was ist der Unterschied zwischen Relationenschema und Relation?", ["Kein Unterschied", "Schema = Tabellenkopf, Relation = Tabelleninhalt", "Schema = Inhalt, Relation = Kopf", "Relation = mehrere Tabellen"], 1, "Das Schema ist die Schablone (Attribute), die Relation die Menge der Tupel."],
      ["Welche Eigenschaften hat ein Primärschlüssel immer?", ["NULL erlaubt", "UNIQUE und NOT NULL", "Nur UNIQUE", "Muss ein INT sein"], 1, "PRIMARY KEY impliziert UNIQUE + NOT NULL."],
      ["Eine Vorlesung referenziert den Dozenten 'BTH', der nicht existiert. Was ist verletzt?", ["Erste Normalform", "Referentielle Integrität", "Atomarität", "Die Projektion"], 1, "Fremdschlüsselwerte müssen als Primärschlüssel existieren."],
      ["Welche Aussage über Fremdschlüssel stimmt?", ["Muss gleich heißen wie der Primärschlüssel", "Verweist auf einen Primärschlüssel einer anderen Relation", "Darf nie NULL sein", "Es gibt maximal einen pro Tabelle"], 1, "Name darf abweichen; es kann mehrere Fremdschlüssel geben."]
    ]
  },
  {
    id: "er2tab", title: "Vom ER-Modell zu Tabellen",
    summary: [
      "Ziele: möglichst **keine Redundanz**, wenige **NULL-Werte**, **minimale Anzahl** an Tabellen.",
      "**1. Entitätstypen → Tabellen** (Attribute werden Spalten).",
      "**2. 1:1** → beide Tabellen zusammenfassen.",
      "**3. 1:N** → Primärschlüssel der 1-Seite als **Fremdschlüssel in die N-Tabelle** (NOT NULL); Beziehungsattribute ebenfalls in die N-Tabelle.",
      "**4. N:M** → neue **Beziehungstabelle** mit Fremdschlüsseln auf beide Seiten (+ Beziehungsattribute).",
      "**5. Daumenregel**: C und NC wie N behandeln. C-Feinheiten über `UNIQUE`/`NOT NULL` am Fremdschlüssel.",
      "Mehrwertige Attribute → eigene Tabelle; **is-a** → eigene Tabellen mit FK (viele Tabellen) oder eine Tabelle (viele NULLs).",
      "Rekursion 1:1 / 1:N → Primärschlüssel als Fremdschlüssel duplizieren (ID → ID′); sonstige wie N:M.",
      "Konkrete Kardinalitäten wie [1:15] sind nicht im relationalen Modell abbildbar → Anwendungslogik/Trigger."
    ],
    cards: [
      ["Ziele bei der Abbildung ER → Tabellen", "1. wenig/keine Redundanz 2. wenige NULL-Werte 3. minimale Anzahl an Tabellen (Performance)."],
      ["Warum zuerst ein ER-Modell statt direkt Tabellen?", "Mehr Informationsgehalt (Kardinalitäten, is-a), übersichtlicher und leichter verständlich – wichtig für Kommunikation mit Stakeholdern."],
      ["Übersetzung 1:1", "Beide Tabellen zu **einer** zusammenfassen; Attribute der Beziehung kommen mit hinein. Einen Primärschlüssel wählen."],
      ["Übersetzung 1:N", "Die **N-Tabelle** bekommt den Primärschlüssel der 1-Tabelle als Fremdschlüssel (NOT NULL). Beziehungsattribute gehen in die N-Tabelle."],
      ["Übersetzung N:M", "Neue Tabelle R mit Fremdschlüsseln auf die Primärschlüssel beider Tabellen (zusammen meist Primärschlüssel von R) + Beziehungsattribute."],
      ["Daumenregel für C-Fälle", "C und NC als N betrachten und Regel 1:N bzw. N:M anwenden. Feinheiten über Constraints am Fremdschlüssel."],
      ["1:C – Option 1", "Wie 1:N: C-Tabelle bekommt FK auf die 1-Tabelle, **NOT NULL + UNIQUE** (max. ein Handy pro Mitarbeiter, jedes Handy genau einem Mitarbeiter)."],
      ["1:C – Option 2", "Tabellen zusammenfassen. Nachteil: viele NULL-Werte (Mitarbeiter ohne Handy)."],
      ["C:C – Optionen", "Option 1: wie N:M eigene Tabelle (beide FKs UNIQUE). Option 2: eine Tabelle um einen UNIQUE-Fremdschlüssel erweitern (kann NULL sein)."],
      ["Fremdschlüssel ohne NOT NULL bei 1:N", "Dann wird faktisch eine **N:C**-Beziehung umgesetzt (das Kind muss keinem Elternteil zugeordnet sein)."],
      ["Mehrwertiges Attribut in Tabellen", "In eigene Entität/Tabelle überführen (mit M:N-Beziehung), z. B. Ausstattungsmerkmale eines Fahrrads."],
      ["is-a in Tabellen", "Option 1: eigene Tabellen für Spezialisierungen mit FK auf die Generalisierung (viele Tabellen). Option 2: alles in einer Tabelle (viele NULL-Werte)."],
      ["Attribut mit eingeschränktem Wertebereich", "Nicht im relationalen Modell darstellbar, aber in SQL über CHECK, DOMAIN oder ENUM. Dynamische Liste → eigene Tabelle."],
      ["Rekursive 1:1-Beziehung", "Primärschlüssel als Fremdschlüssel duplizieren (ID → ID′), FK **NOT NULL + UNIQUE**. Beispiel: runder Tisch, rechter Nachbar."],
      ["Rekursive 1:N-Beziehung", "Primärschlüssel als FK duplizieren, FK **nicht eindeutig**. Beispiel: Mitarbeiter mit Spalte Chef."],
      ["Konkrete Kardinalität [1:15]", "Nicht ins relationale Modell transformierbar → Anwendungslogik (Programmcode oder Trigger)."],
      ["Beispiel Bestellsystem relational", "Kunde(**Kundennummer**, Name, Adresse)\nBestellung(**Bestellnummer**, Datum, Kunde→)\nBestellungArtikel(**Bestellnummer→, Artikelnummer→**, Menge)\nArtikel(**Artikelnummer**, Name)"]
    ],
    quiz: [
      ["Kunde 1:N Projekt. Wo landet der Fremdschlüssel?", ["In Kunde", "In Projekt", "In einer neuen Tabelle", "In beiden"], 1, "Die N-Seite (Projekt) bekommt den Primärschlüssel der 1-Seite als Fremdschlüssel."],
      ["Mitarbeiter N:M Projekt mit Attribut „Rolle“. Wo steht „Rolle“?", ["In Mitarbeiter", "In Projekt", "In der neuen Beziehungstabelle", "Nirgends"], 2, "Bei N:M entsteht eine Tabelle (z. B. Bearbeitung) mit beiden FKs und den Beziehungsattributen."],
      ["Wie wird eine 1:1-Beziehung im einfachsten Fall umgesetzt?", ["Neue Tabelle", "Beide Tabellen zusammenfassen", "FK in beiden Tabellen", "Gar nicht"], 1, "1:1 → zu einer Tabelle zusammenfassen."],
      ["Was bewirkt UNIQUE am Fremdschlüssel MiNr in Tabelle Firmenhandy?", ["Jedes Handy hat genau einen Mitarbeiter", "Ein Mitarbeiter hat maximal ein Handy", "Handys dürfen NULL sein", "Nichts"], 1, "UNIQUE verhindert, dass dieselbe MiNr mehrfach vorkommt → max. ein Handy pro Mitarbeiter. NOT NULL sorgt für „genau einen Mitarbeiter je Handy“."],
      ["Welche Abbildung von is-a erzeugt viele NULL-Werte?", ["Eigene Tabellen je Spezialisierung", "Alles in einer Tabelle", "N:M-Tabelle", "Keine"], 1, "In einer gemeinsamen Tabelle bleiben die Spalten der jeweils anderen Spezialisierung leer."],
      ["Wie viele Tabellen entstehen typischerweise aus Kunde 1:N Bestellung M:N Artikel?", ["2", "3", "4", "5"], 2, "Kunde, Bestellung (mit FK Kunde), Artikel und die Beziehungstabelle BestellungArtikel = 4."]
    ]
  },
  {
    id: "ddl", title: "SQL: DDL & DML",
    summary: [
      "**CREATE TABLE** legt das Schema im Data Dictionary an (leere Relation). Referenzierte Tabellen müssen vorher existieren.",
      "**ALTER TABLE**: umbenennen, Spalten hinzufügen/löschen, Constraints ändern. Im laufenden Betrieb vermeiden.",
      "**DROP TABLE** entfernt Tupel und Schema; scheitert, wenn Fremdschlüssel darauf zeigen (Reihenfolge!) – `CASCADE` löscht Abhängiges mit.",
      "Datentypen: `INT`, `SMALLINT`, `BIGINT`, `NUMERIC(p,q)` (Geld!), `FLOAT`, `CHAR(n)`, `VARCHAR(n)`, `TEXT`, `BOOLEAN`, `DATE`, `TIME`, `TIMESTAMP`, `SERIAL`.",
      "**NULL** = unbekannt → dreiwertige Logik (TRUE, FALSE, UNKNOWN). Prüfen nur mit `IS NULL`.",
      "Eigene Wertebereiche: `CREATE DOMAIN … CHECK (VALUE …)` oder `CREATE TYPE … AS ENUM (…)`.",
      "DML: `INSERT INTO`, `UPDATE … SET … WHERE`, `DELETE FROM … WHERE` – **ohne WHERE betrifft es alle Zeilen!**",
      "Referentielle Aktionen: `ON DELETE / ON UPDATE {CASCADE | SET NULL | SET DEFAULT}`."
    ],
    cards: [
      ["CREATE TABLE – Grundgerüst", "```sql\nCREATE TABLE studierende(\n  vorname VARCHAR(80),\n  nachname VARCHAR(80) NOT NULL,\n  matnr INT PRIMARY KEY\n);\n```"],
      ["ALTER TABLE – Beispiele", "```sql\nALTER TABLE a RENAME TO b;\nALTER TABLE t ADD semester INT;\nALTER TABLE t DROP semester;\nALTER TABLE t RENAME x TO y;\nALTER TABLE t ADD PRIMARY KEY (id);\nALTER TABLE t ALTER name SET NOT NULL;\n```"],
      ["DROP TABLE … CASCADE", "Löscht die Tabelle und **alle Abhängigkeiten** (z. B. Fremdschlüssel-Constraints anderer Tabellen). Vorsicht!"],
      ["Datentyp für Geldbeträge", "`NUMERIC(p,q)` bzw. `DECIMAL(p,q)` – Festkommaarithmetik, exakt. Z. B. max. 9.999,99 € → `NUMERIC(6,2)`."],
      ["NUMERIC(p,q)", "p = Genauigkeit (Gesamtzahl Stellen), q = Nachkommastellen. Exakt, aber langsamer als FLOAT."],
      ["CHAR(n) vs. VARCHAR(n) vs. TEXT", "CHAR(n): feste Länge · VARCHAR(n): maximale Länge n · TEXT: beliebig lang."],
      ["SERIAL", "Integer, der automatisch hochgezählt wird – typisch für künstliche Primärschlüssel; bei INSERT nicht angeben."],
      ["Datums-/Zeittypen", "`DATE` (Datum), `TIME` (Uhrzeit), `TIMESTAMP` (Datum + Uhrzeit). Literal z. B. `'2025-11-15'`."],
      ["NULL", "Bedeutet „leer/unbekannt“. Erfordert **dreiwertige Logik**. Prüfung nur mit `IS NULL` / `IS NOT NULL`, nie mit `= NULL`."],
      ["Dreiwertige Logik: TRUE AND UNKNOWN", "UNKNOWN"],
      ["Dreiwertige Logik: FALSE AND UNKNOWN", "FALSE"],
      ["Dreiwertige Logik: TRUE OR UNKNOWN", "TRUE"],
      ["Dreiwertige Logik: NOT UNKNOWN", "UNKNOWN"],
      ["CREATE DOMAIN", "Eigener Wertebereich mit DEFAULT und Integritätsbedingungen:\n```sql\nCREATE DOMAIN betrag AS NUMERIC(10,2)\n  CHECK (VALUE > 0.00);\n```"],
      ["ENUM", "Aufzählungstyp:\n```sql\nCREATE TYPE antrieb AS ENUM\n  ('Muskelkraft', 'Elektro');\n```"],
      ["CHECK-Constraint auf mehrere Spalten", "```sql\nCREATE TABLE k(\n  produktpreis INT,\n  servicepreis INT,\n  CHECK (produktpreis + servicepreis < 100)\n);\n```"],
      ["INSERT", "```sql\nINSERT INTO studierende VALUES ('Susi','Sinnlos',4711);\nINSERT INTO studierende (nachname, matnr)\n  VALUES ('Schmidt-Meier', 4712);\n```Reihenfolge der Werte beachten!"],
      ["INSERT mit SELECT", "Tupelmengen aus anderer Tabelle einfügen:\n```sql\nINSERT INTO studierende (vorname, matnr)\n  SELECT name, id + 23000 FROM vorname;\n```"],
      ["UPDATE", "```sql\nUPDATE studierende SET stg = 'KIB'\nWHERE matnr = 4711;\n```Ohne WHERE werden **alle** Zeilen geändert."],
      ["DELETE", "```sql\nDELETE FROM studierende WHERE stg = 'MTM';\n```Ohne WHERE werden **alle** Zeilen gelöscht. Scheitert bei verletzter referentieller Integrität."],
      ["ON DELETE CASCADE", "Wird der referenzierte Datensatz gelöscht, werden die abhängigen Datensätze automatisch mitgelöscht."],
      ["ON DELETE SET NULL", "Wird der referenzierte Datensatz gelöscht, wird der Fremdschlüssel in den abhängigen Zeilen auf NULL gesetzt."],
      ["SCHEMA in PostgreSQL", "Namensraum zur Gruppierung von Tabellen (`CREATE SCHEMA`), vermeidet Namenskonflikte. Default: `public`."]
    ],
    quiz: [
      ["Welcher Datentyp passt für Preise bis 9.999,99 €?", ["FLOAT", "INT", "NUMERIC(6,2)", "VARCHAR(7)"], 2, "6 Stellen insgesamt, davon 2 Nachkommastellen – exakte Festkommaarithmetik."],
      ["`SELECT * FROM kunde WHERE adresse = NULL;` liefert …", ["alle Kunden ohne Adresse", "einen Fehler", "immer eine leere Menge", "alle Kunden"], 2, "Vergleich mit NULL ergibt UNKNOWN, WHERE behält nur TRUE. Richtig: `IS NULL`."],
      ["Was ergibt FALSE AND UNKNOWN?", ["TRUE", "FALSE", "UNKNOWN", "NULL-Fehler"], 1, "FALSE AND x ist immer FALSE, egal was x ist."],
      ["`DELETE FROM studierende;` bewirkt …", ["Fehler, WHERE fehlt", "Löscht alle Zeilen, Tabelle bleibt", "Löscht die Tabelle", "Nichts"], 1, "Ohne WHERE werden alle Tupel gelöscht; das Schema bleibt (im Gegensatz zu DROP TABLE)."],
      ["Warum schlägt `DROP TABLE studiengang;` evtl. fehl?", ["Tabelle ist leer", "Ein Fremdschlüssel einer anderen Tabelle zeigt darauf", "Falsche Syntax", "Fehlendes WHERE"], 1, "Referentielle Integrität: erst abhängige Tabellen löschen oder CASCADE nutzen."],
      ["Womit definiert man einen eigenen Wertebereich mit Prüfung?", ["CREATE VIEW", "CREATE DOMAIN … CHECK", "CREATE INDEX", "ALTER SCHEMA"], 1, "CREATE DOMAIN name AS typ CHECK (VALUE …)."],
      ["Welche Option setzt den Fremdschlüssel beim Löschen des Elternteils auf NULL?", ["ON DELETE CASCADE", "ON DELETE SET NULL", "ON UPDATE CASCADE", "NOT NULL"], 1, "SET NULL; CASCADE würde die abhängigen Zeilen löschen."]
    ]
  },
  {
    id: "normalformen", title: "Normalformen",
    summary: [
      "Schlechte Tabellen erzeugen **Anomalien**: Einfüge-, Änderungs- und Löschanomalie.",
      "**Funktionale Abhängigkeit** $A \\to B$: zu jeder Belegung von A gibt es höchstens eine Belegung von B. Nur aus **Anwendungswissen** ableitbar, nicht aus Beispieldaten!",
      "**Voll funktional abhängig**: A → B und keine echte Teilmenge von A bestimmt B.",
      "**Armstrong-Axiome**: Reflexivität (trivial), Erweiterung, Transitivität; abgeleitet: Vereinigung, Dekomposition, Pseudotransitivität.",
      "**1NF**: nur atomare Werte (keine Listen/Tupel in Zellen).",
      "**2NF**: 1NF + jedes Nichtschlüsselattribut voll funktional abhängig von jedem Schlüsselkandidaten (keine Abhängigkeit von Teilen des Schlüssels).",
      "**3NF**: 2NF + keine funktionalen Abhängigkeiten zwischen Nichtschlüsselattributen (keine transitiven Abhängigkeiten).",
      "Zerlegung muss **verlustfrei (verbundtreu)** und **abhängigkeitserhaltend** sein. Nachteil: mehr Tabellen, mehr Joins → evtl. De-Normalisierung.",
      "**BCNF**: auch Abhängigkeiten innerhalb der Schlüsselattribute beseitigt (Beispiel Schüler/Fach/Lehrer)."
    ],
    cards: [
      ["Einfügeanomalie", "Es können Tupel eingefügt werden, die einer Abhängigkeit widersprechen (z. B. Abteilung 42 mit anderem Namen)."],
      ["Änderungsanomalie", "Eine Information steht mehrfach; wird nur ein Teil der Tupel geändert (Abteilung umbenannt), entsteht **Inkonsistenz**."],
      ["Löschanomalie", "Beim Löschen eines Tupels geht ungewollt weitere Information verloren (z. B. dass Abteilung 43 „GUI“ heißt)."],
      ["Funktionale Abhängigkeit A → B", "Zu jeder Belegung der Attribute A gibt es **maximal eine** Belegung der Attribute B. „A bestimmt B“."],
      ["Kann man funktionale Abhängigkeiten aus den Tabellendaten ablesen?", "Nein! Dafür ist **Anwendungswissen** nötig. Daten können zufällig eine Abhängigkeit vortäuschen (Name → MiNr)."],
      ["Volle funktionale Abhängigkeit", "A → B, und für **keine echte Teilmenge** A′ ⊂ A gilt A′ → B. A lässt sich nicht verkleinern."],
      ["Triviale Abhängigkeit (Reflexivität)", "Falls B ⊆ A, gilt A → B. Beispiel: {MatrNr, Name} → Name."],
      ["Erweiterungsregel", "Aus A → B folgt AC → BC und AC → B. „Zusätzliches Wissen links schadet nie.“"],
      ["Transitivität", "Aus A → B und B → C folgt A → C. Beispiel: MatrNr → PLZ, PLZ → Ort ⇒ MatrNr → Ort."],
      ["Vereinigungsregel", "Aus A → B und A → C folgt A → BC."],
      ["Dekompositionsregel", "Aus A → BC folgt A → B und A → C. Achtung: nur die **rechte** Seite darf zerlegt werden!"],
      ["Pseudotransitivität", "Aus A → B und BC → D folgt AC → D."],
      ["Hülle F⁺", "Menge aller funktionalen Abhängigkeiten, die aus F durch Anwendung der Rechenregeln ableitbar sind."],
      ["Schlüssel (Normalisierung)", "Attributmenge A mit A → M (M = alle Attribute). Minimalität nicht gefordert."],
      ["Schlüsselkandidat (Normalisierung)", "A → M **voll funktional**: minimale Schlüssel. Es kann mehrere verschieden große geben."],
      ["Kriterien zur Wahl des Primärschlüssels", "Werte ändern sich selten, wenig Speicherplatz, möglichst wenige Attribute. In der Praxis oft Surrogatschlüssel."],
      ["Schlüsselattribut", "Attribut, das in **mindestens einem** Schlüsselkandidaten vorkommt."],
      ["Nichtschlüsselattribut", "Attribut, das in **keinem** Schlüsselkandidaten vorkommt."],
      ["Erste Normalform (1NF)", "Jedes Attribut hat einen **einfachen/atomaren** Datentyp (Text, Zahl, Datum, Boolean). Listen in Zeilen, Tupel in Spalten aufteilen."],
      ["Zweite Normalform (2NF)", "1NF und jedes Nichtschlüsselattribut ist von **jedem Schlüsselkandidaten voll funktional abhängig** (nicht nur von einem Teil davon)."],
      ["Wann ist eine 1NF-Tabelle automatisch in 2NF?", "Wenn alle Schlüsselkandidaten **einelementig** sind."],
      ["Umformung in 2NF", "Für jede Teilmenge eines Schlüsselkandidaten, von der Nichtschlüsselattribute abhängen, neue Tabelle mit dieser Teilmenge + abhängigen Attributen; aus Originaltabelle entfernen."],
      ["Dritte Normalform (3NF)", "2NF und **keine funktionalen Abhängigkeiten zwischen Nichtschlüsselattributen** – alle Nichtschlüsselattribute hängen nur von Schlüsselkandidaten ab."],
      ["Umformung in 3NF", "Für jede Nichtschlüssel-Teilmenge, von der andere Nichtschlüsselattribute abhängen (AbtNr → Abteilung), neue Tabelle; bestimmende Teilmenge bleibt als FK in der Originaltabelle."],
      ["Verbundtreue (verlustfrei)", "Die ursprüngliche Information lässt sich aus der Zerlegung (per Join) wieder rekonstruieren."],
      ["Abhängigkeitserhaltung", "Auf der Zerlegung gelten dieselben funktionalen Abhängigkeiten wie im Ursprungsschema."],
      ["Nachteile der Normalisierung", "Mehr Tabellen, mehr Joins → mögliche Performance-Probleme; daher manchmal De-Normalisierung."],
      ["Boyce-Codd-Normalform (BCNF)", "Strenger als 3NF: jede Determinante ist ein Schlüsselkandidat – auch Abhängigkeiten **innerhalb** der Schlüsselattribute (Lehrer → Fach) werden beseitigt."],
      ["Beispiel Versicherung in 3NF", "Person(**PersID**, Name, Vorname)\nVersicherung(**PersID, KFZZeichen**)\nVersichertesAuto(**KFZZeichen**, Baujahr, Modell)\nAutomodelle(**Modell**, Hersteller)"]
    ],
    quiz: [
      ["Tabelle mit Schlüssel {MiNr, ProNr} und MiNr → Name. Welche Normalform ist verletzt?", ["1NF", "2NF", "3NF", "Keine"], 1, "Name hängt nur von einem Teil des Schlüssels ab → nicht voll funktional abhängig → keine 2NF."],
      ["MiNr → AbtNr, AbtNr → Abteilung (Schlüssel MiNr). Welche Normalform fehlt?", ["1NF", "2NF", "3NF", "Alle erfüllt"], 2, "Transitive Abhängigkeit zwischen Nichtschlüsselattributen (AbtNr → Abteilung) verletzt die 3NF."],
      ["Eine Zelle enthält „Scheibenbremse, Federgabel“. Verletzt ist …", ["1NF", "2NF", "3NF", "BCNF nur"], 0, "Listen in Zellen sind nicht atomar → keine 1NF."],
      ["Aus {MatrNr, KursNr} → Note folgt …", ["MatrNr → Note", "KursNr → Note", "{MatrNr, KursNr, Name} → Note", "Note → MatrNr"], 2, "Erweiterung links ist immer erlaubt. Die linke Seite zerlegen ist falsch."],
      ["Aus MatrNr → PLZ und PLZ → Ort folgt nach welcher Regel MatrNr → Ort?", ["Vereinigung", "Transitivität", "Dekomposition", "Reflexivität"], 1, "A → B, B → C ⇒ A → C."],
      ["Woraus erkennt man funktionale Abhängigkeiten sicher?", ["Aus den gespeicherten Daten", "Aus Anwendungswissen", "Aus den Datentypen", "Aus dem Tabellennamen"], 1, "Konkrete Daten können Abhängigkeiten vortäuschen."],
      ["Eine 1NF-Tabelle hat nur den Schlüsselkandidaten {ID}. Dann ist sie sicher …", ["in 2NF", "in 3NF", "in BCNF", "nicht in 2NF"], 0, "Einelementige Schlüsselkandidaten → es gibt keine echte Teilmenge → automatisch 2NF."],
      ["Welche Anomalie: Abteilung umbenennen, aber nur in einigen Zeilen?", ["Einfügeanomalie", "Änderungsanomalie", "Löschanomalie", "Keine"], 1, "Teilweise Änderung redundanter Daten → Inkonsistenz."]
    ]
  },
  {
    id: "relalg", title: "Relationenalgebra",
    summary: [
      "Theoretisches Fundament relationaler DBs (Codd, 1970). Operationen bilden **Relationen auf Relationen** ab (abgeschlossen).",
      "**Projektion** $\\pi$: Spalten ausblenden (Mengen → keine Duplikate).",
      "**Selektion** $\\sigma$: Zeilen ausblenden, Bedingungen mit $\\wedge$ (AND), $\\vee$ (OR), NOT.",
      "**Umbenennung** $\\beta$: Attribute umbenennen.",
      "**Natürlicher Verbund** $\\bowtie$: verknüpft über gleichnamige Spalten mit gleichen Werten. Ohne gemeinsame Attribute → **kartesisches Produkt**!",
      "Mengenoperationen ∪, \\, ∩ nur bei **vereinigungsverträglichen** Relationen; $R \\cap S = R - (R - S)$.",
      "Minimale Algebra: π, σ, ⋈, β, ∪, \\ (vollständig und unabhängig).",
      "SQL SELECT implementiert die Relationenalgebra + Erweiterungen (Aggregate, GROUP BY, ORDER BY) – arbeitet aber mit **Multimengen**."
    ],
    cards: [
      ["Projektion π", "Menge aller Tupel, eingeschränkt auf die angegebenen Attribute → **Spalten ausblenden**. SQL: `SELECT DISTINCT A FROM R`."],
      ["Selektion σ", "Menge aller Tupel, die die Bedingung erfüllen → **Zeilen ausblenden**. SQL: `SELECT * FROM R WHERE …`."],
      ["Umbenennung β", "$\\beta[B \\leftarrow A](R)$ benennt Attribut A in B um. SQL: `SELECT A AS B FROM R`."],
      ["Natürlicher Verbund ⋈", "Teilmenge des kartesischen Produkts: verknüpft über **gleichnamige** Attribute mit gleichen Werten. SQL: `NATURAL JOIN`."],
      ["Entartung des Verbunds", "Haben R und S **keine** gleichnamigen Attribute, wird $r \\bowtie s = r \\times s$ (kartesisches Produkt)."],
      ["Eigenschaften des Verbunds", "Kommutativ ($r \\bowtie s = s \\bowtie r$), assoziativ, und Informationsverlust möglich: $\\pi_R(r \\bowtie s) \\subseteq r$."],
      ["Vereinigungsverträglich", "Gleiche Anzahl Attribute mit jeweils gleichen Wertebereichen – Voraussetzung für ∪, \\, ∩."],
      ["Vereinigung ∪ in SQL", "`R UNION S` (entfernt Duplikate; `UNION ALL` behält sie)."],
      ["Differenz \\ in SQL", "`R EXCEPT S`"],
      ["Schnitt ∩ in SQL", "`R INTERSECT S`; ableitbar: $R \\cap S = R - (R - S)$."],
      ["Kreuzprodukt in SQL", "`R CROSS JOIN S` oder `FROM R, S`."],
      ["Minimale Relationenalgebra", "π, σ, ⋈, β, ∪, \\ – **vollständig** (so mächtig wie jede andere Menge) und **unabhängig** (kein Operator verzichtbar)."],
      ["Algebra (allgemein)", "Definiert Rechenregeln (Operationen) auf bestimmten Elementen – hier: Rechnen mit Relationen."],
      ["Ausdruck: Welche Prüfungen hat Student 1234 geschrieben?", "$\\pi_{Name}(\\sigma_{Student = 1234}(Pruefung))$"]
    ],
    quiz: [
      ["Welcher Operator blendet Zeilen aus?", ["π Projektion", "σ Selektion", "β Umbenennung", "⋈ Verbund"], 1, "Selektion filtert Tupel nach einer Bedingung."],
      ["Was ergibt $\\pi_{Autor}(buch) \\bowtie \\pi_{Name}(ausleihe)$?", ["Leere Menge", "Kartesisches Produkt", "Nur gemeinsame Autoren", "Fehler"], 1, "Keine gleichnamigen Attribute → Verbund entartet zum Kreuzprodukt."],
      ["Welche SQL-Entsprechung hat die Differenz?", ["UNION", "INTERSECT", "EXCEPT", "MINUS JOIN"], 2, "R EXCEPT S."],
      ["Warum ist ∩ nicht in der minimalen Relationenalgebra?", ["Es ist nicht berechenbar", "Es lässt sich als R − (R − S) ausdrücken", "SQL kennt es nicht", "Es ist nicht kommutativ"], 1, "Der Schnitt ist durch die Differenz simulierbar."],
      ["Was ist ein Unterschied zwischen Relationenalgebra und SQL?", ["SQL kennt keine Joins", "SQL arbeitet mit Multimengen (Duplikate möglich)", "Relationenalgebra kennt Aggregate", "Kein Unterschied"], 1, "Relationen sind Mengen; SQL-Ergebnisse sind Bags – daher DISTINCT."]
    ]
  },
  {
    id: "select", title: "SQL SELECT: Filtern & Sortieren",
    summary: [
      "Schreibreihenfolge: `SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY – LIMIT`.",
      "Auswertungsreihenfolge: **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT**.",
      "Folge: Alias aus SELECT gilt **nicht in WHERE**, aber in ORDER BY; Aggregate **nie in WHERE**.",
      "`DISTINCT` entfernt Duplikate (SQL liefert Bags).",
      "WHERE-Operatoren: `= <> < > <= >=`, `BETWEEN a AND b` (inklusive), `IN (…)`, `LIKE` (`%` beliebig viele, `_` genau ein Zeichen), `IS [NOT] NULL`, `AND OR NOT` (Klammern!).",
      "WHERE behält nur Zeilen mit **TRUE** – UNKNOWN fliegt raus (z. B. `adresse <> 'Mannheim'` bei NULL).",
      "`ORDER BY a ASC, b DESC` – DESC gilt nur für die Spalte davor; NULL steht in PostgreSQL bei ASC am Ende.",
      "`ORDER BY … LIMIT 1` ist riskant bei Gleichstand."
    ],
    cards: [
      ["Auswertungsreihenfolge einer SELECT-Anfrage", "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT"],
      ["Warum funktioniert `WHERE rabatt < 20` mit Alias `rabatt` aus SELECT nicht?", "WHERE wird **vor** SELECT ausgewertet – der Alias existiert dort noch nicht. ORDER BY sieht den Alias dagegen."],
      ["DISTINCT", "Entfernt doppelte Zeilen aus dem Ergebnis, z. B. `SELECT DISTINCT adresse FROM Kunde;`"],
      ["BETWEEN", "Bereichsabfrage **inklusive** Grenzen: `WHERE preis BETWEEN 20 AND 30`."],
      ["IN", "Wert aus einer Liste: `WHERE adresse IN ('Heidelberg', 'Karlsruhe')`."],
      ["LIKE-Platzhalter", "`%` = beliebig viele Zeichen, `_` = genau ein Zeichen."],
      ["LIKE 'B%'", "beginnt mit B"],
      ["LIKE '%er'", "endet auf „er“"],
      ["LIKE '_a%'", "zweiter Buchstabe ist a"],
      ["NOT LIKE '%@%'", "enthält kein @"],
      ["Spalte umbenennen", "`SELECT name AS nachname FROM Kunde;`"],
      ["Berechnete Spalte", "`SELECT bezeichnung, ROUND(preis*0.8, 2) AS angebot FROM Artikel;`"],
      ["Konstante Spalte", "`SELECT 'Germany' AS land, name FROM Kunde;`"],
      ["ORDER BY mit mehreren Kriterien", "`ORDER BY adresse ASC, name DESC` – bei gleicher Adresse entscheidet der Name absteigend. ASC ist Standard."],
      ["LIMIT n", "Nur die ersten n Zeilen (PostgreSQL). Bei „der/die meisten“ riskant, weil Gleichstände wegfallen."],
      ["Warum fehlt Bohli bei `WHERE adresse <> 'Mannheim'`?", "Bohlis Adresse ist NULL → Vergleich ergibt UNKNOWN → Zeile fliegt raus."],
      ["Tabellen-Alias", "`SELECT K.name FROM Kunde AS K;` – bei mehreren Tabellen immer qualifizieren, vermeidet „column reference is ambiguous“."]
    ],
    quiz: [
      ["Welche Klausel wird zuerst ausgewertet?", ["SELECT", "WHERE", "FROM", "ORDER BY"], 2, "FROM (inkl. JOINs) liefert zuerst die Zeilenbasis."],
      ["Welches Muster findet Namen, deren zweiter Buchstabe „a“ ist?", ["'a%'", "'%a'", "'_a%'", "'%a%'"], 2, "_ = genau ein beliebiges Zeichen, dann a, dann beliebig viel."],
      ["Wo darf der SELECT-Alias `rabatt` verwendet werden?", ["In WHERE", "In ORDER BY", "In FROM", "Nirgends"], 1, "ORDER BY wird nach SELECT ausgewertet."],
      ["`BETWEEN 20 AND 30` enthält 30?", ["Ja", "Nein", "Nur bei INT", "Nur mit DISTINCT"], 0, "BETWEEN schließt beide Grenzen ein."],
      ["Wie prüft man korrekt auf fehlende Adresse?", ["adresse = NULL", "adresse IS NULL", "adresse = ''", "NOT adresse"], 1, "Nur IS NULL liefert TRUE für NULL-Werte."],
      ["`ORDER BY a, b DESC` sortiert …", ["a und b absteigend", "a aufsteigend, b absteigend", "a absteigend, b aufsteigend", "nur nach b"], 1, "DESC gilt nur für die unmittelbar davor stehende Spalte."]
    ]
  },
  {
    id: "joins", title: "SQL Joins",
    summary: [
      "**CROSS JOIN** = kartesisches Produkt (jede Zeile mit jeder) – fast nie gewollt.",
      "**NATURAL JOIN** verbindet über alle gleichnamigen Spalten – Falle: keine gleichen Namen → Kreuzprodukt, zu viele → falscher Join.",
      "**JOIN … ON** mit expliziter Bedingung ist die sichere Wahl.",
      "Faustregel: **n Tabellen → n − 1 Join-Bedingungen**; Join-Pfad immer über Fremdschlüssel → Primärschlüssel.",
      "**INNER JOIN** nur Zeilen mit Partner; **LEFT/RIGHT/FULL OUTER JOIN** behalten Zeilen ohne Partner (mit NULL).",
      "Bei LEFT JOIN gehört eine Bedingung auf die rechte Tabelle in **ON**, nicht in WHERE (sonst faktisch INNER JOIN).",
      "**Anti-Join** („alle, die nichts haben“): LEFT JOIN + `IS NULL`, `NOT EXISTS` oder `NOT IN` (Achtung NULL!).",
      "**Self Join**: dieselbe Tabelle zweimal mit Aliasen; `K1.kid < K2.kid` liefert jedes Paar genau einmal."
    ],
    cards: [
      ["CROSS JOIN", "Kartesisches Produkt: jede Zeile mit jeder (4 × 3 = 12 Zeilen). Gleich: `FROM Kunde, Bestellung`."],
      ["NATURAL JOIN – Gefahr", "Verbindet automatisch über **alle** gleichnamigen Spalten. Keine gleichen Namen → Kreuzprodukt; zu viele (z. B. `name`) → falscher Join."],
      ["JOIN … ON", "```sql\nSELECT K.name, B.datum\nFROM Kunde K JOIN Bestellung B\n  ON K.kid = B.kunde;\n```"],
      ["Faustregel Join-Bedingungen", "n Tabellen → **n − 1** Join-Bedingungen. Fehlt eine, entsteht unbemerkt ein Kreuzprodukt."],
      ["INNER JOIN", "Liefert nur Zeilen, die in **beiden** Tabellen einen Partner haben."],
      ["LEFT (OUTER) JOIN", "Alle Zeilen der **linken** Tabelle, auch ohne Partner (rechte Spalten dann NULL)."],
      ["RIGHT / FULL JOIN", "RIGHT: alle Zeilen der rechten Tabelle. FULL: alle Zeilen beider Tabellen."],
      ["LEFT JOIN + Bedingung auf rechte Tabelle", "Gehört in **ON**. In WHERE würden die NULL-Zeilen wieder rausfliegen → faktisch INNER JOIN."],
      ["Anti-Join: Kunden ohne Bestellung (LEFT JOIN)", "```sql\nSELECT K.name\nFROM Kunde K LEFT JOIN Bestellung B\n  ON K.kid = B.kunde\nWHERE B.bid IS NULL;\n```"],
      ["Anti-Join mit NOT EXISTS", "```sql\nSELECT K.name FROM Kunde K\nWHERE NOT EXISTS (\n  SELECT * FROM Bestellung B\n  WHERE B.kunde = K.kid);\n```"],
      ["NOT IN und NULL", "Enthält die Subquery ein NULL, liefert `NOT IN` **gar nichts**. Notfalls `WHERE kunde IS NOT NULL` ergänzen."],
      ["Self Join", "Dieselbe Tabelle zweimal mit verschiedenen Aliasen, z. B. Kunden in derselben Stadt:\n```sql\nSELECT K1.name, K2.name\nFROM Kunde K1 JOIN Kunde K2\n  ON K1.adresse = K2.adresse\nWHERE K1.kid < K2.kid;\n```"],
      ["Warum `K1.kid < K2.kid` beim Self Join?", "Ohne Bedingung: jeder mit sich selbst; mit `<>`: jedes Paar doppelt; mit `<`: **jedes Paar genau einmal**. Auf dem PK vergleichen."],
      ["Mehrere Tabellen joinen", "```sql\nSELECT A.bezeichnung, BP.menge\nFROM Kunde K\nJOIN Bestellung B ON K.kid = B.kunde\nJOIN Bestellposten BP ON B.bid = BP.bid\nJOIN Artikel A ON BP.aid = A.aid\nWHERE K.name = 'Hastenteufel';\n```"],
      ["Wann DISTINCT nach einem Join?", "Wenn ein 1:N-Join dieselbe Zeile mehrfach liefert, z. B. Kunden mit mehreren Bestellungen."]
    ],
    quiz: [
      ["Kunde (4 Zeilen) CROSS JOIN Bestellung (3 Zeilen) liefert …", ["3 Zeilen", "4 Zeilen", "7 Zeilen", "12 Zeilen"], 3, "Kreuzprodukt: 4 · 3 = 12."],
      ["Du joinst 4 Tabellen. Wie viele Join-Bedingungen brauchst du mindestens?", ["2", "3", "4", "5"], 1, "n − 1 = 3."],
      ["Alle Kunden inkl. derer ohne Bestellung – welcher Join?", ["INNER JOIN", "LEFT JOIN (Kunde links)", "CROSS JOIN", "NATURAL JOIN"], 1, "LEFT JOIN behält alle Zeilen der linken Tabelle."],
      ["`... LEFT JOIN Bestellung B ON ... WHERE B.datum > '2023-01-01'` – Problem?", ["Keins", "Wird faktisch zum INNER JOIN", "Syntaxfehler", "Liefert Kreuzprodukt"], 1, "Zeilen ohne Partner haben B.datum = NULL → UNKNOWN → fallen raus. Bedingung in ON verschieben."],
      ["Warum liefert `WHERE kid NOT IN (SELECT kunde FROM Bestellung)` evtl. nichts?", ["kid ist PK", "Die Subquery enthält NULL", "NOT IN ist veraltet", "Es fehlt DISTINCT"], 1, "x NOT IN (…, NULL) ist nie TRUE."],
      ["Self Join „gleiche Stadt“: welche Bedingung liefert jedes Paar genau einmal?", ["K1.kid = K2.kid", "K1.kid <> K2.kid", "K1.kid < K2.kid", "K1.name < K2.name"], 2, "Mit < wird jedes ungeordnete Paar nur einmal ausgegeben; PK statt Name, da Namen doppelt sein können."]
    ]
  },
  {
    id: "aggregation", title: "Aggregation & GROUP BY",
    summary: [
      "Aggregatfunktionen: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` – fassen viele Zeilen zu einem Wert zusammen.",
      "`COUNT(*)` zählt Zeilen, `COUNT(spalte)` ignoriert NULL, `COUNT(DISTINCT spalte)` ohne NULL und Duplikate. AVG/SUM/MIN/MAX ignorieren NULL.",
      "**GROUP BY**: erst teilen, dann rechnen – jede Gruppe wird zu genau **einer** Ergebniszeile. NULL bildet eine eigene Gruppe.",
      "**Goldene Regel**: Im SELECT nur gruppierte Spalten und Aggregatfunktionen.",
      "Nach dem **Schlüssel** gruppieren (plus Ausgabespalten) – nur nach Name fasst Namensvettern zusammen.",
      "**WHERE** filtert Zeilen (vor dem Gruppieren), **HAVING** filtert Gruppen (Aggregat-Bedingungen).",
      "„je“ / „pro“ in der Aufgabe → gruppieren."
    ],
    cards: [
      ["COUNT(*) vs. COUNT(spalte)", "`COUNT(*)` zählt alle Zeilen; `COUNT(spalte)` zählt nur Zeilen, in denen die Spalte **nicht NULL** ist."],
      ["COUNT(DISTINCT adresse)", "Anzahl verschiedener Adressen – ohne NULL und ohne Duplikate."],
      ["Aggregat ohne GROUP BY", "Liefert genau **eine** Ergebniszeile, z. B. `SELECT MAX(preis) FROM Artikel;`"],
      ["Fehler: `SELECT bezeichnung, AVG(preis) FROM Artikel;`", "Normale Spalte neben Aggregat ohne GROUP BY ist nicht erlaubt. Lösung: GROUP BY oder Subquery."],
      ["Goldene Regel von GROUP BY", "Im SELECT dürfen nur **gruppierte Spalten** und **Aggregatfunktionen** stehen."],
      ["Bestellungen je Kunde", "```sql\nSELECT K.kid, K.name, COUNT(*)\nFROM Kunde K JOIN Bestellung B\n  ON K.kid = B.kunde\nGROUP BY K.kid, K.name;\n```"],
      ["WHERE vs. HAVING", "WHERE: Bedingung an **einzelne Zeilen** (früher, schneller). HAVING: Bedingung an **Gruppen** (Aggregat). Faustregel: Aggregat in der Bedingung → HAVING."],
      ["Kunden mit mehr als einer Bestellung", "```sql\nSELECT kunde, COUNT(*)\nFROM Bestellung\nGROUP BY kunde\nHAVING COUNT(*) > 1;\n```"],
      ["Wie behandelt GROUP BY NULL-Werte?", "NULL bildet eine **eigene Gruppe**."],
      ["Fehlermeldung „column must appear in the GROUP BY clause“", "Eine Spalte im SELECT ist weder gruppiert noch aggregiert."],
      ["Wer hat am meisten? (robust)", "```sql\nSELECT aid, COUNT(*) AS anz\nFROM Bestellposten\nGROUP BY aid\nHAVING COUNT(*) >= ALL (\n  SELECT COUNT(*) FROM Bestellposten\n  GROUP BY aid);\n```Zeigt bei Gleichstand alle Gewinner."]
    ],
    quiz: [
      ["Eine Spalte enthält 5 Zeilen, davon 2 NULL. Was liefert COUNT(spalte)?", ["5", "3", "2", "NULL"], 1, "COUNT(spalte) ignoriert NULL-Werte."],
      ["Wo steht `COUNT(*) > 1`?", ["WHERE", "HAVING", "SELECT", "FROM"], 1, "Aggregatbedingungen gehören in HAVING."],
      ["Warum besser nach `K.kid, K.name` statt nur `K.name` gruppieren?", ["Schneller", "Namensvettern würden zusammengefasst", "Syntaktisch Pflicht", "Wegen NULL"], 1, "Nur der Schlüssel identifiziert einen Kunden eindeutig."],
      ["Welche Aussage zu HAVING stimmt?", ["Ersetzt WHERE immer", "Filtert Gruppen nach dem GROUP BY", "Wird vor FROM ausgewertet", "Darf keine Aggregate enthalten"], 1, "HAVING filtert Gruppen; ohne GROUP BY wenig sinnvoll."],
      ["Warum ist `ORDER BY anz DESC LIMIT 1` für „häufigster Artikel“ riskant?", ["Falsche Sortierung", "Bei Gleichstand wird nur einer gezeigt", "LIMIT gibt es nicht", "COUNT ist falsch"], 1, ">= ALL oder Vergleich mit MAX in einer Subquery liefert alle Spitzenreiter."]
    ]
  },
  {
    id: "subqueries", title: "Subqueries, CASE & Views",
    summary: [
      "Subqueries nach **SELECT** (skalar, genau ein Wert), **WHERE** (Wert/Liste), **FROM** (wie Tabelle, Alias Pflicht), **HAVING** (Gruppe vs. Gesamtwert).",
      "Operatoren: `=`/`>` (genau ein Wert), `IN`, `>= ALL`, `< ANY`, `EXISTS`. `=` mit mehrzeiliger Subquery → Fehler, dann `IN`.",
      "**Korrelierte Subquery** greift auf die äußere Anfrage zu, läuft einmal pro äußerer Zeile (wie verschachtelte for-Schleife).",
      "**CASE WHEN … THEN … ELSE … END** = if-then-else in SQL. Erster passender WHEN gewinnt, ohne ELSE → NULL.",
      "**VIEW** = gespeicherte Anfrage, verhält sich wie Tabelle, wird bei jeder Nutzung neu berechnet (keine Datenkopie).",
      "Views: externes Schema, Wiederverwendung, Zugriffskontrolle. `WITH CHECK OPTION` gegen „unsichtbare“ Inserts.",
      "Komplexe Queries so lesen, wie die DB auswertet: FROM → WHERE → GROUP BY → HAVING (Subquery von innen nach außen) → SELECT → ORDER BY."
    ],
    cards: [
      ["Skalare Subquery im SELECT", "Muss **genau einen Wert** liefern:\n```sql\nSELECT bezeichnung,\n ROUND(preis / (SELECT AVG(preis) FROM Artikel) * 100)\n FROM Artikel;\n```"],
      ["Subquery in WHERE", "```sql\nSELECT * FROM Artikel\nWHERE preis > (SELECT AVG(preis) FROM Artikel);\n```"],
      ["Subquery in FROM", "Wird wie eine Tabelle behandelt – **Alias ist Pflicht**: `… JOIN (SELECT …) AS U ON …`"],
      ["Subquery in HAVING", "Gruppe mit Gesamtwert vergleichen:\n```sql\nSELECT aid, AVG(menge) FROM Bestellposten\nGROUP BY aid\nHAVING AVG(menge) >\n  (SELECT AVG(menge) FROM Bestellposten);\n```"],
      ["IN (Subquery)", "Wert kommt in der Ergebnisliste vor: `kid IN (SELECT kunde FROM Bestellung)`."],
      ["ALL", "Bedingung gilt für **jeden** Wert: `preis >= ALL (SELECT preis FROM Artikel)` → teuerster Artikel."],
      ["ANY", "Bedingung gilt für **mindestens einen** Wert: `preis < ANY (SELECT preis FROM Artikel)`."],
      ["EXISTS", "TRUE, wenn die Subquery **mindestens eine Zeile** liefert."],
      ["`=` mit Subquery, die mehrere Zeilen liefert", "Fehler! Stattdessen `IN` verwenden."],
      ["Korrelierte Subquery", "Innere Anfrage referenziert die äußere (z. B. `P1.vorname`), läuft **einmal pro äußerer Zeile** und ist allein nicht ausführbar."],
      ["CASE (Bedingungsform)", "```sql\nSELECT name,\n  CASE WHEN adresse = 'Mannheim'\n       THEN 'lokal' ELSE 'regional'\n  END AS kategorie\nFROM Kunde;\n```"],
      ["CASE-Regeln", "END nicht vergessen · alle Zweige gleicher Typ · ohne ELSE → NULL · erster passender WHEN gewinnt."],
      ["CASE mit NULL", "`NULL = 'Mannheim'` ist UNKNOWN → landet im **ELSE**-Zweig."],
      ["VIEW", "Gespeicherte Anfrage, die sich wie eine Tabelle verhält; wird bei jeder Nutzung **neu berechnet** (keine Kopie).\n```sql\nCREATE VIEW Bestseller AS\n SELECT aid, SUM(menge) AS gesamt\n FROM Bestellposten GROUP BY aid;\n```"],
      ["Wozu Views?", "Externes Schema (Anwendungen sehen nur, was sie brauchen), Wiederverwendung komplexer Anfragen, Zugriffskontrolle."],
      ["WITH CHECK OPTION", "Verhindert Einfügen/Ändern über einen View, wenn die Zeile danach im View nicht sichtbar wäre."]
    ],
    quiz: [
      ["Was muss eine Subquery im SELECT-Teil liefern?", ["Eine Tabelle", "Genau einen Wert", "Eine Liste", "Mindestens eine Zeile"], 1, "Skalare Subquery: ein Wert pro Ausgabezeile."],
      ["`preis >= ALL (SELECT preis FROM Artikel)` findet …", ["den billigsten Artikel", "den/die teuersten Artikel", "alle Artikel", "keinen"], 1, "Nur der Maximalpreis ist ≥ allen Preisen."],
      ["Was passiert bei `WHERE kid = (SELECT kunde FROM Bestellung)` mit mehreren Ergebniszeilen?", ["Erster Wert wird genommen", "Fehler", "Leeres Ergebnis", "Wie IN"], 1, "= erwartet genau einen Wert → IN verwenden."],
      ["Was liefert CASE ohne ELSE, wenn kein WHEN passt?", ["0", "Leerstring", "NULL", "Fehler"], 2, "Fehlender ELSE-Zweig ergibt NULL."],
      ["Speichert ein VIEW die Daten?", ["Ja, als Kopie", "Nein, er wird bei jeder Nutzung neu berechnet", "Nur bei UNION", "Nur mit INDEX"], 1, "Ein View ist eine gespeicherte Anfrage."],
      ["Was kennzeichnet eine korrelierte Subquery?", ["Sie steht im FROM", "Sie referenziert Spalten der äußeren Anfrage", "Sie enthält GROUP BY", "Sie nutzt UNION"], 1, "Deshalb wird sie pro äußerer Zeile ausgeführt."],
      ["Subquery im FROM-Teil braucht zwingend …", ["DISTINCT", "einen Alias", "ORDER BY", "LIMIT"], 1, "`(SELECT …) AS U`."]
    ]
  },
  {
    id: "testat", title: "Testat-Training (Fahrrad-Shop)",
    summary: [
      "Probe-Testat 1: aus einem ER-Modell Tabellen erzeugen (7P), mit Daten füllen (2P), alles löschen (1P).",
      "Skript `Nachname.sql`, muss **syntaktisch korrekt durchlaufen** – sonst 0 Punkte. Vor jeder Anfrage `-- Nr.`, jede mit `;` beenden.",
      "Antrieb nur Muskelkraft/Elektro → **ENUM** oder DOMAIN mit CHECK. Preis max. 9.999,99 € → `NUMERIC(6,2)`. Datum → `DATE`.",
      "Kunde-kauft-Fahrrad ohne eigene Tabelle → FK `kunde` in Fahrrad (darf NULL sein, solange nicht verkauft).",
      "Händler-verkauft und Hersteller-baut **1:N statt C:N** → Fremdschlüssel `NOT NULL`.",
      "Watchlist (N:M mit Attributen Preis, Datum) → eigene Tabelle; Ausstattung (mehrwertig) → eigene Tabelle(n).",
      "Löschen: Tabellen in **umgekehrter Abhängigkeitsreihenfolge** droppen, danach Domains/Typen."
    ],
    cards: [
      ["Typ für Antrieb (Muskelkraft/Elektro)", "```sql\nCREATE TYPE antrieb_t AS ENUM\n  ('Muskelkraft', 'Elektro');\n```"],
      ["Preis-Domain bis 9.999,99 €", "```sql\nCREATE DOMAIN preis_t AS NUMERIC(6,2)\n  CHECK (VALUE >= 0);\n```"],
      ["Fahrrad-Tabelle (1:N-Beziehungen erzwingen)", "```sql\nCREATE TABLE fahrrad(\n  fid SERIAL PRIMARY KEY,\n  antrieb antrieb_t,\n  preis preis_t,\n  hersteller INT NOT NULL REFERENCES hersteller(hid),\n  haendler INT NOT NULL REFERENCES haendler(hid),\n  kunde INT REFERENCES kunde(kid) -- kauft, ohne eigene Tabelle\n);\n```"],
      ["Watchlist-Tabelle", "```sql\nCREATE TABLE watchlist(\n  kunde INT REFERENCES kunde(kid),\n  fahrrad INT REFERENCES fahrrad(fid),\n  preis preis_t,\n  datum DATE,\n  PRIMARY KEY (kunde, fahrrad)\n);\n```"],
      ["Ausstattung (mehrwertiges Attribut)", "Eigene Tabelle `ausstattung(aid, bezeichnung)` + Zuordnungstabelle `fahrrad_ausstattung(fahrrad, ausstattung)` mit zusammengesetztem PK."],
      ["Datum einfügen (15.11.2025)", "`INSERT INTO watchlist VALUES (1, 1, 3699.00, '2025-11-15');`"],
      ["Reihenfolge beim CREATE", "Erst Tabellen ohne Fremdschlüssel (Hersteller, Händler, Kunde, Ausstattung), dann abhängige (Fahrrad), dann Beziehungstabellen."],
      ["Reihenfolge beim DROP", "Umgekehrt: Beziehungstabellen → Fahrrad → Stammtabellen → `DROP DOMAIN` / `DROP TYPE`."],
      ["Testat-Checkliste (10 Fehler)", "- Join-Bedingung fehlt\n- NATURAL JOIN blind\n- `= NULL` statt `IS NULL`\n- INNER statt LEFT\n- rechte Bedingung in WHERE\n- Spalte nicht in GROUP BY\n- Aggregat in WHERE\n- DISTINCT vergessen\n- LIMIT 1 für „die meisten“\n- kein `;` oder `-- Nr.`"]
    ],
    quiz: [
      ["Wie erzwingst du, dass jedes Fahrrad genau einen Hersteller hat (1:N statt C:N)?", ["UNIQUE am FK", "NOT NULL am FK hersteller", "CHECK (hersteller > 0)", "Eigene Tabelle"], 1, "NOT NULL verhindert Fahrräder ohne Hersteller."],
      ["Welche Tabelle muss zuerst erstellt werden?", ["watchlist", "fahrrad", "hersteller", "fahrrad_ausstattung"], 2, "Referenzierte Tabellen müssen existieren, bevor ein Fremdschlüssel darauf zeigt."],
      ["Die Beziehung Kunde-kauft-Fahrrad soll keine eigene Tabelle bekommen. Lösung?", ["FK kunde in Fahrrad, darf NULL sein", "FK fahrrad in Kunde", "Kunde und Fahrrad zusammenfassen", "Geht nicht"], 0, "1:N → FK in der N-Seite; NULL = noch nicht verkauft."],
      ["Was passiert, wenn dein Testat-Skript einen Syntaxfehler hat?", ["Teilpunkte", "Nur die Aufgabe zählt nicht", "0 Punkte", "Der Prüfer korrigiert"], 2, "Das Skript muss vollständig durchlaufen."]
    ]
  }
  ]
});
