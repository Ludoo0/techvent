// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { days, daySlug, pad, weekLabels, weekOf, SEASON_YEAR } from './src/data/days';
import { adventDayJs, levelJs, searchFilterJs } from './src/lib/inline';
import rehypeSections from './src/lib/rehype-sections.mjs';

const SITE_URL = process.env.SITE_URL ?? 'http://localhost:4321';
const BASE_PATH = process.env.BASE_PATH ?? '/';

const weekGroups = ([1, 2, 3, 4] as const).map((w) => ({
	label: weekLabels[w],
	items: days
		.filter((d) => weekOf(d.day) === w)
		.map((d) => ({ label: `${pad(d.day)} · ${d.title}`, slug: daySlug(d.day) })),
}));

export default defineConfig({
	site: SITE_URL,
	base: BASE_PATH,
	trailingSlash: 'always',
	devToolbar: { enabled: false },
	markdown: { rehypePlugins: [rehypeSections] },
	integrations: [
		starlight({
			title: 'Techvent',
			description: 'Der Tech-Adventskalender: 24 Türchen, 24 Technologien – jeden Tag 30 Minuten.',
			defaultLocale: 'root',
			locales: { root: { label: 'Deutsch', lang: 'de' } },
			logo: { src: './src/assets/logo.svg', alt: '', replacesTitle: false },
			favicon: '/favicon.svg',
			// SEO: Seitentitel der Türchen + strukturierte Daten (JSON-LD)
			routeMiddleware: './src/routeData.ts',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: `${BASE_PATH.replace(/\/?$/, '/')}favicon.ico`, sizes: '48x48' } },
				{ tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '192x192', href: `${BASE_PATH.replace(/\/?$/, '/')}favicon-192.png` } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${BASE_PATH.replace(/\/?$/, '/')}apple-touch-icon.png` } },
				{ tag: 'meta', attrs: { property: 'og:image', content: new URL('og.png', new URL(BASE_PATH, SITE_URL)).href } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				// Datum + Fortschritt vor dem ersten Zeichnen; blendet Suchtreffer gesperrter Türchen aus
				{ tag: 'script', content: adventDayJs(SEASON_YEAR) + levelJs + searchFilterJs },
			],
			social: [{ icon: 'github', label: 'Werkstatt-Template auf GitHub', href: 'https://github.com/Ludoo0/techvent-werkstatt' }],
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/fraunces/full.css',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/tokens.css',
				'./src/styles/starlight.css',
				'./src/styles/lesson.css',
			],
			// Erlebnis-Layout statt Doku-Rahmen (siehe src/components/shell/)
			components: {
				PageFrame: './src/components/shell/PageFrame.astro',
				Header: './src/components/shell/Header.astro',
				TwoColumnContent: './src/components/shell/TwoColumnContent.astro',
				ContentPanel: './src/components/shell/ContentPanel.astro',
				PageTitle: './src/components/shell/Empty.astro',
				Footer: './src/components/shell/Footer.astro',
				ThemeProvider: './src/components/shell/ThemeProvider.astro',
				ThemeSelect: './src/components/shell/Empty.astro',
				Pagination: './src/components/overrides/Pagination.astro',
			},
			expressiveCode: {
				themes: ['night-owl'],
				// Lange Codezeilen umbrechen statt horizontal scrollen; ASCII-Diagramme (text) behalten ihre Form.
				defaultProps: {
					wrap: true,
					preserveIndent: true,
					overridesByLang: { 'text,txt,plaintext': { wrap: false } },
				},
				styleOverrides: {
					borderRadius: '0.75rem',
					codeFontFamily: "'JetBrains Mono Variable', ui-monospace, monospace",
				},
			},
			sidebar: [
				{
					label: 'Los geht’s',
					items: [
						{ label: '🏠 Zum Kalender', link: BASE_PATH },
						{ label: '🧰 Tag 0 · Werkstatt einrichten', slug: 'start' },
						{ label: '✨ Über Techvent', slug: 'ueber' },
					],
				},
				...weekGroups,
			],
		}),
	],
});
