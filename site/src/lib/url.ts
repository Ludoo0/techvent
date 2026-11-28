/** Hängt den konfigurierten Base-Pfad (z. B. /techvent/ auf GitHub Pages) vor einen internen Pfad. */
export function withBase(path = '') {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	const clean = path.replace(/^\//, '');
	return `${base}/${clean}`;
}
