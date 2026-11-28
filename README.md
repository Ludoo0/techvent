# 🎄 Techvent

**Der Tech-Adventskalender:** 24 Türchen, 24 Technologien. Jeden Tag etwa 30 Minuten mit Story, Konzept und praktischer Mission, von DevOps über Cloud und KI bis Embedded. Am Ende steht ein Portfolio-Projekt.

## Repo-Struktur

| Pfad | Inhalt |
|---|---|
| [`docs/CONCEPT.md`](docs/CONCEPT.md) | Gesamtkonzept |
| [`docs/TOPICS.md`](docs/TOPICS.md) | Die 24 Themen als Tabelle |
| [`docs/PLATFORM.md`](docs/PLATFORM.md) | Technischer Vertrag der Nordpol-Plattform (verbindlich für neue Türchen) |
| [`docs/SPEC-website.md`](docs/SPEC-website.md) | Website-Spezifikation |
| [`docs/SCHOOL.md`](docs/SCHOOL.md) | Notizen für die spätere Schul-Variante |
| [`CLAUDE.md`](CLAUDE.md) | Einstieg für KI-Agenten: Architektur, Arbeitsweise, Stand, Fallstricke |
| `site/` | Website (Astro + Starlight), Lektionen unter `site/src/content/docs/tag/` |

## Website lokal starten

```bash
cd site
bun install        # oder: npm install
bun run dev        # oder: npm run dev  →  http://localhost:4321
```

Zum Testen eines Datums: `http://localhost:4321/?today=2026-12-10` (zurücksetzen mit `?today=reset`).

## Hosting (Docker / Dokploy)

Das `Dockerfile` im Repo-Root baut die Seite und liefert sie mit nginx aus.

```bash
docker compose up --build          # → http://localhost:8080
```

In **Dokploy**: Anwendung aus dem Git-Repo anlegen, Build-Typ *Dockerfile* (Pfad `Dockerfile`, Kontext `/`), Container-Port **80**, Domain hinzufügen. Optional als Build-Argument `SITE_URL=https://deine-domain.de` setzen (für Sitemap und Canonical-Links).

## Lizenz

Inhalte: [CC BY-SA 4.0](LICENSE-CONTENT.md) · Code: [MIT](LICENSE)

Teilnehmende arbeiten im Template-Repo [techvent-werkstatt](https://github.com/Ludoo0/techvent-werkstatt).
