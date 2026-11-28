<div align="center">

[![Techvent – 24 Türchen. 24 Technologien.](site/public/og.png)](https://techvent.ludoo.dev)

# 🎄 Techvent

**Der Tech-Adventskalender: 24 Türchen, 24 Technologien.**<br>
Jeden Tag ~30 Minuten mit Story, Konzept und praktischer Mission, von der Shell über Docker, Kubernetes und KI-Agenten bis zum Mikrocontroller.

**[👉 techvent.ludoo.dev](https://techvent.ludoo.dev)** · [Werkstatt-Template](https://github.com/Ludoo0/techvent-werkstatt) · [Mitmachen](CONTRIBUTING.md)

[![CI](https://github.com/Ludoo0/techvent/actions/workflows/ci.yml/badge.svg)](https://github.com/Ludoo0/techvent/actions/workflows/ci.yml)
![Inhalte: CC BY-SA 4.0](https://img.shields.io/badge/Inhalte-CC%20BY--SA%204.0-f5c451)
![Code: MIT](https://img.shields.io/badge/Code-MIT-2fbf8f)

</div>

## Worum geht’s?

> Die IT am Nordpol stammt von 1823. Wunschzettel kommen per Brieftaube, der Schlitten-Server steht unterm Schreibtisch. **Du bist der neue IT-Wichtel** und hast bis Heiligabend Zeit, alles zu modernisieren.

- **24 Türchen aus 11 Bereichen:** Softwareentwicklung, DevOps, Cloud, AI Engineering, Administration, Netzwerk, Embedded/IoT, Security, Informatik, Operations und Karriere. Alle Themen stehen in [docs/TOPICS.md](docs/TOPICS.md).
- **Drei Stufen pro Türchen:** 🍪 *Plätzchen* (geführt), 🎄 *Tannenbaum* (mit Hinweisen), 🦌 *Rentier* (nur Anforderungen). Für Neulinge und Profis.
- **Ein echtes Projekt statt Übungsschnipseln:** Alle Missionen bauen gemeinsam die *Nordpol-Plattform*, mit einer FastAPI-API, SQLite, Tests, Docker, CI/CD, OpenTofu, Kubernetes, Prometheus/Grafana, ESP32/Raspberry Pi mit MQTT und einem KI-Agenten über MCP. Am 24. Dezember hast du ein Portfolio-Repo.
- **Wahlmöglichkeiten:** KI mit Google Gemini *oder* lokal mit Ollama, Hardware mit ESP32, Raspberry Pi *oder* dem Wokwi-Simulator, Shell mit Bash *oder* PowerShell.
- **Automatischer Türchen-Check:** Das Werkstatt-Template prüft per GitHub Action, welche Türchen erledigt sind, und malt den Fortschritt ins README.
- **Kein Tracking, keine Accounts:** Dein Fortschritt bleibt in deinem Browser.

## So machst du mit

1. Öffne **[techvent.ludoo.dev](https://techvent.ludoo.dev)**. Jeden Tag im Dezember öffnet sich ein Türchen.
2. Leg deine Werkstatt an: [techvent-werkstatt](https://github.com/Ludoo0/techvent-werkstatt) → **„Use this template“**. Die Anleitung steht unter [Tag 0](https://techvent.ludoo.dev/start/).
3. Täglich ein Türchen lösen, pushen und zusehen, wie sich dein Kalender füllt. 🛷

## Dieses Repo

| Pfad | Inhalt |
|---|---|
| `site/` | Website (Astro 7 + Starlight), die Türchen liegen unter `site/src/content/docs/tag/` |
| [`docs/CONCEPT.md`](docs/CONCEPT.md) | Gesamtkonzept: Story, Ablauf, Stufen, Architektur |
| [`docs/PLATFORM.md`](docs/PLATFORM.md) | Technischer Vertrag der Nordpol-Plattform |
| [`docs/SPEC-website.md`](docs/SPEC-website.md) | Spezifikation der Website |
| [`docs/SCHOOL.md`](docs/SCHOOL.md) | Notizen für eine künftige Schul-Variante |
| [`CLAUDE.md`](CLAUDE.md) | Architektur- und Arbeitsnotizen, auch für KI-Assistenten |

## Lokal entwickeln

```bash
cd site
bun install        # oder: npm install
bun run dev        # http://localhost:4321
```

Ein Datum simulieren: `http://localhost:4321/?today=2026-12-10`, zurücksetzen mit `?today=reset`. Mehr dazu steht in [CONTRIBUTING.md](CONTRIBUTING.md).

## Selbst hosten

Das `Dockerfile` baut die Seite und liefert sie mit nginx aus. Gehostet wird sie mit [Dokploy](https://dokploy.com).

```bash
docker compose up --build          # http://localhost:8080
```

In Dokploy: Anwendung aus dem Git-Repo anlegen, Build-Typ *Dockerfile*, Container-Port **80**, Domain hinzufügen und `SITE_URL=https://deine-domain.de` als Build-Argument setzen.

## Lizenz

Inhalte (Texte, Grafiken, Aufgaben): [CC BY-SA 4.0](LICENSE-CONTENT.md) · Code: [MIT](LICENSE)

Du darfst Techvent teilen, anpassen und z. B. im Unterricht einsetzen. Bitte nenne die Quelle und gib Änderungen an den Inhalten unter gleichen Bedingungen weiter.
