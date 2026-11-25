// The example cycles of the home page: the interactive table and the mini view. The words are in
// src/i18n/<lang>/table.ts. Nothing here is real data.

/** Stamps of the application; "unknown" is a day that was not observed, "pending" a day still to fill in */
export type Stamp = 'red' | 'yellow' | 'baby' | 'green' | 'unknown' | 'pending';
export type Sensation = 'dry' | 'damp' | 'wet' | 'slippery';
export type Observation = 'nothing' | 'pasty' | 'creamy' | 'white' | 'stretchy';
export type Word = Sensation | Observation | 'brown' | 'transparent' | 'elastic';
export type Comment = 'redTraces' | 'notObserved' | 'rightPain';

export const stampSymbols: Record<Stamp, string> = { red: '', yellow: '', baby: '👶', green: '', unknown: '?', pending: '👋' };
export const peakSymbol = '⛰️';
export const unionSymbol = '❤️';

/** What the visitor can choose in the interactive table, in display order */
export const choices = {
	stamps: ['red', 'yellow', 'baby', 'green'],
	sensations: ['dry', 'damp', 'wet', 'slippery'],
	observations: ['nothing', 'pasty', 'creamy', 'white', 'stretchy'],
} as const satisfies { stamps: Stamp[]; sensations: Sensation[]; observations: Observation[] };

export interface CycleDay {
	stamp: Stamp;
	/** Peak day, or number of days since the Peak day */
	peak?: true | number;
	union?: boolean;
	observations?: Word[];
	sensations?: Word[];
	comment?: Comment;
}

/** First day of the cycle of the table (UTC) */
export const cycleStart = '2026-10-11';
/** Days already filled in when the page opens with JavaScript */
export const daysFilled = 8;

export const cycle: CycleDay[] = [
	{ stamp: 'red' },
	{ stamp: 'red' },
	{ stamp: 'red' },
	{ stamp: 'red', observations: ['brown'], sensations: ['damp'] },
	{ stamp: 'yellow', union: true, observations: ['pasty', 'white'], sensations: ['dry'], comment: 'redTraces' },
	{ stamp: 'unknown', comment: 'notObserved' },
	{ stamp: 'yellow', observations: ['pasty', 'white'], sensations: ['dry'] },
	{ stamp: 'yellow', observations: ['pasty', 'white'], sensations: ['dry'] },
	{ stamp: 'baby', observations: ['creamy', 'white'], sensations: ['damp'] },
	{ stamp: 'baby', observations: ['creamy'], sensations: ['damp'] },
	{ stamp: 'baby', observations: ['stretchy', 'transparent'], sensations: ['wet'] },
	{ stamp: 'baby', observations: ['stretchy', 'transparent'], sensations: ['slippery'] },
	{ stamp: 'baby', peak: true, observations: ['transparent', 'elastic'], sensations: ['slippery'], comment: 'rightPain' },
	{ stamp: 'green', peak: 1, observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', peak: 2, observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', peak: 3, observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', union: true, observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', union: true, observations: ['nothing'], sensations: ['dry'] },
	{ stamp: 'green', peak: 8, union: true, observations: ['nothing'], sensations: ['dry'] },
];

/** Cycles of the mini view, newest first */
export const miniCycles: { start: string; days: CycleDay[] }[] = [
	{ start: cycleStart, days: cycle },
	{
		start: '2026-09-16',
		days: [
			{ stamp: 'red' },
			{ stamp: 'red' },
			{ stamp: 'red' },
			{ stamp: 'unknown' },
			{ stamp: 'green', peak: 1 },
			{ stamp: 'green', peak: 2, union: true },
			{ stamp: 'unknown' },
			{ stamp: 'green', peak: 1 },
			{ stamp: 'baby' },
			{ stamp: 'baby', union: true },
			{ stamp: 'baby' },
			{ stamp: 'baby', peak: true },
			{ stamp: 'baby', peak: 1 },
			{ stamp: 'green', peak: 2 },
			{ stamp: 'green', peak: 3 },
			{ stamp: 'green' },
			{ stamp: 'green' },
			{ stamp: 'green', union: true },
			{ stamp: 'green' },
			{ stamp: 'green' },
			{ stamp: 'green', union: true },
			{ stamp: 'unknown' },
			{ stamp: 'green' },
			{ stamp: 'green' },
			{ stamp: 'green', peak: 13 },
		],
	},
];
