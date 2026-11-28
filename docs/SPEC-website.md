# 🌐 Techvent – Website-Spezifikation

Version 1.0 · Stand 28.11.2026 · Bezug: [CONCEPT.md](CONCEPT.md), [TOPICS.md](TOPICS.md)

## 1. Ziele

1. **Lust machen:** Die Startseite fühlt sich an wie ein echter Adventskalender: stimmungsvoll, hochwertig, mit kleinen Überraschungen.
2. **Konzentriert lernen:** Lektionsseiten sind ruhig, gut lesbar und für Code optimiert.
3. **Stufen und Optionen nahtlos:** Die gewählte Stufe (🍪/🎄/🦌) und Technik-Optionen (Gemini/Ollama, ESP32/Pi/Wokwi) bleiben über alle Seiten erhalten.
4. **Ohne Backend:** Statisch, ohne Login und Tracking. Fortschritt liegt im `localStorage`.

Nicht-Ziele (v1): Accounts, Kommentare, Server-seitige Fortschrittsspeicherung, Englisch-Übersetzung, Schul-Modi (siehe [SCHOOL.md](SCHOOL.md)).

## 2. Tech-Stack

| Bereich | Wahl | Begründung |
|---|---|---|
| Framework | **Astro** (aktuelle Major) | Statisch, schnell, Inseln nur wo nötig |
| Doku-Layer | **Starlight** | Navigation, Suche (Pagefind), Dark/Light, Tabs, Code-Blöcke (Expressive Code), i18n-fähig |
| Inhalte | MDX in Content Collections, Zod-Schema | Typisiertes Frontmatter, eigene Komponenten im Text |
| Styling | Plain CSS mit Custom Properties | Kein Tailwind nötig; Starlight-Variablen überschreiben |
| Fonts | Fontsource (self-hosted) | Keine Drittanbieter-Requests |
| Client-JS | Vanilla TS in `<script>`-Tags | Kalender-Logik, Schnee, Fortschritt. Kein UI-Framework |
| Package Manager | **Bun** (Runtime für Astro bleibt Node) | Schnell, `npm` als Fallback kompatibel |
| Hosting | GitHub Pages via `withastro/action` | Kostenlos, passt zum Repo |

Projekt liegt in `site/`. `base` und `site` werden über Umgebungsvariablen gesetzt (`SITE_URL`, `BASE_PATH`), Default `/`.

## 3. Informationsarchitektur

| Route | Seite | Layout |
|---|---|---|
| `/` | Landing mit Hero und Kalender | Eigenes Layout (immer dunkel) |
| `/start/` | „Tag 0“: Werkstatt anlegen, Tools installieren, Stufen erklärt | Starlight |
| `/tag/01/` … `/tag/24/` | Lektionen | Starlight + Lektions-Komponenten |
| `/ueber/` | Über Techvent, Lizenz, Mitmachen | Starlight |

Starlight-Sidebar: „Los geht's“ (Start, Über), danach vier Gruppen „Woche 1–4“ mit den Türchen (Label: `01 · Terminal & Shell`).

## 4. Design-System „Nordpol bei Nacht“

### Farben (Custom Properties, `src/styles/tokens.css`)

| Token | Wert | Verwendung |
|---|---|---|
| `--tv-night-950` | `#060b1a` | Hintergrund tiefste Ebene |
| `--tv-night-900` | `#0b1530` | Hintergrund |
| `--tv-night-800` | `#13214a` | Flächen, Türchen |
| `--tv-night-700` | `#1e3166` | Rahmen, Hover |
| `--tv-snow` | `#f4f7ff` | Text auf dunkel |
| `--tv-frost` | `#a9b8e0` | Sekundärtext |
| `--tv-gold` | `#f5c451` | Primär-Akzent: Kerzenlicht, Links, Fokus |
| `--tv-gold-soft` | `#ffe3a1` | Glow |
| `--tv-pine` | `#2fbf8f` | Erfolg, „erledigt“ |
| `--tv-berry` | `#e5484d` | Highlights, Nikolaus |
| `--tv-aurora-1/2/3` | `#3ee6c4` / `#7c5cff` / `#2f8cff` | Polarlicht-Verlauf |

Bereichsfarben (`src/data/areas.ts`), jeweils mit Emoji-Icon:

| Bereich | Key | Farbe | Icon |
|---|---|---|---|
| Softwareentwicklung | `swe` | `#7c9cff` | 🧩 |
| DevOps | `devops` | `#3ee6c4` | ♾️ |
| Cloud | `cloud` | `#6ec8ff` | ☁️ |
| AI Engineering | `ai` | `#c18cff` | 🤖 |
| Administration | `admin` | `#f5c451` | 🖥️ |
| Netzwerk | `network` | `#5ee08a` | 🌐 |
| Embedded / IoT | `embedded` | `#ff9b5e` | 🔌 |
| Security | `security` | `#ff6b7a` | 🔐 |
| Informatik | `cs` | `#ffd479` | 🧮 |
| Operations | `ops` | `#ff8fab` | 🚨 |
| Karriere | `career` | `#f5c451` | 🎁 |

**Light-Mode (nur Lektionsseiten):** warmes Papierweiß `#fbf8f2`, Text `#14182b`, Akzent dunkles Gold `#a86b00` (Kontrast AA).

### Typografie
- **Display:** *Fraunces* (variabel, Gewicht 600–800, `SOFT`-Achse für weiche, festliche Formen) für Headlines und Türchen-Nummern
- **Text:** *Inter* (variabel)
- **Code:** *JetBrains Mono*
- Skala: 14 / 16 / 18 / 22 / 28 / 40 / 64 / 96 px (Hero-Headline `clamp(3rem, 8vw, 6rem)`)

### Atmosphäre
- **Hintergrund:** radialer Verlauf Nachtblau, darüber ein langsam wabernder Polarlicht-Glow (CSS-Blur-Blobs, `@keyframes`, 20–30 s)
- **Sterne:** statische SVG/CSS-Punkte mit leichtem Twinkle
- **Schnee:** Canvas-Partikel (~120 Flocken, 3 Tiefenebenen, Parallax zur Maus nur dezent), pausiert bei verstecktem Tab
- **Silhouette:** SVG-Horizont mit verschneiten Hügeln und Tannen am unteren Hero-Rand
- **Bewegung:** Alles Dekorative entfällt bei `prefers-reduced-motion: reduce`

## 5. Landing-Page

### Hero
- Kleiner Header: Logo „Techvent“ (Wortmarke in Fraunces, ein Stern als i-Punkt/Akzent), Links: Start, Über, GitHub
- Eyebrow: „Adventskalender für Tech-Neugierige · 2026“
- Headline: **„24 Türchen. 24 Technologien.“** (zweite Zeile im Gold-Verlauf)
- Subline: Story-Teaser („Die IT am Nordpol stammt von 1823. Du bist der neue IT-Wichtel …“)
- CTAs: **„Heutiges Türchen öffnen“** (bzw. vor dem 1.12. „Werkstatt einrichten“ → `/start/`) und „Wie funktioniert's?“ (Anker)
- **Status-Zeile:** vor dem 1.12. Countdown („Noch 3 Tage bis zum ersten Türchen“), im Dezember „Türchen 9 ist offen · 7/24 erledigt“, nach dem 24.12. „Frohe Weihnachten, alle Türchen sind offen“
- **Schlitten-Fortschritt:** dünne Linie über die Breite, ein 🛷 fährt entsprechend dem Anteil erledigter Türchen mit

### Kalender
- CSS-Grid mit 6 Spalten (Desktop), 4 (Tablet), 3 (Mobile), `grid-auto-flow: dense`
- **Unregelmäßige Größen** wie ein echter Kalender: Bau-Tage (5, 12, 19) 2×2, Nikolaus (6) und Tag 24 2×2, einige 2×1 bzw. 1×2. Die Zuordnung steht fest in `days.ts` (`size: "s" | "w" | "t" | "l"`)
- Reihenfolge der Türchen **gemischt** (feste Permutation in `days.ts`, nicht zufällig pro Besuch)
- **Türchen-Aufbau:** Rahmen in Bereichsfarbe (dezent), große Nummer in Fraunces, kleines Bereichs-Icon. Die Tür ist eine Fläche mit 3D-Perspektive und links angeschlagen
- **Zustände:**

| Zustand | Bedingung | Darstellung | Interaktion |
|---|---|---|---|
| `locked` | Datum (Europe/Berlin) < Tag | Gedämpft, Frost-Textur, kleines 🔒, Tooltip „öffnet am 9. Dezember“ | Klick: kurzes „Wackeln“ + Toast „Noch nicht! Geduld, Wichtel.“ |
| `today` | Datum == Tag | Goldener pulsierender Glow, Label „Heute“ | Klick: Tür klappt auf (rotateY −105°), dahinter Titel und Teaser, zweiter Klick bzw. Button „Los geht's“ → Lektion |
| `open` | Datum > Tag, nicht erledigt | Normal, beim ersten Öffnen klappt die Tür auf und bleibt danach offen (gemerkt) | wie `today` |
| `done` | in `localStorage` als erledigt | Tür offen, grüner Haken bzw. Goldstern, gewählte Stufe als Emoji | Klick → Lektion |

- **Test-Override:** URL-Parameter `?today=2026-12-10` simuliert ein Datum (nur für Entwicklung und Vorschau, nicht beworben)
- Tastatur: Türchen sind `<a>`/`<button>`, Fokus-Ring in Gold, Enter öffnet

### Sektion „So funktioniert's“
Drei Karten: 🎬 Briefing → 🧠 Konzept → 🛠️ Mission. Darunter die drei Stufen 🍪/🎄/🦌 als Karten mit kurzer Beschreibung.

### Sektion „Am Ende hast du …“
Visualisierung der Nordpol-Plattform: ein schlichtes Architektur-SVG oder Kachel-Grid (API, Container, CI/CD, IoT, Monitoring, KI-Agent, Doku), jeweils mit den zugehörigen Tagen.

### Sektion „Bereiche“
Chips aller Bereiche in ihren Farben mit Anzahl Türchen.

### Footer
Lizenz (Inhalte CC BY-SA 4.0, Code MIT), „Kein Tracking. Dein Fortschritt bleibt in deinem Browser.“, Link „Fortschritt zurücksetzen“.

## 6. Lektionsseite

### Frontmatter-Schema (`src/content.config.ts`, erweitert Starlight `docsSchema`)

```ts
techvent: z.object({
  day: z.number().int().min(1).max(24),
  area: z.enum([...areaKeys]),
  summary: z.string(),            // 1 Satz Teaser (Kalender, Meta-Description)
  duration: z.number().default(30), // Minuten
  platformPiece: z.string().optional(), // Beitrag zur Nordpol-Plattform
  prerequisites: z.array(z.number()).default([]), // Tage
  options: z.array(z.enum(['ai', 'hw', 'host', 'shell'])).default([]),
  status: z.enum(['draft', 'ready']).default('draft'),
}).optional()
```

### Aufbau

1. **Lektions-Header** (Starlight-Override `PageTitle`): Türchen-Nummer als großes Badge, Titel, Chips (Bereich in Farbe, ⏱ Dauer, 🧱 Bauteil), Voraussetzungen als Links
2. **Sperr-Hinweis**, falls das Türchen noch nicht offen ist: „Dieses Türchen öffnet sich am 9. Dezember.“ Inhalt, Inhaltsverzeichnis und Navigation sind ausgeblendet. Ein Inline-Script setzt die Sperre synchron vor dem Rendern des Inhalts, damit nichts aufblitzt. Es gibt bewusst keinen Spoiler-Knopf (Hinweis: Der Inhalt steht trotzdem im statischen HTML, die Sperre ist also nur ein Sichtschutz)
3. **Inhalt** (MDX) mit Komponenten:

| Komponente | Zweck |
|---|---|
| `<Briefing from="Frida">` | Story-Box: Avatar-Emoji, Name, Sprechblase, Pergament-/Funkspruch-Optik |
| `<Concept>` | optionaler Rahmen „🧠 Konzept“, sonst normales Markdown |
| `<Levels>` + `<Level kind="cookie\|tree\|reindeer">` | Starlight-`Tabs` mit `syncKey="tv-level"`, eigene Optik: drei große Tab-Buttons mit Emoji, Name, Kurzbeschreibung |
| `<Choice kind="ai\|hw\|host\|shell">` + `TabItem`s | Options-Tabs mit `syncKey` je Typ (z. B. Gemini/Ollama) |
| `<Check cmd="./techvent check 1">` | Kasten „✅ Türchen-Check“: Befehl zum Kopieren, Erfolgskriterien als Liste, Button **„Türchen als erledigt markieren“** (speichert Tag + aktive Stufe) |
| `<Bonus>` | „🎁 Extra-Glühwein“-Box |
| `<Portfolio>` | „💼 Portfolio-Satz“: Zitat auf Englisch, zum Kopieren |
| `<Term>` | Fachbegriff mit Erklärung als Tooltip/Popover |

4. **Türchen-Navigation** (Override `Pagination`): „← Türchen 8“ / „Türchen 10 →“ als Karten mit Bereichsfarbe

### Starlight-Theme
- Dark-Mode der Lektionen nutzt die Nacht-Palette, Akzent Gold
- Light-Mode: Papierweiß mit Gold
- Headlines in Fraunces, Inline-Code mit leichtem Goldton
- Expressive Code: Theme `night-owl` (dunkel) / `min-light` (hell)

## 7. Datenmodell (Client)

`localStorage`-Key `techvent:v1`:

```json
{
  "done": { "1": { "level": "tree", "at": "2026-12-01T19:02:00Z" } },
  "opened": [1, 2]
}
```

Die Stufen-/Options-Wahl speichert Starlight über `syncKey` selbst. Die Logik liegt zentral in `src/lib/progress.ts` (Lesen/Schreiben, Events `techvent:progress` für Live-Updates zwischen Komponenten), die Datumsberechnung in `src/lib/dates.ts` (`Intl.DateTimeFormat` mit `timeZone: 'Europe/Berlin'`, Override per `?today=`).

## 8. Datenquellen

- `src/data/days.ts`: 24 Einträge `{ day, slug, title, area, teaser, size, kind: 'normal'|'build'|'nikolaus'|'finale' }` sowie die Kalender-Reihenfolge. Quelle für Kalender, Sidebar-Labels und Navigation. Synchron mit `docs/TOPICS.md`
- `src/data/areas.ts`: Bereiche mit Label, Farbe und Icon
- `src/content/docs/tag/NN.mdx`: Lektionen. Tag 01 vollständig als Referenz, 02–24 als Entwurf mit Frontmatter, Briefing-Teaser und Gliederung

## 9. Qualität

- **Performance:** Lighthouse ≥ 90 in allen Kategorien. Die Landing kommt mit < 30 KB eigenem JS aus, Fonts als `woff2` mit Subset `latin`
- **Accessibility:** WCAG 2.1 AA (Kontrast, Fokus, `aria-label` für Türchen inkl. Zustand), volle Tastaturbedienung, `prefers-reduced-motion`
- **Responsive:** 360 px bis 1920 px, Kalender bleibt auch mobil ein Kalender (kein Listen-Fallback)
- **SEO/Sharing:** Meta-Description aus `summary`, Open-Graph-Bild (statisches SVG/PNG im Kalender-Look)
- **Kein Tracking**, keine externen Requests zur Laufzeit

## 10. Deployment

- **Primär: Docker/Dokploy.** `Dockerfile` im Repo-Root (Multi-Stage: Build mit Bun auf `node:24-slim`, Auslieferung mit `nginx:alpine`), Konfiguration in `deploy/nginx.conf`. Build-Argument `SITE_URL` setzt die öffentliche URL. Healthcheck unter `/healthz`. TLS übernimmt der Reverse Proxy von Dokploy
- Lokal testen: `docker compose up --build` → http://localhost:8080
- Alternativ GitHub Pages über `.github/workflows/deploy.yml` (nur manuell, braucht öffentliches Repo oder bezahlten Plan)
- Entwicklung: `cd site && bun install && bun run dev` (alternativ `npm install && npm run dev`)

## 11. Abnahmekriterien v1

- [ ] `bun run build` ohne Fehler und Warnungen zum Schema
- [ ] Landing zeigt 24 Türchen in fester gemischter Reihenfolge mit korrekten Größen
- [ ] Mit `?today=2026-12-10`: Türchen 1–9 offen, 10 = heute, 11–24 gesperrt
- [ ] Gesperrte Lektion zeigt beim ersten Paint nur den Sperr-Hinweis (kein Aufblitzen)
- [ ] Ohne Override am 28.11.: alle gesperrt, Countdown korrekt, CTA führt zu `/start/`
- [ ] Türchen-Öffnen-Animation läuft und entfällt bei reduced motion
- [ ] „Erledigt“ auf Tag 1 → Haken und Stufe im Kalender, Schlitten-Fortschritt bewegt sich
- [ ] Stufenwahl auf Tag 1 wird auf anderen Lektionen übernommen
- [ ] Lektions-Header, Sperr-Banner und Türchen-Navigation funktionieren
- [ ] Ansicht bei 375 px und 1440 px geprüft, Dark und Light geprüft
