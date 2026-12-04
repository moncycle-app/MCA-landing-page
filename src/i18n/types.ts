// Shapes of the content that exists once per language (src/i18n/<lang>/).
// French is the reference: `Messages` (index.ts) is the type of the French messages, so a language
// that misses or misspells a key does not compile.
import type { EmojiName } from '../data/emojis';
import type { FaqTheme } from '../data/faq';

/** Colour of a tinted block */
export type Tone = 'green' | 'yellow' | 'blue' | 'grey' | 'red';

export interface FaqEntry {
	id: string;
	theme: FaqTheme;
	/** HTML (non-breaking spaces as entities) */
	question: string;
	/** HTML blocks (<p> or <ul>), in order */
	answer: string[];
}

export interface Feature {
	emoji: EmojiName;
	/** HTML */
	title: string;
	/** HTML */
	text: string;
}

export interface FeatureGroup {
	title: string;
	features: Feature[];
}

/** A step of the history timeline */
export interface HistoryEntry {
	/** Machine-readable date (`<time datetime>`); omitted for a decade, which HTML cannot express */
	datetime?: string;
	label: string;
	/** HTML */
	text: string;
}

/** A family of methods in the Methods section, named after what is observed */
export interface MethodFamily {
	name: string;
	/** HTML: what is observed (and examples of methods) */
	observed: string;
	badge: string;
	/** Level of support: green badge when full, yellow when partial */
	level: 'full' | 'partial';
	/** Notations offered by the application for this family */
	notations?: {
		/** HTML */
		title: string;
		/** HTML, one per notation */
		items: string[];
	};
	/** HTML: what the application does with this family */
	note?: string;
}

export interface TechLink {
	emoji: EmojiName;
	href: string;
	/** HTML */
	title: string;
	/** HTML */
	text: string;
}

export interface ScreenshotText {
	alt: string;
	caption: string;
}

export interface LegalPage {
	title: string;
	/** Open Graph / Twitter title, kept short for link previews */
	socialTitle: string;
	description: string;
	/** Heading, one entry per line */
	h1: string[];
	version: string;
	/** Label of the language list, and the text of the link that leads to this language */
	languageLabel: string;
	readThis: string;
	/** Link back to the home page, at the top of the page */
	home: string;
	contents: { label: string; title: string; sections: { id: string; title: string }[] };
	footer: string;
	/** Last modification, for the sitemap */
	lastmod: string;
}
