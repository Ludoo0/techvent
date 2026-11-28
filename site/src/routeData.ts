import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { areas } from './data/areas';
import { getDay } from './data/days';

/**
 * SEO für Starlight-Seiten:
 * - aussagekräftiger <title> für Türchen („Terminal & Shell – Türchen 1 | Techvent“)
 * - strukturierte Daten (JSON-LD): LearningResource als Teil des Kurses + BreadcrumbList
 */
export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const tv = route.entry.data.techvent;
	if (!tv || !context.site) return;

	const day = getDay(tv.day);
	const title = route.entry.data.title;
	const home = new URL(import.meta.env.BASE_URL, context.site).href;
	const url = new URL(context.url.pathname, context.site).href;

	const titleTag = route.head.find((h) => h.tag === 'title');
	if (titleTag) titleTag.content = `${title} – Türchen ${tv.day} | Techvent`;

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'LearningResource',
			name: title,
			headline: `Türchen ${tv.day}: ${title}`,
			description: tv.summary,
			url,
			inLanguage: 'de',
			learningResourceType: day?.kind === 'build' ? 'Projekt' : 'Lektion',
			educationalLevel: ['Einsteiger', 'Fortgeschritten', 'Profi'],
			teaches: `${areas[tv.area].label}: ${title}`,
			timeRequired: `PT${tv.duration}M`,
			isAccessibleForFree: true,
			license: 'https://creativecommons.org/licenses/by-sa/4.0/',
			position: tv.day,
			image: new URL('og.png', home).href,
			isPartOf: {
				'@type': 'Course',
				name: 'Techvent – der Tech-Adventskalender',
				url: home,
			},
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Techvent', item: home },
				{ '@type': 'ListItem', position: 2, name: `Türchen ${tv.day}: ${title}`, item: url },
			],
		},
	];

	route.head.push({
		tag: 'script',
		attrs: { type: 'application/ld+json' },
		content: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
	});
});
