// Key figures: replaces the numbers written in the HTML with the live ones.
// Reads both API formats: v1 (moncycle_app_nb_* keys) and v2 ({ data: { accounts, cycles, observations } }).
import { locales, type Lang } from '../i18n/config';

const V1_KEYS = {
	accounts: 'moncycle_app_nb_compte',
	cycles: 'moncycle_app_nb_cycle',
	observations: 'moncycle_app_nb_total_observation',
};
const TIMEOUT = 5000;

type Stats = Record<string, unknown>;

function read(json: any): Stats {
	if (json?.data) return json.data;
	return Object.fromEntries(Object.entries(V1_KEYS).map(([key, v1]) => [key, json?.[v1]]));
}

export async function initStats(root: HTMLElement | null): Promise<void> {
	if (!root) return;
	const lang = document.documentElement.lang as Lang;
	const format = new Intl.NumberFormat(locales[lang].dateLocale);
	const cells = [...document.querySelectorAll<HTMLElement>('[data-stat]')];
	try {
		const response = await fetch(root.dataset.statsSrc ?? '', { cache: 'no-cache', signal: AbortSignal.timeout(TIMEOUT) });
		if (!response.ok) throw new Error(String(response.status));
		const values = read(await response.json());
		// all or nothing: never show live and stale numbers side by side
		if (!cells.every((cell) => Number.isFinite(values[cell.dataset.stat ?? '']))) throw new Error('format');
		for (const cell of cells) cell.textContent = format.format(values[cell.dataset.stat ?? ''] as number);

		const date = document.querySelector<HTMLTimeElement>('[data-stats-date]');
		if (date) {
			const today = new Date();
			date.dateTime = today.toISOString().slice(0, 10);
			date.textContent = today.toLocaleDateString(locales[lang].dateLocale, { day: 'numeric', month: 'long', year: 'numeric' });
		}
	} catch {
		// keep the fallback figures written in the HTML
	}
}
