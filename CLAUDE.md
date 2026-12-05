# CLAUDE.md – Techvent

Techvent ist ein Tech-Adventskalender: 24 Türchen à ~30 Min (Bau-Tage Sa ~50 Min), jedes mit Story, Konzept und praktischer Mission in drei Stufen. Die Missionen bauen gemeinsam die „Nordpol-Plattform“ im Repo der Teilnehmenden, das am Ende ein Portfolio-Projekt ist. Saison 2026 ist die erste (Beta-)Saison. Eine Schul-Variante folgt später.

**Erst lesen:** [docs/CONCEPT.md](docs/CONCEPT.md) (Idee, Story, Stufen), [docs/PLATFORM.md](docs/PLATFORM.md) (technischer Vertrag der Plattform, verbindlich für neue Türchen), [docs/TOPICS.md](docs/TOPICS.md) (24 Themen), [docs/SPEC-website.md](docs/SPEC-website.md) (Website), [docs/SCHOOL.md](docs/SCHOOL.md) (später, **jetzt nicht** daran ausrichten).

## Repos

| Repo | GitHub | Inhalt |
|---|---|---|
| `techvent` (dieses) | [`Ludoo0/techvent`](https://github.com/Ludoo0/techvent) | Doku + Website, **Inhalte Deutsch** |
| `techvent-werkstatt` | [`Ludoo0/techvent-werkstatt`](https://github.com/Ludoo0/techvent-werkstatt) (**Template-Repo**) | Gerüst, das Teilnehmende per „Use this template“ kopieren, **alles Englisch** |

Das Werkstatt-Repo wird 1:1 an Teilnehmende kopiert. Deshalb gehören dort **keine Lösungen, keine Maintainer-Doku und keine CLAUDE.md** hinein. Was man darüber wissen muss, steht hier.
Lokal legt man beide Repos am besten als Geschwister-Ordner nebeneinander (`../techvent-werkstatt`). Live-Seite: https://techvent.ludoo.dev

## Befehle

```bash
cd site
bun install                 # Package Manager ist Bun (bun.lock committen, kein package-lock.json)
bun run dev                 # http://localhost:4321
bun run build               # muss ohne Fehler laufen; Warnungen zu "i18n" und "404" sind harmlos
# Datum simulieren (gilt pro Browser-Sitzung): http://localhost:4321/?today=2026-12-10 · zurück: ?today=reset

docker compose up --build   # Produktions-Image (nginx) lokal → http://localhost:8080
```

Werkstatt-Checker (im Werkstatt-Repo): `python techvent.py check <tag> [--level cookie|tree|reindeer]`, `python techvent.py status`, `python techvent.py readme`. Wrapper `./techvent` funktioniert in Bash und PowerShell.

## Hosting

Docker/Dokploy: `Dockerfile` im Root (Build mit Bun auf `node:24-slim`, Auslieferung mit `nginx:alpine`), `deploy/nginx.conf`, Healthcheck `/healthz`, Container-Port 80, Build-Argument `SITE_URL`. TLS übernimmt Dokploy. Astro 7 braucht **Node ≥ 22**. `.github/workflows/ci.yml` baut die Seite bei jedem Push und Pull Request.

## Website-Architektur (`site/`, Astro 7 + Starlight 0.43)

- **Quelle der Wahrheit** für Kalender, Sidebar und Navigation: `src/data/days.ts` (Titel, Bereich, Teaser, Türchengröße, Sonderart, `calendarOrder`, `SEASON_YEAR`). Bei Änderungen `docs/TOPICS.md` synchron halten. Bereichsfarben und Icons: `src/data/areas.ts`.
- **Startseite** `src/pages/index.astro` mit eigenem Layout `src/layouts/Landing.astro` (immer dunkel), Komponenten in `src/components/landing/` (Hero, Horizon, Calendar, Door, HowItWorks, Platform, Footer, Snow).
- **Lektionen** `src/content/docs/tag/NN.mdx`. Das Frontmatter-Schema (`techvent: {day, area, summary, duration, platformPiece, prerequisites, options, status}`) steht in `src/content.config.ts`.
- **Erlebnis-Layout statt Doku-Rahmen:** Starlight liefert nur noch Inhalt, Suche, Tabs und Code-Blöcke. Rahmen und Navigation kommen aus `src/components/shell/` (registriert unter `components` in `astro.config.ts`):
  - `PageFrame` (feste Kopfzeile, Lesefortschritt, vollbreiter `LessonHero`, Kalender-Overlay, Mobil-Leiste)
  - `Header` (Wortmarke, Kalender-Button, Starlight-Suche, `LevelSwitch`)
  - `TwoColumnContent` (links `SectionRail` mit Scroll-Spy, rechts Inhalt)
  - `ContentPanel`, `Footer`, `ThemeProvider` (immer dunkel)
  - `Empty` für `PageTitle` und `ThemeSelect`, weil der Titel als `h1#_top` im Hero steht
  - Die Seitenleiste wird nicht gerendert, die Navigation läuft über `CalendarDrawer` (`<dialog>`).
- **Stufe:** `LevelSwitch` (Kopfzeile kompakt, in `<Levels>` groß) setzt `html[data-tv-level]`, speichert im Starlight-syncKey `tv-level` und klickt den passenden Tab (`src/lib/level.ts`). Die Tab-Leiste in `<Levels>` ist versteckt, den Initialzustand setzt `levelJs` vor dem ersten Paint.
- **Abschnitts-Karten:** Das Rehype-Plugin `src/lib/rehype-sections.mjs` fasst jede H2 mit Folgeinhalt zu `section.tv-section--concept|mission|other` zusammen (Erkennung über das Emoji 🧠/🛠). `Check`, `Bonus` und `Portfolio` stehen für sich. Astro 7 nutzt standardmäßig den Markdown-Prozessor Sätteri, für Rehype-Plugins ist deshalb `@astrojs/markdown-remark` installiert.
- **Styles:** `src/styles/starlight.css` (Variablen, dunkel), `src/styles/lesson.css` (Lesebereich: Typografie, Karten, Tabellen, Asides, Steps, Tabs). Komponenten-Styles sind scoped.
- **Anker für die Rail:** `#briefing` (Briefing), H2-IDs aus `starlightRoute.toc`, `#check-N`, `#bonus`. Neue Lektionen brauchen kein Extra-Markup.
- `src/components/overrides/Pagination.astro`: Türchen-Navigation, das nächste Türchen zeigt „öffnet morgen/am …“, wenn es noch gesperrt ist.
- **Kein Aufblitzen:** Zustände, die vom Datum oder Fortschritt abhängen, setzen synchrone Inline-Scripts aus `src/lib/inline.ts` (`adventDayJs`, `lockJs`, `heroJs`, `calendarJs`, `searchFilterJs`), bevor der Browser zeichnet. Die Modul-Scripts übernehmen danach. Die Logik spiegelt `dates.ts`/`progress.ts`, bei Änderungen beide anpassen.
- **Sperre:** Ein `is:inline`-Script (`lockJs`) in `src/components/shell/LessonHero.astro` setzt `html[data-tv-locked]` synchron vor dem Inhalt, CSS in `src/styles/starlight.css` blendet dann Inhalt, Inhaltsverzeichnis und Navigation aus. So blitzt nichts auf. Absichtlich gibt es **keinen** Spoiler- oder „Trotzdem lesen“-Knopf (bewusste Design-Entscheidung). Die Sperre ist nur ein Sichtschutz, der Text steht im HTML und im Suchindex.
- **Fortschritt:** `src/lib/progress.ts` (localStorage `techvent:v1`, Event `techvent:progress`), Datum in `src/lib/dates.ts` (Europe/Berlin, Override `?today=`). Kein Tracking, keine externen Requests, Fonts per Fontsource.
- **Stufen-Tabs** nutzen Starlight-`Tabs` mit `syncKey="tv-level"`. Das Label (z. B. `🍪 Plätzchen`) ist der gespeicherte Wert, `activeLevel()` liest ihn aus.
- **Design-Tokens** in `src/styles/tokens.css`, Landing-Basis in `landing.css`. Es gibt keinen Hell-Modus (Expressive Code nur `night-owl`). Expressive Code bricht lange Zeilen um, nur `text`-Blöcke (ASCII-Diagramme) nicht.
- Links in Lektionen **relativ** schreiben (`../../start/`, `../../files/…`). Für Astro-Komponenten `withBase()` aus `src/lib/url.ts` verwenden.

## Lektionen schreiben

Vorlage sind die fertigen Türchen 01–24. Aufbau: Frontmatter (`status: ready` wenn fertig) → Imports über den Alias `~/components/lesson/…` → `<Briefing from="Frida|Rudi|Krampus|Nikolaus">` → `## 🧠 Konzept: …` → `## 🛠️ Mission: …` → optional `<Choice kind="shell|host|hw|ai">` mit `TabItem` → `<Levels>` mit `<Level kind="cookie|tree|reindeer">` → `<Check day={N}>` (Kriterienliste) → `<Bonus>` → `<Portfolio text="…English…" />`. Fachbegriffe mit `<Term tip="…">`.

Regeln:
- Deutsch, Anrede „du“, humorvolle Story, technisch korrekt. Code, Dateinamen, Commits und Portfolio-Satz auf Englisch.
- 🍪 vollständig geführt mit kopierbarem Code, 🎄 Ziel und Hinweise, 🦌 nur Anforderungen und Constraints.
- ASCII-Diagramme höchstens ~70 Zeichen breit (sonst laufen sie über), lieber Tabellen.
- Tab-Labels der Choices exakt wie in `docs/PLATFORM.md`.
- **Jeden Befehl und jedes Code-Snippet real ausführen**, mit einer Referenzimplementierung in einem temporären Ordner außerhalb des Repos (Docker, Python, OpenTofu, OpenSSL). So wurden alle Türchen geprüft. Externe APIs vorher anpingen.
- MDX: `{`, `}` und `<` außerhalb von Code-Blöcken escapen bzw. vermeiden.
- Zu jeder Lektion gehört ein passender Check in `techvent-werkstatt/techvent.py`. Was `<Check>` in der Lektion verspricht, muss der Checker prüfen und umgekehrt. Ein Check-Eintrag bekommt `draft=False`, sobald die Lektion fertig ist.
- Nach dem Schreiben: `bun run build`, dann im Browser prüfen, dass keine Code-Blöcke überlaufen und keine JS-Fehler auftreten. Bewährt hat sich `playwright-core` mit einem lokal installierten Chromium/Edge für Screenshots und Interaktionstests.

## Werkstatt-Checker (`techvent-werkstatt/techvent.py`)

- Nur Standardbibliothek, Python ≥ 3.11 (`tomllib`). `CHECKS[day] = Door(draft=…, checks={"cookie": [...], "tree": [...], "reindeer": [...]})`. Höhere Stufen erben die Checks der niedrigeren.
- Helfer: `exists`, `contains` (Regex, IGNORECASE + MULTILINE, `README.md` wird ignoriert außer mit `exclude_readme=False`), `command` (`when=` Datei-Bedingung, `needs=` Tool im PATH oder `"module:<paket>"` für Python-Pakete, fehlt etwas → **skip** statt fail), `any_of`, `note(day)`, `min_commits`, `conventional_commits`, `contains_secret` (vergleicht SHA-256 großgeschriebener Wörter, für Rätsel-Codewörter ohne Klartext im Repo).
- Bestanden heißt: kein `fail` und mindestens ein `pass`.
- Die Stufe kommt aus `techvent.toml` (`[profile] default_level`, `[levels] "N" = …`).
- `.github/workflows/door-check.yml` prüft bei jedem Push alle Türchen und schreibt den Kalender zwischen `<!-- techvent:progress:start/end -->` ins README (Commit durch den Actions-Bot). Im Template-Repo selbst wird er übersprungen (`is_template`).
- Tag 6: Die Codewörter stehen nur als Hashes im Checker. Die Rätseldateien liegen in `site/public/files/nikolaus/nikolaus.zip`.
- Testen: Werkstatt in einen temporären Ordner kopieren, Beispiellösung anlegen, `python techvent.py check N --level reindeer`.
- End-to-End am 28.11.2026 mit einem Repo aus dem Template getestet: Der Door-Check läuft schon beim Initial-Commit, erkennt erledigte Türchen, der Bot committet den README-Kalender, und `[skip ci]` verhindert Schleifen. Bot-Commits (Autor endet auf `[bot]`) zählen nicht für `min_commits` und `conventional_commits`.
- Ein Ruleset auf `main` (Tag 2 🦌) sperrt den Bot-Push aus, und das `GITHUB_TOKEN` kann nicht auf die Bypass-Liste. Der Workflow nutzt deshalb optional das Secret `DEPLOY_KEY` (`ssh-key` im Checkout, „Deploy keys“ als Bypass). Schlägt der Push fehl, gibt es nur eine Warnung, der Job bleibt grün. Squash-Merges verlieren die einzelnen Conventional Commits, deshalb gibt Tag 2 🎄 einen Hinweis dazu (Fund aus dem Praxistest am 05.12.2026).

## Stand (28.11.2026)

- ✅ Alle 24 Türchen geschrieben (`status: ready`) und an Referenzlösungen verifiziert. Alle Checks in `techvent.py` sind final (`draft=False`). Details und bewusste Abweichungen stehen in `docs/PLATFORM.md`.
- **Suche:** Der Pagefind-Index enthält alle Türchen. `searchFilterJs` (über `head` in `astro.config.ts` auf jeder Starlight-Seite) blendet Treffer noch gesperrter Türchen per CSS (`:has`) im Browser aus, abhängig vom heutigen Datum. So ist **kein täglicher Rebuild** nötig. Eine frühere Build-Zeit-Lösung (Route-Middleware) wurde verworfen, weil Docker den Build-Schritt cached und neu geöffnete Türchen ohne Push unauffindbar blieben. Testen geht nur mit Produktions-Build (`bun run build && bunx astro preview`), im Dev-Modus ist die Suche aus.
- **Open-Graph-Bild** `site/public/og.png` (1200×630, gerendert aus HTML mit Edge/Playwright).
- **SEO:**
  - `src/routeData.ts` (Starlight-Route-Middleware) setzt Türchen-Titel („Terminal & Shell – Türchen 1 | Techvent“) und JSON-LD (`LearningResource` + `BreadcrumbList`).
  - Die Startseite (`Landing.astro`) hat JSON-LD `WebSite` + `Course` mit allen 24 Türchen.
  - `src/pages/robots.txt.ts` verweist auf die Sitemap (`@astrojs/sitemap` über Starlight, 27 URLs).
  - `src/content/docs/404.mdx` hat `noindex`.
  - Favicons: SVG plus ICO und PNG (48/192/180) in `public/`.
  - Die Startseite lädt Fraunces und Inter vor, sonst springt der Lead-Absatz beim Schriftwechsel (CLS war 0,12, jetzt 0).
  - Lighthouse: SEO, Accessibility und Best Practices jeweils 100.
- Offene Punkte:
  - Tag 14/15: MicroPython weder auf echtem ESP32 noch in Wokwi getestet. Tag 18: k3s auf dem Pi ungetestet. Test mit echter Hardware steht noch aus.
  - **Tag 19–21: Gemini-Weg ungetestet** (kein API-Key), nur Ollama ist verifiziert. Model-IDs aus der Doku.
  - Nicht ausgeführt: Trivy (Tag 9), Alertmanager (16), JWT/Rate-Limit-Teile (17 🦌), Calico/Ingress (18 🦌), MCP Inspector/Claude-Desktop-Anbindung (21), `gh release create` und `gitleaks-action` (24).
  - `httpx`-Deprecation-Warnung im TestClient (Tag 8 sagt: ignorieren).
  - Checkpoints („Stand nach Tag X“) sind für die Beta **bewusst weggelassen** (Entscheidung des Maintainers). Für die öffentliche Version: eigenes Repo bzw. Downloads, Basis sind die Referenzlösungen. Niemals ins Werkstatt-Template.
  - Lizenzen: Inhalte CC BY-SA 4.0 (`LICENSE-CONTENT.md`), Code MIT.

## Fallstricke (Windows-Umgebung)

- Python-Heredocs mit Regex: `"\\b"` in einem nicht-rohen String wird zum Backspace-Zeichen. Code-Änderungen lieber mit dem Edit-Tool machen, danach mit `python -W error::SyntaxWarning` prüfen.
- `data/wishlist-messy.csv` (Werkstatt) und `site/public/files/wishlist-messy.csv` sind absichtlich CRLF und unsauber: `.gitattributes` `-text`, nicht „reparieren“. Beide CSVs erzeugt ein deterministisches Skript (Seed 1823), die Top-Wünsche sind `LEGO Technic set` (54) und `video game` (53).
- Der Dev-Server lädt bei Dateiänderungen neu. Laufende Browser-Checks brechen dann mit „Execution context was destroyed“ ab, einfach wiederholen.
- In PowerShell 5.1 ist `curl` ein Alias, in Lektionen `curl.exe` empfehlen.

## Git-Konventionen

- Branch `main`. Jeder Push auf `main` geht per Dokploy automatisch live auf techvent.ludoo.dev, deshalb vorher `bun run build` ausführen. Beiträge von außen kommen per Pull Request, die CI baut die Seite.
- Commit-Nachrichten kurz und aussagekräftig, gern im Conventional-Commits-Stil. **Keine KI-Attribution** (kein „Co-Authored-By“ eines Assistenten, kein „Generated with …“).
- Agenten committen, pushen und öffnen Pull Requests nur nach ausdrücklicher Zustimmung der Person, für die sie arbeiten.
