import { publisherLink } from './publisher';

/** The disclaimer, a single wording reused wherever it appears (Methods section, FAQ, llms.txt; the footer has its own, with the trademarks). HTML. */
export const disclaimer = '<b>moncycle.app</b> is independent. It is not linked to any organisation that teaches a method. None has approved it.';

// Text of the page chrome: head, header, footer, banners, 404 page, language selector.
// Convention: strings used as element content may contain HTML (entities such as &nbsp;, links);
// strings used as attributes (alt, label…) are plain text.
export const ui = {
	disclaimer,
	meta: {
		title: 'moncycle.app · free cycle charting notebook for cervical mucus and symptothermal methods',
		description: 'Free web application to record your cervical mucus and temperature each day, following a cervical mucus or symptothermal method.',
		socialTitle: 'Your cycle tracking notebook, simple and free · moncycle.app',
		socialDescription: 'Record your cervical mucus and temperature, and find your chart anywhere. Free, no advertising, no predictions.',
		socialImageAlt: 'moncycle.app preview card: “Your cycle chart, simple and free”, with a screenshot of the application chart',
	},
	// schema.org descriptions (JSON-LD)
	structuredData: {
		organization: 'French non-profit association (law of 1901) that develops and distributes moncycle.app.',
		application: 'Cycle charting notebook for women who follow a natural family planning method, cervical mucus or symptothermal. Wellness tool: not a medical device and not a method of contraception.',
		operatingSystem: 'Any recent browser (iPhone, Android, computer)',
		browserRequirements: 'Requires JavaScript',
		sourceCode: 'moncycle.app (web application and API)',
		features: [
			'Cervical mucus and period tracking',
			'Basal body temperature tracking (optional)',
			'Symptomatic and FertilityCare notations',
			'PDF, CSV and NFP export',
			'Email delivery of completed cycles (optional)',
			'Sync across devices',
			'Dark mode',
			'Two-factor authentication (TOTP)',
		],
	},
	skipLink: 'Skip to content',
	header: {
		navLabel: 'Main navigation',
		board: 'My chart',
		links: [
			{ href: '#methods', label: 'Methods' },
			{ href: '#demo', label: 'Demo' },
			{ href: '#support', label: 'Support' },
		],
	},
	language: {
		label: 'Language',
	},
	// Shown on the pages of the other languages to visitors whose browser prefers this language
	banner: {
		message: 'This website is also available in English.',
		link: 'Read in English',
		dismiss: 'Close',
	},
	newsBanner: {
		label: 'Latest news',
		button: 'Read the article',
	},
	footer: {
		about: `moncycle.app is developed and distributed by ${publisherLink}, a French non-profit association.`,
		coupleAlt: 'The drawn couple of moncycle.app, seen from the shoulders up, smiling at each other.',
		app: { title: 'The application', register: 'Create my account', board: 'My chart', demo: 'Try the demo', install: 'Install' },
		organization: { title: 'Association', donate: 'Donate' },
		contact: { title: 'Contact us', emailAlt: 'Contact email address (image)' },
		technical: { title: 'Technical', source: 'Source code', api: 'API', docker: 'Docker', yunohost: 'YunoHost', status: 'Service status' },
		terms: 'Terms of service',
		credits: 'Drawing: <a href="https://by-bm.fr" target="_blank" rel="noopener">by.bm</a>.',
		disclaimer: '<b>moncycle.app</b> is independent. It is not linked to any organisation that teaches a method, none has approved it, and it does not replace learning the method from a trained teacher. FertilityCare™ and Creighton Model are trademarks of the Saint Paul VI Institute.',
	},
	gallery: {
		lightbox: 'Enlarged screenshot',
		close: 'Close',
		lightboxPrevious: 'Previous screenshot',
		lightboxNext: 'Next screenshot',
	},
	notFound: {
		title: 'Page not found · moncycle.app',
		description: 'This page does not exist.',
		heading: 'Page not found',
		text: 'This page does not exist.',
		link: 'Back to the home page',
	},
	// Block of this language on the selector page shown at "/"
	selector: {
		title: 'moncycle.app · cycle charting notebook for cervical mucus and symptothermal methods',
		description: 'Free cycle charting notebook for cervical mucus and symptothermal methods. Choose your language.',
		text: 'Free cycle charting notebook for cervical mucus and symptothermal methods.',
		cta: 'Continue in English',
	},
};
