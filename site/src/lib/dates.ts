import { SEASON_YEAR } from '../data/days';

export type DoorState = 'locked' | 'today' | 'open';

export interface BerlinDate {
	y: number;
	m: number; // 1-12
	d: number;
}

const OVERRIDE_KEY = 'techvent:today';

/** Heutiges Datum in Europe/Berlin. Für Tests per `?today=YYYY-MM-DD` überschreibbar (gilt für die Sitzung). */
export function today(): BerlinDate {
	if (typeof window !== 'undefined') {
		const param = new URLSearchParams(location.search).get('today');
		if (param === 'reset') sessionStorage.removeItem(OVERRIDE_KEY);
		else if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) sessionStorage.setItem(OVERRIDE_KEY, param);
		const stored = sessionStorage.getItem(OVERRIDE_KEY);
		if (stored) {
			const [y, m, d] = stored.split('-').map(Number);
			return { y, m, d };
		}
	}
	const parts = new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Europe/Berlin',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
	}).formatToParts(new Date());
	const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
	return { y: get('year'), m: get('month'), d: get('day') };
}

const serial = ({ y, m, d }: BerlinDate) => Date.UTC(y, m - 1, d) / 86_400_000;

/** Wie viele Tage seit dem 1. Dezember der Saison (1 = 1. Dezember). <1 vor der Saison. */
export function adventDay(t: BerlinDate = today()): number {
	return serial(t) - serial({ y: SEASON_YEAR, m: 12, d: 1 }) + 1;
}

export function doorState(day: number, t: BerlinDate = today()): DoorState {
	const a = adventDay(t);
	if (a < day) return 'locked';
	if (a === day) return 'today';
	return 'open';
}

export const formatDoorDate = (day: number) => `${day}. Dezember`;
