/**
 * Gliedert den Inhalt einer Lektion in Karten-Abschnitte:
 * Jede H2 bildet mit den folgenden Geschwistern ein `<section class="tv-section" data-kind="…">`.
 * Die Komponenten Check, Bonus und Portfolio beenden einen Abschnitt und stehen für sich.
 *
 * Funktioniert unabhängig davon, ob Starlights Heading-Plugin (`div.sl-heading-wrapper`) vor
 * oder nach diesem Plugin läuft. Es arbeitet nur auf der obersten Ebene des Dokuments.
 */

const STANDALONE = new Set(['Check', 'Bonus', 'Portfolio']);

const KINDS = [
	['🧠', 'concept'],
	['🛠', 'mission'],
	['🎬', 'briefing'],
	['📝', 'notes'],
];

function textOf(node) {
	if (!node) return '';
	if (node.type === 'text') return node.value;
	return (node.children || []).map(textOf).join('');
}

function classList(node) {
	const c = node.properties?.className ?? node.properties?.class;
	if (Array.isArray(c)) return c.map(String);
	return typeof c === 'string' ? c.split(/\s+/) : [];
}

/** Gibt die H2 zurück, wenn der Knoten eine H2 oder ein Starlight-Wrapper um eine H2 ist. */
function h2Of(node) {
	if (node.type !== 'element') return null;
	if (node.tagName === 'h2') return node;
	if (node.tagName === 'div' && classList(node).includes('level-h2')) {
		return (node.children || []).find((c) => c.type === 'element' && c.tagName === 'h2') ?? null;
	}
	return null;
}

function isStandalone(node) {
	return node.type === 'mdxJsxFlowElement' && STANDALONE.has(node.name);
}

function kindOf(h2) {
	const text = textOf(h2).trim();
	const hit = KINDS.find(([emoji]) => text.startsWith(emoji));
	return hit ? hit[1] : 'other';
}

export default function rehypeSections() {
	return (tree) => {
		const out = [];
		let current = null;

		for (const node of tree.children) {
			const h2 = h2Of(node);
			if (h2) {
				current = {
					type: 'element',
					tagName: 'section',
					properties: { className: ['tv-section', `tv-section--${kindOf(h2)}`], dataKind: kindOf(h2) },
					children: [node],
				};
				out.push(current);
				continue;
			}
			if (isStandalone(node)) {
				current = null;
				out.push(node);
				continue;
			}
			if (current) current.children.push(node);
			else out.push(node);
		}

		tree.children = out;
	};
}
