import type { Comment, Stamp, Word } from '../../data/example-cycles';

// Text of the interactive table. {day}, {start}, {end}, {count} and {text} are replaced by their values.
export const table = {
	title: 'Fill in the chart',
	day: 'Day {day}',
	heading: 'Cycle from {start} <i>to {end}</i>, {count}d',
	note: 'An example to try out. Nothing is saved or interpreted.',
	entry: 'Entry for the day',
	stamps: 'Stamp',
	sensations: 'Sensations',
	observations: 'Observations',
	next: 'Next day',
	fill: 'Fill in the rest',
	restart: 'Start again',
	pending: 'to fill in',
	peak: 'Peak day',
	union: 'intercourse',
	// Read by screen readers as the table fills in
	announce: { day: 'Day {day}: {text}', done: 'Cycle complete: {count} days.' },
	stampNames: { red: 'red', yellow: 'yellow', baby: 'baby', green: 'green', unknown: 'day not observed', pending: 'day to fill in' } satisfies Record<Stamp, string>,
	words: { dry: 'dry', damp: 'moist', wet: 'wet', slippery: 'slippery', nothing: 'nothing', pasty: 'pasty', creamy: 'creamy', white: 'white', stretchy: 'stretchy', brown: 'brown', transparent: 'transparent', elastic: 'elastic' } satisfies Record<Word, string>,
	comments: { redTraces: 'with red traces', notObserved: 'day not observed', rightPain: 'abdominal pain on the right' } satisfies Record<Comment, string>,
};
