// Folded blocks: a link to an anchor inside a closed block opens every parent; printing opens everything.

const preparations: ((target: Element) => void)[] = [];

/** Called with the target of a link before its parents are opened (e.g. to show the theme of a question) */
export const onReveal = (prepare: (target: Element) => void): void => { preparations.push(prepare); };

function reveal(): void {
	const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
	if (!target) return;
	for (const prepare of preparations) prepare(target);
	const closed: HTMLDetailsElement[] = [];
	for (let block = target.closest('details'); block; block = block.parentElement?.closest('details') ?? null) {
		if (!block.open) closed.push(block);
	}
	// no animation here: the browser scrolls to the target, which must not move afterwards
	document.documentElement.classList.add('folds-instant');
	for (const block of closed) block.open = true;
	target.scrollIntoView({ behavior: 'instant' });
	requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('folds-instant')));
}

export function initFolds(): void {
	addEventListener('hashchange', reveal);
	// the same link again does not change the hash, but the block may have been closed since
	document.addEventListener('click', (event) => {
		const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
		if (link && link.hash === location.hash) reveal();
	});
	if (location.hash) {
		reveal();
		// the browser scrolls to the fragment on its own: place the target again once everything is loaded
		if (document.readyState !== 'complete') addEventListener('load', reveal, { once: true });
	}

	let restore: (() => void)[] = [];
	addEventListener('beforeprint', () => {
		const questions = [...document.querySelectorAll<HTMLElement>('[data-faq] [hidden]')];
		for (const element of questions) element.hidden = false;
		restore = [() => { for (const element of questions) element.hidden = true; }];
		for (const block of document.querySelectorAll('details')) {
			const { name, open } = block;
			// an exclusive group would close its other blocks
			block.name = '';
			block.open = true;
			restore.push(() => { block.open = open; block.name = name; });
		}
	});
	addEventListener('afterprint', () => {
		for (const undo of restore) undo();
		restore = [];
	});
}
