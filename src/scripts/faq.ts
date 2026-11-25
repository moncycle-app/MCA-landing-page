// Questions: one theme at a time, and a search over the questions and the answers (accents ignored).
// Without JavaScript, all the questions are shown, grouped by theme.
import { onReveal } from './folds';

const normalise = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').toLowerCase();

export function initFaq(root: HTMLElement): void {
	const search = root.querySelector<HTMLInputElement>('[data-faq-search]');
	const status = root.querySelector<HTMLElement>('[data-faq-status]');
	const list = root.querySelector<HTMLElement>('.faq-groups');
	const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-faq-theme]')];
	const groups = [...root.querySelectorAll<HTMLElement>('[data-faq-group]')];
	if (!search || !status || !list || !buttons.length) return;

	const index = new Map([...root.querySelectorAll<HTMLElement>('.question')].map((question) => [question, normalise(question.textContent ?? '')]));
	let theme = buttons[0].dataset.faqTheme ?? '';

	function show(id: string): void {
		theme = id;
		search!.value = '';
		status!.textContent = '';
		list!.toggleAttribute('data-single', true);
		for (const question of index.keys()) question.hidden = false;
		for (const group of groups) group.hidden = group.dataset.faqGroup !== id;
		for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.faqTheme === id));
	}

	function find(): void {
		const words = normalise(search!.value).split(' ').filter(Boolean);
		if (!words.length) return show(theme);
		list!.toggleAttribute('data-single', false);
		for (const button of buttons) button.setAttribute('aria-pressed', 'false');
		let count = 0;
		for (const [question, text] of index) {
			question.hidden = !words.every((word) => text.includes(word));
			if (!question.hidden) count += 1;
		}
		for (const group of groups) group.hidden = !group.querySelector('.question:not([hidden])');
		const message = count === 0 ? root.dataset.foundNone : count === 1 ? root.dataset.foundOne : root.dataset.foundMany;
		status!.textContent = (message ?? '').replace('{count}', String(count));
	}

	for (const button of buttons) button.addEventListener('click', () => show(button.dataset.faqTheme ?? theme));
	search.addEventListener('input', find);
	onReveal((target) => {
		const group = target.closest<HTMLElement>('[data-faq-group]');
		if (group) show(group.dataset.faqGroup ?? theme);
	});
	show(theme);
	root.dataset.ready = '';
}
