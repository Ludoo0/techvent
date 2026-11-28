import type { StarlightRouteData } from '@astrojs/starlight/route-data';

export interface RailItem {
	id: string;
	icon: string;
	label: string;
	title: string;
}

const EMOJI_LABEL = /^(\p{Extended_Pictographic}️?)\s*([^:]+?)\s*(?::\s*(.*))?$/u;

/** Abschnitte für Rail und Mobil-Sheet: Briefing, alle H2 der Seite, Check, Bonus. */
export function railItems(route: StarlightRouteData): RailItem[] {
	const tv = route.entry.data.techvent;
	const h2 = (route.toc?.items ?? [])
		.filter((i) => i.slug !== '_top' && i.depth === 2)
		.map((i) => {
			const m = i.text.match(EMOJI_LABEL);
			return m
				? { id: i.slug, icon: m[1], label: m[2], title: i.text }
				: { id: i.slug, icon: '•', label: i.text, title: i.text };
		});
	if (!tv) return h2;
	return [
		{ id: 'briefing', icon: '🎬', label: 'Briefing', title: 'Wichtel-Briefing' },
		...h2,
		{ id: `check-${tv.day}`, icon: '✅', label: 'Check', title: 'Türchen-Check' },
		{ id: 'bonus', icon: '🎁', label: 'Bonus', title: 'Extra-Glühwein' },
	];
}
