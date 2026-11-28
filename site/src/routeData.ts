import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { SEASON_YEAR } from './data/days';

/** Heutiges Datum (Europe/Berlin) als YYYY-MM-DD, zum Build-Zeitpunkt. */
function berlinToday(): string {
	// Für Tests: TECHVENT_TODAY=2026-12-10 bun run build
	const override = process.env.TECHVENT_TODAY;
	if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
	const p = new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Europe/Berlin',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
	}).formatToParts(new Date());
	const get = (t: string) => p.find((x) => x.type === t)?.value;
	return `${get('year')}-${get('month')}-${get('day')}`;
}

/**
 * Noch gesperrte Türchen nicht in den Suchindex (Pagefind) aufnehmen, damit die Suche keine
 * Inhalte vorab verrät. Maßgeblich ist das Build-Datum: Damit neu geöffnete Türchen auffindbar
 * werden, muss die Seite nach Mitternacht neu gebaut werden (täglicher Rebuild, siehe README).
 * Mit TECHVENT_INDEX_ALL=1 lässt sich alles indexieren (z. B. für die Schul-Variante).
 */
export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const tv = route.entry.data.techvent;
	if (!tv || process.env.TECHVENT_INDEX_ALL === '1') return;
	const opens = `${SEASON_YEAR}-12-${String(tv.day).padStart(2, '0')}`;
	if (berlinToday() < opens) route.entry.data.pagefind = false;
});
