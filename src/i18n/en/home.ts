import { publisherLink } from './publisher';

// Text of the sections of the home page. Same convention as ui.ts: element content may contain HTML,
// attributes (alt, label…) are plain text.
export const home = {
	hero: {
		keywords: 'Centre Billings France method · FertilityCare · Temperature',
		title: 'Your cycle tracking notebook, simple and free',
		tagline: 'For following the Billings and FertilityCare methods, on your phone and on your computer.',
		about: 'moncycle.app, the women’s cycle charting notebook for natural family planning methods',
		lead: 'Every evening, you record your observations of the day: your cervical mucus and your sensations. The application presents them as a clear chart, easy to read for you and for your teacher or instructor. It is free, has no advertising and makes no predictions.',
		primary: 'Create my account',
		secondary: 'Try the demo',
		small: `Web application for phones and computers, hosted in France. Developed and distributed by ${publisherLink}, a non-profit association.`,
		coupleAlt: 'Drawing of a young couple. The man rests his hand on the woman’s shoulder. She holds her phone and turns towards him with a smile.',
		screenshotAlt: 'Chart of a Billings cycle in moncycle.app: one row per day, with the colour stamp, the sensations and the observations entered.',
	},
	how: {
		title: 'How it works',
		lead: 'There is nothing to download from an app store. Once you have learned the method from a teacher or instructor, one entry a day is enough.',
		steps: [
			{ title: 'You create your account', text: 'Choose the method you follow, a pseudonym (your initials are enough) and an email address that does not reveal your name. Then click the confirmation link that you receive by email: your chart is ready.' },
			{ title: 'Every evening, you record the day', text: 'You enter your sensations and observations, your period, and your temperature if you measure it. Then you choose the colour stamp that matches the day.' },
			{ title: 'Your chart takes shape', text: 'Day after day, in the official notation of the method you have chosen. If you measure your temperature, its curve is displayed above the cycle.' },
			{ title: 'You export or share it', text: 'Export your cycles as PDF, CSV or NFP files at any time. You can also turn on automatic email delivery of each completed cycle, to your own address and to up to five recipients, such as your partner, your teacher or your instructor.' },
		],
		install: {
			title: 'Install the application on your phone',
			intro: 'moncycle.app is a web application. It is not available on the App Store or on Google Play. From your chart, add the page to your home screen. An icon appears, and the application then opens like any other app.',
			iphone: '<strong>On iPhone</strong>, in Safari: tap the Share button, then “Add to Home Screen”.',
			android: '<strong>On Android</strong>, in Chrome: open the menu at the top right, then choose “Add to Home screen”.',
			note: `${publisherLink} is preparing apps for iPhone and Android. Their release will be announced here. Until then, the web application is the only version available.`,
			iphoneAlt: 'Safari share menu on iPhone, with the “Add to Home Screen” option circled.',
			androidAlt: 'Chrome menu on Android, with the “Add to Home screen” option circled.',
		},
	},
	features: {
		title: 'Why choose moncycle.app',
		lead: 'The application is designed for women and couples who follow a natural family planning method. It replaces the paper notebook and never interprets your chart for you.',
		figures: {
			title: 'moncycle.app in figures',
			// Fallback shown when the API cannot be reached (and in the raw HTML)
			accounts: { label: 'accounts opened', value: '2,190' },
			cycles: { label: 'cycles recorded', value: '18,000' },
			observations: { label: 'observations entered', value: '372,700' },
			dateBefore: 'Rounded figures, as of ',
			dateLabel: '19&nbsp;October&nbsp;2026',
			dateAfter: '.',
		},
	},
	demo: {
		title: 'Try it without signing up',
		button: 'Open the demo',
		note: 'Public accounts, reset every hour. Do not enter anything personal in them.',
		videoCaption: 'Entering a few days, then switching to the mini view (video without sound).',
		accounts: {
			billings: 'Billings',
			fertilityCare: 'FertilityCare',
			password: 'Password',
		},
	},
	methods: {
		title: 'Your method, its notation',
		summary: [
			{ name: 'Centre Billings France method', badge: 'Compatible' },
			{ name: 'FertilityCare', badge: 'Compatible' },
			{ name: 'Cyclamen, SensiPlan, Méthode M', badge: 'Partly compatible' },
		],
		interpretation: 'moncycle.app does not try to make predictions or to check that you follow the rules of the method. It does not replace your teacher or instructor. It is a digital aid, just like the paper notebook. If you are new to natural family planning, or if you have a question about a rule, contact a teacher or instructor from the association that teaches your method.',
	},
	billings: {
		title: 'John and Evelyn Billings, the doctors who learned to read cervical mucus',
		lead: 'In Melbourne, Australia, a couple of doctors, John and Evelyn Billings, profoundly changed the way the cycle is tracked. Their work moved cycle tracking away from calculating dates and towards reading the signs of the body.',
				timeline: [
					{ datetime: '1953', label: '1953', text: 'At the request of Father Maurice Catarinich, the neurologist John Billings began to search for a natural family planning method. The Ogino-Knaus method, based on calendar calculations, was considered too imprecise. His intuition: cervical mucus, whose appearance and texture change during the cycle, shows the approach of ovulation better than any calculation.' },
					{ datetime: '1964-12', label: 'December 1964', text: 'John Billings published his first book, <cite lang="en">The Ovulation Method</cite>. His wife Evelyn, also a doctor, had proofread the manuscript. This is how she became interested in his work.' },
					{ datetime: '1965', label: '1965', text: 'From then on, Evelyn Billings worked with him, especially on cycles that were difficult to read. In women’s charts, she learned to recognise the patterns of dryness and mucus that come before ovulation, and also the patterns that show the infertile days.' },
					{ datetime: '1972-02-05', label: '5 February 1972', text: '<cite lang="en">The Lancet</cite> published the study by John and Evelyn Billings. It was co-signed by H.&nbsp;G.&nbsp;Burger and by the researcher James Brown, who had come to Melbourne in 1962 to set up the endocrinology unit of the Royal Women’s Hospital. Hormone measurements confirmed what women had observed: changes in the mucus follow the changes in oestrogen and progesterone.' },
				],
				turningPoint: {
					title: 'A turning point',
					paragraphs: [
						'This double confirmation, by observation and by hormone measurements, gave natural family planning methods a scientific basis. They no longer relied only on calculating dates. The work of John and Evelyn Billings did much to make cervical mucus a central marker. Today it is found in the symptothermal method, which combines mucus observation with temperature measurement, as well as in other fertility awareness methods.',
						'More than seventy years after John Billings began his research, knowing how to observe one’s cervical mucus remains one of the foundations of understanding one’s cycle.',
			],
		},
		reference: {
			title: 'The original article',
			citation: 'Billings EL, Brown JB, Billings JJ, Burger HG. <cite>Symptoms and hormonal changes accompanying ovulation</cite>. The Lancet, 1972;1(7745):282-284. <a href="https://doi.org/10.1016/S0140-6736(72)90291-7" target="_blank" rel="noopener">doi:10.1016/S0140-6736(72)90291-7</a>',
			sourcesTitle: 'Sources',
			sources: [
				{ href: 'https://en.wikipedia.org/wiki/John_and_Evelyn_Billings', hreflang: 'en', label: 'John and Evelyn Billings, Wikipedia' },
				{ href: 'https://fr.wikipedia.org/wiki/M%C3%A9thode_Billings', label: 'Méthode Billings, Wikipedia (in French)' },
				{ href: "https://www.sfsc.fr/pdf/La%20m%C3%A9thode%20de%20l'ovulation%20Billings.pdf", label: 'La méthode de l’ovulation Billings, SFSC (PDF, in French)' },
				{ href: 'https://link.springer.com/article/10.1007/BF01849421', hreflang: 'en', label: 'Fertility awareness in the 1990s, Springer' },
				{ href: 'http://www.cmq.org.uk/CMQ/2015/May/symptothermal_method_of_natural.html', hreflang: 'en', label: 'The Symptothermal Method of Natural Family Planning, Catholic Medical Quarterly' },
			] as { href: string; hreflang?: string; label: string }[],
		},
	},
	faq: {
		title: 'FAQ',
		fullTitle: 'Frequently asked questions',
		search: 'Search the questions',
		placeholder: 'Search, for example “export”',
		themesLabel: 'Themes',
		themes: { app: 'The application', data: 'Account and data', methods: 'The methods', open: 'Open source and AI' },
		count: { one: '1 question', many: '{count} questions' },
		found: { one: 'One question found', many: '{count} questions found', none: 'No question found. Try another word, or choose a theme.' },
		lead: 'Here you will find answers to the most common questions. To learn more, our <a href="{terms}">terms of service</a> explain how the application works and how your data is protected.',
		warning: '<strong>Important notice.</strong> moncycle.app is a charting tool. It is not a medical device or a method of contraception. It does not replace training in a natural family planning method, nor the advice of a health professional. For any question about your fertility or the rules of your method, contact your teacher or instructor. For any medical question, see a health professional.',
	},
	support: {
		title: 'Free, thanks to your donations',
		lead: 'moncycle.app has no subscription and no advertising. It depends entirely on your donations.',
		items: ['the servers and the emails, at OVH', 'security and fixes', 'improvements, year after year'],
		payment: `Secure payment through HelloAsso, for the benefit of the association ${publisherLink}.`,
		button: 'Donate',
	},
	tech: {
		title: 'Technical information',
		lead: 'moncycle.app is open-source software: a web application in HTML, CSS and JavaScript, with no build step, and an HTTP API in PHP that uses a MariaDB database.',
	},
	terms: {
		title: 'Terms of service and privacy',
		lead: 'The key points of our terms of service and our privacy policy, which comply with the GDPR.',
		items: [
			'moncycle.app is a <strong>cycle charting notebook</strong> and a wellness tool. It is not a medical device or a method of contraception.',
			'You must be at least <strong>18&nbsp;years old</strong> and have <strong>completed training</strong> in the natural family planning method you follow. The decisions are yours.',
			'Do not enter <strong>any information that identifies you</strong> or <strong>any medical health data</strong>.',
			'The application is free, with no advertising and no tracking. Your data is never sold, and it is hosted in France.',
			'You can view, export, change or delete your data at any time from “Settings”.',
			'An account with no activity for 4&nbsp;years is deleted, after a warning.',
		],
		// {terms} is replaced by the link to the terms of use of the page language
		more: 'Please read the <a href="{terms}">full terms of service and privacy policy</a> (version&nbsp;2.0, in effect from 1&nbsp;November&nbsp;2026) before you create an account.',
		alsoAvailable: 'The French version prevails. The terms are also available in:',
	},
	cycles: {
		// {cycles} and {accounts}: live figures, with the fallback values of features.figures
		title: '{cycles} cycles already recorded',
		text: 'By {accounts} accounts, with no advertising and no predictions. The code is open source and the data is hosted in France by OVH.',
		mini: 'Cycle from {start} to {end}, <b>{count}</b> days',
		miniLabel: 'Two example cycles in the mini view',
	},
	more: { title: 'Going further' },
	// Title and preview of the folded blocks
	folds: {
		how: { title: 'How it works, step by step', preview: 'From the account to the chart, in four steps' },
		features: { title: 'All the features', preview: 'Entries, exports, devices, data' },
		screenshots: { title: 'All the screenshots', preview: 'Ten screens of the application' },
		about: { title: 'About moncycle.app', preview: 'The application and the association' },
		interpretation: { title: 'The interpretation of your chart is yours', preview: 'A digital aid, like the paper notebook' },
		install: { title: 'Install the application', preview: 'On iPhone and on Android' },
		billings: { title: 'The story of John and Evelyn Billings', preview: 'From 1953 to the publication in The Lancet' },
		tech: { title: 'Technical information', preview: 'Code, API, Docker, YunoHost' },
		terms: { title: 'Terms and important notice', preview: 'What to know before you start' },
	},
};
