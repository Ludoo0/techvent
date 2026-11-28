import { levelTabLabel, type Level } from './progress';

const STORAGE_KEY = 'starlight-synced-tabs__tv-level';

/**
 * Setzt die Stufe global: speichert sie im selben Format wie Starlights synchronisierte Tabs,
 * aktualisiert `html[data-tv-level]` (steuert alle Stufen-Schalter per CSS) und klickt den passenden
 * Tab der Mission, damit Starlight das richtige Panel zeigt.
 */
export function setLevel(level: Level) {
	const label = levelTabLabel(level);
	try {
		localStorage.setItem(STORAGE_KEY, label);
	} catch {
		/* privater Modus o. Ä. – Anzeige funktioniert trotzdem */
	}
	document.documentElement.dataset.tvLevel = level;
	const tab = [...document.querySelectorAll<HTMLAnchorElement>('.tv-levels starlight-tabs [role="tab"]')].find(
		(t) => t.textContent?.trim() === label,
	);
	if (tab && tab.getAttribute('aria-selected') !== 'true') {
		// Scrollposition halten: Starlight scrollt beim Tab-Wechsel nicht, der Panel-Wechsel kann aber die Höhe ändern.
		const y = window.scrollY;
		tab.click();
		window.scrollTo({ top: y });
	}
	document.querySelectorAll<HTMLButtonElement>('[data-tv-set-level]').forEach((b) => {
		b.setAttribute('aria-checked', String(b.dataset.tvSetLevel === level));
	});
}

export function currentLevel(): Level {
	return (document.documentElement.dataset.tvLevel as Level) || 'cookie';
}

/** Verknüpft alle Stufen-Buttons auf der Seite (idempotent). */
export function bindLevelButtons() {
	document.querySelectorAll<HTMLButtonElement>('[data-tv-set-level]').forEach((b) => {
		if (b.dataset.bound) return;
		b.dataset.bound = '1';
		b.setAttribute('aria-checked', String(b.dataset.tvSetLevel === currentLevel()));
		b.addEventListener('click', () => setLevel(b.dataset.tvSetLevel as Level));
	});
}
