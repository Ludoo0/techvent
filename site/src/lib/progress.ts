export type Level = 'cookie' | 'tree' | 'reindeer';

export const levels: Record<Level, { emoji: string; label: string; hint: string }> = {
	cookie: { emoji: '🍪', label: 'Plätzchen', hint: 'Einsteiger · geführt' },
	tree: { emoji: '🎄', label: 'Tannenbaum', hint: 'Etwas Erfahrung · mit Hinweisen' },
	reindeer: { emoji: '🦌', label: 'Rentier', hint: 'Fortgeschritten · nur Anforderungen' },
};

export const levelTabLabel = (l: Level) => `${levels[l].emoji} ${levels[l].label}`;

interface ProgressState {
	done: Record<string, { level: Level | null; at: string }>;
	opened: number[];
	spoilers: boolean;
}

const KEY = 'techvent:v1';
export const PROGRESS_EVENT = 'techvent:progress';

const empty = (): ProgressState => ({ done: {}, opened: [], spoilers: false });

export function load(): ProgressState {
	try {
		const raw = localStorage.getItem(KEY);
		return raw ? { ...empty(), ...JSON.parse(raw) } : empty();
	} catch {
		return empty();
	}
}

function save(state: ProgressState) {
	localStorage.setItem(KEY, JSON.stringify(state));
	window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: state }));
}

export function update(fn: (s: ProgressState) => void) {
	const s = load();
	fn(s);
	save(s);
}

export const isDone = (day: number) => Boolean(load().done[day]);

export function markDone(day: number, level: Level | null) {
	update((s) => {
		s.done[day] = { level, at: new Date().toISOString() };
		if (!s.opened.includes(day)) s.opened.push(day);
	});
}

export function unmarkDone(day: number) {
	update((s) => {
		delete s.done[day];
	});
}

export function markOpened(day: number) {
	update((s) => {
		if (!s.opened.includes(day)) s.opened.push(day);
	});
}

export function setSpoilers(on: boolean) {
	update((s) => {
		s.spoilers = on;
	});
}

export function reset() {
	localStorage.removeItem(KEY);
	window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: empty() }));
}

/** Aktive Stufe, wie sie Starlights synchronisierte Tabs speichern. */
export function activeLevel(): Level | null {
	const label = localStorage.getItem('starlight-synced-tabs__tv-level');
	const entry = (Object.keys(levels) as Level[]).find((l) => levelTabLabel(l) === label);
	return entry ?? null;
}
