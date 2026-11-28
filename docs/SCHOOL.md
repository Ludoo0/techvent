# 🏫 Techvent – Ergänzungen für den späteren Schul-Umbau

> Hier wird nur gesammelt, noch nicht umgesetzt. Die Beta 2026 richtet sich an Selbstlernende, siehe [CONCEPT.md](CONCEPT.md).
> Dieses Dokument hält fest, was später für den Unterricht nötig ist, damit wir heute keine Entscheidungen treffen, die das verbauen.

## 1. Was wir jetzt schon beachten (kostet nichts)

- Fortschritt bleibt im Browser: **kein Login, kein Tracking, keine Cookies von Dritten**. Das ist die Grundlage für DSGVO-konformen Einsatz.
- Fonts und Assets **self-hosted**, also keine Google-Fonts-CDN-Aufrufe.
- Lektionen haben ein strukturiertes Frontmatter. Ein späteres Feld `teacher` lässt sich ohne Umbau ergänzen.
- Die 🍪-Stufe so schreiben, dass sie möglichst mit Browser-Tools lösbar ist.
- Lizenz CC BY-SA 4.0, damit Lehrkräfte das Material frei nutzen und anpassen dürfen.

## 2. Umbauten für die Schul-Variante

### Website
- **Evergreen-Modus:** Alle Türchen offen, Reihenfolge als „24 Lektionen“ statt Datumssperre. Aktivierbar per URL-Parameter oder Build-Flag.
- **Lehrer-Modus:** Blendet Lösungen, Zeitpläne und Lehrkraft-Hinweise ein.
- **Druckansicht / PDF-Export** pro Lektion (Arbeitsblatt), dazu Lösungsblatt.
- Optionale **Klassen-Fortschrittsübersicht** nur mit datensparsamer Lösung (z. B. Export/Import eines Codes statt Server-Accounts).

### Inhalte pro Lektion (zusätzlicher Abschnitt „📝 Für Lehrkräfte“)
- Lernziele (operationalisiert, z. B. „Die Lernenden können …“)
- Bezug zu Lehrplänen/Bildungsstandards Informatik (GI-Bildungsstandards, Länder-Lehrpläne, z. B. Bremen)
- Zeitbedarf für eine 45- oder 90-Minuten-Stunde, Varianten für Doppelstunden
- Benötigtes Material und Vorbereitung (Accounts? Installation? Hardware?)
- Typische Fehler und Missverständnisse, Diskussionsfragen
- Differenzierung: Welche Stufe passt für welche Jahrgangsstufe?

### Werkzeuge ohne Installation und ohne Account
| Thema | Browser-/Schul-Alternative |
|---|---|
| Shell, Linux | Codespaces, JSLinux, schuleigene Linux-Rechner |
| Netzwerk | **Filius** (verbreitete Lernsoftware für Rechnernetze in deutschen Schulen), Cisco Packet Tracer |
| Docker | Play with Docker (braucht Docker-Hub-Account → prüfen), alternativ Lehrer-Demo |
| Embedded | **Wokwi** (Browser-Simulator), Calliope mini / micro:bit als Alternative |
| Programmieren | Codespaces, Online-Python (z. B. Trinket, Programiz), Jupyter |
| KI | Ohne Schüler-Accounts: Lehrkraft-Key über Proxy, lokales Ollama im Schulnetz, oder Offline-Übungen (Tokenizer-Demo, Embedding-Visualisierung) |
| Git | GitHub Classroom (Datenschutz prüfen) oder lokales Git ohne Remote |

### Datenschutz und Recht
- Keine personenbezogenen Daten an externe Dienste ohne Einwilligung bzw. Freigabe durch die Schule
- Gemini, GitHub und Docker Hub erfordern Accounts mit Altersgrenzen (meist ab 13 bzw. 16), deshalb Alternativen bereithalten
- Verarbeitungsverzeichnis/Datenschutzhinweis für die Website (auch wenn keine Daten erhoben werden)

### Didaktik und Ton
- Story-Ton prüfen: altersgerecht und nicht zu albern für die Oberstufe
- Begriffe konsequent auf Deutsch einführen, englische Fachbegriffe in Klammern
- Kürzere Konzept-Blöcke und mehr Visualisierungen, ggf. kurze Erklärvideos
- Gruppenarbeits-Varianten (Pair Programming, Rollen: Driver/Navigator)
- Altersstufen grob: 🍪 ab Klasse 8, 🎄 ab Klasse 10/Oberstufe, 🦌 Informatik-LK/Ausbildung

### Themen-Anpassungen
- Tag 6 (Kryptografie) und 22 (Algorithmen) passen gut zum Unterricht und eignen sich als Einstieg
- Tage 16–18 (Observability, Kubernetes) im Schulkontext ggf. als Demo statt Hands-on
- Tag 24 (Portfolio) durch „Projektpräsentation“ ersetzen
- Mögliche Ergänzungen: Binärzahlen & Logikgatter, Datenschutz & Ethik der KI, digitale Mündigkeit
