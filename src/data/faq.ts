import type { Tone } from '../i18n/types';
import { emojis } from './emojis';

// Themes of the questions, in display order. Their names are in src/i18n/<lang>/home.ts; the theme of a
// question is a field of src/i18n/<lang>/faq.ts.
export type FaqTheme = 'app' | 'data' | 'methods' | 'open';

export const faqThemes: { id: FaqTheme; tone: Tone; emoji: string }[] = [
	{ id: 'app', tone: 'green', emoji: emojis.notebook },
	{ id: 'data', tone: 'blue', emoji: emojis.lock },
	{ id: 'methods', tone: 'yellow', emoji: emojis.methods },
	{ id: 'open', tone: 'grey', emoji: emojis.code },
];

/** Emojis used as bullets in the list of an answer, by question */
export const faqBullets: Record<string, string[]> = {
	'faq-signup': ['👤', '📬', '🔑', '🗓️'],
	'faq-privacy': ['💚', '📍', '🤐', '🔬', '🔐'],
	'faq-opensource-benefits': ['👀', '🔑', '🌳', '🔎'],
};
