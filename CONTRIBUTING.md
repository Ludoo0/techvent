# Mitmachen bei Techvent

Schön, dass du helfen möchtest! 🎄 Techvent lebt davon, dass die Türchen funktionieren und verständlich sind.

## Fehler melden

Ein Befehl läuft nicht, eine Erklärung ist falsch oder der Türchen-Check meckert zu Unrecht? Öffne ein [Issue](../../issues/new/choose) und nenne Türchen, Stufe und deine Umgebung. Das hilft schon sehr.

## Lokal starten

Voraussetzungen: [Bun](https://bun.sh) und Node.js ≥ 22 (Astro 7).

```bash
cd site
bun install
bun run dev                      # http://localhost:4321
# Datum simulieren: http://localhost:4321/?today=2026-12-10 (zurück mit ?today=reset)
bun run build                    # muss fehlerfrei durchlaufen
```

`npm install && npm run dev` funktioniert ebenfalls. Bitte nur `bun.lock` committen, kein `package-lock.json`.

## Wo was liegt

| Pfad | Inhalt |
|---|---|
| `site/src/content/docs/tag/NN.mdx` | Die 24 Türchen (MDX) |
| `site/src/components/lesson/` | Bausteine für Lektionen (`Briefing`, `Levels`, `Check` …) |
| `site/src/components/shell/` | Layout der Lektionsseiten |
| `site/src/data/days.ts` | Titel, Bereich und Kalender-Daten aller Türchen |
| `docs/PLATFORM.md` | Technischer Vertrag der Nordpol-Plattform, an den sich alle Türchen halten |
| `CLAUDE.md` | Ausführliche Architektur- und Arbeitsnotizen (auch für KI-Assistenten) |

Der Türchen-Check (`techvent.py`) liegt im Template-Repo [techvent-werkstatt](https://github.com/Ludoo0/techvent-werkstatt). Was eine Lektion im Abschnitt `<Check>` verspricht, muss der Checker prüfen und umgekehrt. Bitte beide Repos zusammen ändern.

## Regeln für Lektionen

- Texte auf **Deutsch**, Anrede „du“. Code, Dateinamen, Commits und der Portfolio-Satz auf **Englisch**.
- Aufbau: Briefing → Konzept → Mission in drei Stufen (🍪 geführt, 🎄 mit Hinweisen, 🦌 nur Anforderungen) → Check → Bonus → Portfolio-Satz.
- **Jeder Befehl muss getestet sein.** Bitte alles, was du änderst, einmal selbst ausführen.
- ASCII-Diagramme höchstens ~70 Zeichen breit, sonst lieber eine Tabelle.

## Pull Requests

1. Fork, Branch, Änderung.
2. `bun run build` lokal, die CI baut die Seite bei jedem PR ebenfalls.
3. Kurze Beschreibung: Was ändert sich, und wie hast du es getestet?

Nach dem Merge geht die Seite automatisch live.

## Lizenz

Mit deinem Beitrag stimmst du zu, dass Inhalte unter [CC BY-SA 4.0](LICENSE-CONTENT.md) und Code unter [MIT](LICENSE) veröffentlicht werden.
