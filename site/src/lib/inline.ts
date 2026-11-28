/**
 * JavaScript-Schnipsel für synchrone Inline-Scripts (`<script is:inline set:html={…}>`).
 * Sie laufen, bevor der Browser zum ersten Mal zeichnet, und verhindern so das Aufblitzen
 * falscher Zustände (gesperrte Lektionen, Türchen, Hero-Text). Die Modul-Scripts übernehmen danach.
 * Die Logik spiegelt `dates.ts` und `progress.ts`, bei Änderungen beide Stellen anpassen.
 */

/** Setzt `window.__tvAdventDay` (1 = 1. Dezember, < 1 vor der Saison), inkl. `?today=`-Override. */
export const adventDayJs = (year: number) => `
window.__tvAdventDay = (function () {
	var key = 'techvent:today';
	var param = new URLSearchParams(location.search).get('today');
	if (param === 'reset') sessionStorage.removeItem(key);
	else if (param && /^\\d{4}-\\d{2}-\\d{2}$/.test(param)) sessionStorage.setItem(key, param);
	var t = sessionStorage.getItem(key);
	if (!t) {
		var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
		var get = function (n) { return p.find(function (x) { return x.type === n; }).value; };
		t = get('year') + '-' + get('month') + '-' + get('day');
	}
	var d = t.split('-').map(Number);
	return Math.round((Date.UTC(d[0], d[1] - 1, d[2]) - Date.UTC(${year}, 11, 1)) / 864e5) + 1;
})();
window.__tvProgress = (function () {
	try { return JSON.parse(localStorage.getItem('techvent:v1') || '{}'); } catch (e) { return {}; }
})();
`;

/**
 * Stufe: setzt `html[data-tv-level]` aus der gespeicherten Tab-Wahl (Starlight-syncKey `tv-level`),
 * damit Stufen-Schalter und Missions-Kopf schon beim ersten Paint stimmen. Default: cookie.
 * Labels müssen zu `levelTabLabel()` in progress.ts passen.
 */
export const levelJs = `
(function () {
	var labels = { '🍪 Plätzchen': 'cookie', '🎄 Tannenbaum': 'tree', '🦌 Rentier': 'reindeer' };
	var stored = null;
	try { stored = localStorage.getItem('starlight-synced-tabs__tv-level'); } catch (e) {}
	document.documentElement.dataset.tvLevel = labels[stored] || 'cookie';
})();
`;

/**
 * Suche: Treffer noch gesperrter Türchen ausblenden. Der Pagefind-Index enthält alle Türchen,
 * gefiltert wird nach dem heutigen Datum im Browser, damit braucht es keinen täglichen Rebuild.
 */
export const searchFilterJs = `
(function () {
	var a = window.__tvAdventDay, css = '';
	for (var d = Math.max(a + 1, 1); d <= 24; d++) {
		css += '.pagefind-ui__result:has(a[href*="/tag/' + String(d).padStart(2, '0') + '/"]){display:none}';
	}
	if (!css) return;
	var style = document.createElement('style');
	style.textContent = css;
	document.head.appendChild(style);
})();
`;

/** Lektionsseite: sperrt den Inhalt, wenn das Türchen noch nicht offen ist. */
export const lockJs = (day: number) => `
if (window.__tvAdventDay < ${day}) document.documentElement.setAttribute('data-tv-locked', '');
`;

/** Hero: Status-Zeile, Call-to-Action und Schlitten-Fortschritt (spiegelt das Script in Hero.astro). */
export const heroJs = (year: number, base: string) => `
(function () {
	var a = window.__tvAdventDay, s = window.__tvProgress || {};
	var done = Object.keys(s.done || {}).length;
	var status = document.getElementById('hero-status');
	var cta = document.getElementById('hero-cta');
	var track = document.querySelector('.hero .track');
	if (!status || !cta || !track) return;
	track.style.setProperty('--p', String(done / 24));
	track.setAttribute('aria-valuenow', String(done));
	if (a < 1) {
		var n = 1 - a;
		status.innerHTML = n === 1 ? '❄️ Morgen öffnet sich das erste Türchen!' : '❄️ Noch <b>' + n + ' Tage</b> bis zum ersten Türchen – Zeit, die Werkstatt einzurichten.';
	} else if (a <= 24) {
		status.innerHTML = '🕯️ Heute ist <b>Türchen ' + a + '</b> offen · <b>' + done + '/24</b> erledigt';
		cta.href = '${base}tag/' + String(a).padStart(2, '0') + '/';
		cta.querySelector('.cta-label').textContent = 'Türchen ' + a + ' öffnen';
		cta.firstElementChild.textContent = '🎄';
	} else {
		status.innerHTML = '🎁 Frohe Weihnachten ${year}! Alle Türchen sind offen · <b>' + done + '/24</b> erledigt';
		cta.href = '#kalender';
		cta.querySelector('.cta-label').textContent = 'Zum Kalender';
	}
})();
`;

/** Kalender: Zustand aller Türchen setzen (locked/today/open, geöffnet, erledigt). */
export const calendarJs = `
(function () {
	var a = window.__tvAdventDay, s = window.__tvProgress || {};
	var done = s.done || {}, opened = s.opened || [];
	document.querySelectorAll('.door').forEach(function (el) {
		var day = Number(el.dataset.day);
		el.dataset.state = a < day ? 'locked' : a === day ? 'today' : 'open';
		if (done[day] || opened.indexOf(day) >= 0) el.setAttribute('data-opened', '');
		if (done[day]) el.setAttribute('data-done', '');
	});
})();
`;
