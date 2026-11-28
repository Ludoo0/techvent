# 🎄 Techvent – Konzept

> Ein Tech-Adventskalender: 24 Türchen, jeden Tag etwa 30 Minuten, jeden Tag ein Konzept aus einem anderen Tech-Bereich.
> Am 24. Dezember steht ein zusammenhängendes Projekt im eigenen Repo, das sich im Portfolio zeigen lässt.

Status: **Beta 2026**. Ergänzungen für den Einsatz in der Schule stehen in [SCHOOL.md](SCHOOL.md), die Themenliste in [TOPICS.md](TOPICS.md) und die Website-Spezifikation in [SPEC-website.md](SPEC-website.md).

---

## 1. Idee

Techvent führt durch die Breite der IT: Softwareentwicklung, DevOps, Cloud, AI Engineering, Administration, Netzwerk, Embedded/IoT, Security und Informatik-Grundlagen. Jedes Türchen bringt

1. eine **Einführung**, die erklärt, warum es das Thema gibt und welches Problem es löst,
2. eine **Erklärung** des Konzepts mit Diagramm und Analogie,
3. eine **praktische Mission**, deren Ergebnis im eigenen Repo landet.

Die Zielgruppe sind Menschen mit Tech-Interesse, von Einsteiger bis Profi. Das Stufenmodell (Abschnitt 4) macht das möglich.

## 2. Story und roter Faden

> **Willkommen in der Werkstatt, Wichtel!**
> Die IT am Nordpol stammt von 1823. Wunschzettel kommen auf Papier, der Schlitten-Server steht unter dem Schreibtisch des Oberwichtels, und niemand weiß, warum die Lichterkette in Halle 3 blinkt. Du bist der neue IT-Wichtel. Bis Heiligabend modernisierst du alles.

Die Story ist nicht nur Dekoration, sie ist das Bindeglied. Jedes Türchen liefert ein Bauteil der **Nordpol-Plattform**:

```
                      ┌──────────────────────────┐
  Wunschzettel ──────▶│  wishlist-api (FastAPI)  │◀──── KI-Agent (MCP / Tools)
  (Web/CLI)           │  + SQLite + Auth + Tests │
                      └────────────┬─────────────┘
                                   │ Docker → CI/CD → Kubernetes
     ESP32 / Pi ── MQTT ──▶ Werkstatt-Telemetrie ──▶ Prometheus / Grafana
     (Lichterkette,                                      │
      Thermometer)                    Incident ◀──────── Alerts
                                          │
                                     Postmortem
```

Am Ende hat jede Person ein Repo mit echtem Code, Infrastruktur, Firmware, KI-Komponenten und Dokumentation. Daraus wird **ein** Projekt mit einer Architektur statt 24 loser Übungen.

### Figuren (wiederkehrend, sparsam eingesetzt)

| Figur | Rolle |
|---|---|
| **Oberwichtel Frida** | Teamleitung, stellt jeden Morgen die Aufgabe („Wichtel-Briefing“) |
| **Rudi (Rentier)** | Ungeduldig, will Performance und hasst Downtime. Taucht bei 🦌-Missionen auf |
| **Krampus** | Der Angreifer an den Security-Tagen |
| **Der Nikolaus** | Hinterlässt am 6. Dezember ein Rätsel |

Der Ton ist humorvoll, technisch aber ernst: Die Story rahmt das Problem, und die Erklärungen bleiben korrekt und ohne Kitsch.

## 3. Ablauf eines Türchens (~30 Minuten)

| Block | Zeit | Inhalt |
|---|---|---|
| 🎬 **Wichtel-Briefing** | ~2 Min | Story: Welches Problem hat der Nordpol heute? |
| 🧠 **Konzept** | 8–10 Min | Erklärung mit Diagramm, Analogie, Fachbegriffen und dem „Warum“ |
| 🛠️ **Mission** | 15–20 Min | Praktischer Teil, wählbar in drei Stufen |
| ✅ **Türchen-Check** | ~1 Min | `techvent check <tag>` bzw. die GitHub Action prüft das Ergebnis |
| 🎁 **Extra-Glühwein** | optional | Bonus-Challenge, Weiterlesen, Querverbindungen |
| 💼 **Portfolio-Satz** | – | Wie man das Gelernte im Lebenslauf oder Interview formuliert |

An den Wochenend-Bautagen (Sa) darf es 45–60 Minuten dauern.

## 4. Stufenmodell

Thema und Konzept sind für alle gleich, nur die Mission unterscheidet sich:

| Stufe | Symbol | Für wen | Charakter der Mission |
|---|---|---|---|
| **Plätzchen** | 🍪 | Einsteiger | Geführt, Schritt für Schritt, Ergebnis garantiert |
| **Tannenbaum** | 🎄 | Etwas Erfahrung | Ziel und Hinweise vorgegeben, Umsetzung selbst |
| **Rentier** | 🦌 | Fortgeschrittene | Nur Anforderungen und Constraints, Best Practices und Produktionsreife |

Die Stufen sind **pro Tag frei wählbar**. Die Website merkt sich die zuletzt gewählte Stufe. Jede Stufe erzeugt ein Ergebnis, mit dem man am nächsten Tag weiterarbeiten kann. Falls nicht, hilft der Checkpoint (Abschnitt 7).

**Beispiel Tag 9 (Docker):**
- 🍪 Container starten und untersuchen, Image und Container unterscheiden, dann ein fertiges Dockerfile bauen
- 🎄 Ein eigenes Dockerfile für die `wishlist-api` schreiben, mit `.dockerignore` und Port-Mapping
- 🦌 Multi-Stage-Build, Non-Root-User, Image unter 100 MB, Compose mit Healthcheck, Scan mit `trivy`

## 5. Wahl-Optionen (Technik)

An einigen Tagen kann man den Technik-Pfad wählen. Die Website zeigt die Optionen als synchronisierte Tabs.

| Wahl | Optionen | Tage |
|---|---|---|
| **KI-Backend** | **Google Gemini API** (Free Tier, API-Key über Google AI Studio) · **Ollama** (lokal, kostenlos, braucht ca. 8 GB RAM; Modelle z. B. `llama3.2`, `qwen2.5`, `nomic-embed-text`) | 19, 20, 21 |
| **Hardware** | **ESP32** (MicroPython oder Arduino) · **Raspberry Pi** (Python, `gpiozero`) · **Wokwi** (Simulator im Browser, keine Hardware nötig) | 14, 15 |
| **Linux-Host** | Eigener Linux-Rechner · WSL2 · **Raspberry Pi als Server** · Multipass/VM | 11, 16, 18 |

Der Code wird so geschrieben, dass das KI-Backend über eine Umgebungsvariable (`LLM_PROVIDER=gemini|ollama`) austauschbar ist. Das ist selbst eine Lektion in Abstraktion.

## 6. Repo-Architektur

Kursinhalt und eigene Arbeit sind getrennt. Ein Portfolio-Repo voller Kurstexte wirkt nicht wie eigene Arbeit.

### A) `techvent`: Website und Inhalte (dieses Repo, Deutsch)

```
techvent/
├── docs/          Konzept, Spec, Themen, Schul-Ergänzungen
├── site/          Astro + Starlight Website (Lektionen als MDX)
├── Dockerfile     Hosting per Docker/nginx (Dokploy)
└── .github/       CI, Issue-Vorlagen
```

### B) `techvent-werkstatt`: GitHub-Template für Teilnehmende (Englisch)

Man legt es über **„Use this template“** an. Alles darin ist auf Englisch (Code, Kommentare, Commits, READMEs), weil es fürs Portfolio gedacht ist.

```
werkstatt/
├── README.md               Project overview + auto-updated advent progress
├── wishlist-api/           Day 5, 7, 8, 17 — FastAPI service
├── infra/                  Day 9, 12, 18 — Docker, Compose, OpenTofu, Kubernetes
├── .github/workflows/      Day 10 — CI + door-check
├── firmware/               Day 14, 15 — ESP32 / Raspberry Pi
├── observability/          Day 16 — Prometheus, Grafana
├── ai/                     Day 19–21 — LLM client, RAG, agent
├── algorithms/             Day 22 — sleigh route planner
├── notes/                  TIL notes for non-code days (3, 6, 13, …)
├── postmortems/            Day 23
├── docs/architecture.md    Day 24 — Mermaid architecture diagram
└── techvent.toml           Selected level + options per day
```

### Mechaniken

- 🤖 **Türchen-Check:** Eine GitHub Action (`door-check.yml`) läuft bei jedem Push, prüft pro Tag die Kriterien (Tests grün, Dockerfile baut, Notiz vorhanden, …) und aktualisiert im README einen Kalender aus Badges. Lokal geht dasselbe mit `./techvent check 9`.
- 🧭 **Checkpoints:** Für jeden Tag gibt es einen Referenzstand (`checkpoints/day-08` als Branch oder Release-Archiv). Wer einen Tag verpasst oder später einsteigt, übernimmt den Stand und macht weiter.
- 💼 **Portfolio-Feinschliff:** Tag 24 macht aus dem Repo ein vorzeigbares Projekt mit Architekturdiagramm, Setup-Anleitung, Tech-Stack, Screenshots und Lessons Learned.

## 7. Website (Kurzfassung)

Details stehen in [SPEC-website.md](SPEC-website.md).
- Kalender-Startseite im Stil „Nordpol bei Nacht“ mit 24 Türchen, die sich nach Datum öffnen
- Lektionen als MDX mit Stufen- und Options-Tabs
- Fortschritt nur im Browser (localStorage), ohne Login und ohne Tracking
- Statisch gehostet per Docker (nginx) auf Dokploy

## 8. Lizenzen

- **Inhalte** (Texte, Grafiken): CC BY-SA 4.0
- **Code** (Website, Werkstatt-Template, Beispiellösungen): MIT

## 9. Zeitplan

| Wann | Was |
|---|---|
| 28.11.2026 ✅ | Doku, Website, Werkstatt-Template mit Türchen-Check, Türchen 1–15 fertig |
| bis 30.11.2026 | Hosting auf Dokploy, Türchen 16–24 |
| ab 1.12.2026 | Rollierende Produktion, immer 3–5 Türchen Vorsprung. Der eigene Durchlauf ist der Praxistest |
| bis 4.12.2026 | Werkstatt-Template mit Türchen-Check (spätestens bis Tag 5, wenn die API entsteht) |
| Januar 2027 | Feedback einarbeiten, Musterlösungen, Checkpoints vervollständigen |
| 2027 | Schul-Variante (siehe [SCHOOL.md](SCHOOL.md)), evtl. englische Übersetzung, Bonus-Türchen |

## 10. Ideen-Backlog

- Bonus-Türchen: Regex, Event-Driven Architecture/Kafka, Rust, WebAssembly, Quantencomputing, Active Directory/LDAP, Zero Trust, eBPF
- „Krampus-Modus“: Ein CTF-Strang über alle Security-Tage hinweg
- Abschluss-Zertifikat als generiertes SVG/PDF
- Englische Übersetzung der Inhalte (Starlight i18n)
