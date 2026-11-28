import type { AreaKey } from './areas';

/** Kalender-Jahr der aktuellen Saison. Türchen N öffnet am N. Dezember (Europe/Berlin). */
export const SEASON_YEAR = 2026;

export type DayKind = 'normal' | 'build' | 'nikolaus' | 'finale';
/** s = 1×1, w = 2×1 (breit), t = 1×2 (hoch), l = 2×2 (groß) */
export type DoorSize = 's' | 'w' | 't' | 'l';

export interface Day {
	day: number;
	title: string;
	area: AreaKey;
	teaser: string;
	kind: DayKind;
	size: DoorSize;
}

/** Quelle der Wahrheit für Kalender, Sidebar und Navigation. Synchron halten mit docs/TOPICS.md. */
export const days: Day[] = [
	{ day: 1, title: 'Terminal & Shell', area: 'admin', kind: 'normal', size: 'w', teaser: 'Pipes, Filter und dein erstes Skript – die Wunschzettel-CSV wird ausgewertet.' },
	{ day: 2, title: 'Git & GitHub', area: 'devops', kind: 'normal', size: 's', teaser: 'Commits, Branches, Pull Requests – du richtest deine eigene Werkstatt ein.' },
	{ day: 3, title: 'Wie das Internet funktioniert', area: 'network', kind: 'normal', size: 't', teaser: 'IP, DNS, TCP und Ports: Wir verfolgen den Weg eines Wunschzettels.' },
	{ day: 4, title: 'HTTP & REST-APIs', area: 'swe', kind: 'normal', size: 's', teaser: 'Requests, Responses, Statuscodes – mit curl die Welt befragen.' },
	{ day: 5, title: 'Deine erste API', area: 'swe', kind: 'build', size: 'l', teaser: 'Bau-Tag: Mit FastAPI entsteht die wishlist-api.' },
	{ day: 6, title: 'Hashes & Kryptografie', area: 'security', kind: 'nikolaus', size: 'l', teaser: 'Der Nikolaus hat eine verschlüsselte Botschaft hinterlassen …' },
	{ day: 7, title: 'Datenbanken & SQL', area: 'swe', kind: 'normal', size: 's', teaser: 'Wünsche dauerhaft speichern – mit SQLite und sauberem Schema.' },
	{ day: 8, title: 'Testing & TDD', area: 'swe', kind: 'normal', size: 's', teaser: 'Erst der Test, dann der Code: pytest für die Werkstatt.' },
	{ day: 9, title: 'Container mit Docker', area: 'devops', kind: 'normal', size: 'w', teaser: '„Läuft bei mir“ war gestern: Die API kommt in den Container.' },
	{ day: 10, title: 'CI/CD mit GitHub Actions', area: 'devops', kind: 'normal', size: 'w', teaser: 'Jeder Push wird getestet und gebaut – automatisch.' },
	{ day: 11, title: 'Linux-Administration', area: 'admin', kind: 'normal', size: 's', teaser: 'Benutzer, Rechte, Prozesse, systemd: Der Schlitten-Server wird eingerichtet.' },
	{ day: 12, title: 'Cloud & Infrastructure as Code', area: 'cloud', kind: 'build', size: 'l', teaser: 'Bau-Tag: Infrastruktur als Code mit OpenTofu.' },
	{ day: 13, title: 'Subnetze & Firewalls', area: 'network', kind: 'normal', size: 's', teaser: 'Subnetting, VLANs und Regeln: der Netzplan der Werkstatt.' },
	{ day: 14, title: 'Mikrocontroller & GPIO', area: 'embedded', kind: 'normal', size: 't', teaser: 'Die Lichterkette in Halle 3 bekommt endlich ordentliche Firmware.' },
	{ day: 15, title: 'Sensoren & MQTT', area: 'embedded', kind: 'normal', size: 's', teaser: 'Das Werkstatt-Thermometer funkt seine Messwerte.' },
	{ day: 16, title: 'Observability', area: 'devops', kind: 'normal', size: 'w', teaser: 'Logs, Metriken, Dashboards – sehen, was in der Werkstatt passiert.' },
	{ day: 17, title: 'Auth & OWASP', area: 'security', kind: 'normal', size: 'w', teaser: 'Krampus klopft an: Die API wird abgesichert.' },
	{ day: 18, title: 'Kubernetes', area: 'cloud', kind: 'normal', size: 's', teaser: 'Pods, Deployments, Services: Die Plattform zieht in den Cluster.' },
	{ day: 19, title: 'LLMs & Prompting', area: 'ai', kind: 'build', size: 'l', teaser: 'Bau-Tag: Ein KI-Klassifikator entscheidet – brav oder unartig?' },
	{ day: 20, title: 'Embeddings & RAG', area: 'ai', kind: 'normal', size: 's', teaser: '„Frag das Wichtel-Handbuch“ – KI mit eigenem Wissen.' },
	{ day: 21, title: 'Agents & MCP', area: 'ai', kind: 'normal', size: 'w', teaser: 'Ein KI-Agent bedient deine API ganz allein.' },
	{ day: 22, title: 'Algorithmen & Graphen', area: 'cs', kind: 'normal', size: 't', teaser: 'Dijkstra plant die schnellste Schlitten-Route.' },
	{ day: 23, title: 'Incident Response', area: 'ops', kind: 'normal', size: 's', teaser: 'Der Schlitten-Server brennt! Debuggen und Postmortem schreiben.' },
	{ day: 24, title: 'Bescherung', area: 'career', kind: 'finale', size: 'l', teaser: 'Dein Repo wird zum Portfolio-Projekt. Frohe Weihnachten!' },
];

/** Feste, gemischte Reihenfolge der Türchen im Kalender (wie bei einem echten Adventskalender). */
export const calendarOrder = [
	17, 5, 2, 11, 22, 9, 24, 8, 14, 1, 13, 19, 4, 20, 3, 6, 15, 10, 23, 12, 7, 21, 16, 18,
];

export const pad = (n: number) => String(n).padStart(2, '0');
export const daySlug = (n: number) => `tag/${pad(n)}`;
export const getDay = (n: number) => days.find((d) => d.day === n);

export const weekOf = (n: number) => (n <= 6 ? 1 : n <= 13 ? 2 : n <= 20 ? 3 : 4);
export const weekLabels = {
	1: 'Woche 1 · Das Fundament',
	2: 'Woche 2 · Bauen & Ausliefern',
	3: 'Woche 3 · Betreiben & Vernetzen',
	4: 'Woche 4 · Intelligenz & Finale',
} as const;

const weekdayFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', timeZone: 'UTC' });
export const weekdayOf = (n: number) => weekdayFmt.format(new Date(Date.UTC(SEASON_YEAR, 11, n)));
