import type { Comment, Stamp, Word } from '../../data/example-cycles';

// Text of the interactive table. {day}, {start}, {end}, {count} and {text} are replaced by their values.
export const table = {
	title: 'Remplissez le tableau',
	day: 'Jour {day}',
	heading: 'Cycle du {start} <i>au {end}</i> de {count}j',
	note: 'Un exemple pour essayer. Rien n’est enregistré ni interprété.',
	entry: 'Saisie de la journée',
	stamps: 'Tampon',
	sensations: 'Sensations',
	observations: 'Observations',
	next: 'Jour suivant',
	fill: 'Remplir la suite',
	restart: 'Recommencer',
	pending: 'à renseigner',
	peak: 'jour sommet',
	union: 'union',
	// Read by screen readers as the table fills in
	announce: { day: 'Jour {day} : {text}', done: 'Cycle complet : {count} jours.' },
	stampNames: { red: 'rouge', yellow: 'jaune', baby: 'bébé', green: 'vert', unknown: 'jour non observé', pending: 'jour à renseigner' } satisfies Record<Stamp, string>,
	words: { dry: 'sec', damp: 'humide', wet: 'mouillé', slippery: 'glissant', nothing: 'rien', pasty: 'pâteux', creamy: 'crémeux', white: 'blanc', stretchy: 'filant', brown: 'brun', transparent: 'transparent', elastic: 'élastique' } satisfies Record<Word, string>,
	comments: { redTraces: 'avec traces rouges', notObserved: 'jour non observé', rightPain: 'douleur abdomen à droite' } satisfies Record<Comment, string>,
};
