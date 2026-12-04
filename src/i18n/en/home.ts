import type { HistoryEntry, MethodFamily } from '../types';
import { publisherLink } from './publisher';

// Text of the sections of the home page. Same convention as ui.ts: element content may contain HTML,
// attributes (alt, label…) are plain text.
export const home = {
	hero: {
		title: 'Your cycle tracking notebook',
		tagline: 'For following a natural family planning method, cervical mucus or symptothermal, on your phone and computer.',
		primary: 'Create my account',
		secondary: 'Try the demo',
		coupleAlt: 'Drawing of a young couple. The man rests his hand on the woman’s shoulder. She holds her phone and turns towards him with a smile.',
		screenshotAlt: 'Chart of a cycle in moncycle.app, in symptomatic notation: one row per day, with the colour stamp, the sensations and the observations entered.',
	},
	how: {
		title: 'How it works',
		lead: 'Once you have learned the method from a teacher or instructor, one entry a day is enough.',
		steps: [
			{ title: 'You create your account', text: 'Choose the method you follow, a pseudonym (your initials are enough) and an email address that does not reveal your name. Then click the confirmation link that you receive by email: your chart is ready.' },
			{ title: 'Every evening, you record the day', text: 'You enter your sensations and observations, your period, and your temperature if you measure it. Then you choose the colour stamp that matches the day.' },
			{ title: 'Your chart takes shape', text: 'Day after day, in the notation of the method you have chosen. If you measure your temperature, its curve is displayed above the cycle.' },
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
		lead: 'The application is designed for women and couples who follow a natural family planning method. It replaces the paper notebook and does not interpret your chart for you.',
		figures: {
			// Fallback shown when the API cannot be reached (and in the raw HTML)
			accounts: { label: 'accounts opened', value: '2,190' },
			cycles: { label: 'cycles recorded', value: '18,000' },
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
			symptomatic: 'Symptomatic notation',
			fertilityCare: 'FertilityCare',
			password: 'Password',
		},
	},
	methods: {
		title: 'Your method, its notation',
		intro: 'moncycle.app supports cycle observation methods. They form two families, depending on what you observe (<a href="#history">where do they come from?</a>).',
		families: [
			{
				name: 'Cervical mucus methods',
				observed: 'You observe your cervical mucus.',
				badge: 'Supported',
				level: 'full',
				notations: {
					title: 'In the application, you choose between two notations:',
					items: [
						'<b>symptomatic</b>: colour stamps, with your sensations and observations written out in full',
						'<b>FertilityCare™</b>: the codes of the Creighton Model',
					],
				},
			},
			{
				name: 'Symptothermal methods',
				observed: 'You observe your cervical mucus and record your temperature on waking. Examples: Cyclamen, SensiPlan, Méthode M.',
				badge: 'Partly supported',
				level: 'partial',
				note: 'Your temperature curve is displayed above the cycle, but the application only makes partial use of it.',
			},
		] as MethodFamily[],
		interpretation: 'moncycle.app does not try to make predictions or to check that you follow the rules of the method. It does not replace your teacher or instructor. It is a digital aid, just like the paper notebook. If you are new to natural family planning, or if you have a question about a rule, contact a teacher or instructor from the association that teaches your method.',
	},
	history: {
		title: 'Where cervical mucus and symptothermal methods come from',
		lead: 'The two families of methods that moncycle.app supports do not rely on calculating dates, but on signs of the body: temperature, which rises after ovulation, and cervical mucus, which changes as ovulation approaches. Both signs were understood in the 20th century, largely thanks to two doctors from Melbourne, John and Evelyn Billings.',
		timeline: [
			{ label: '1930s', text: 'The first methods relied on calendar calculations, like the Ogino-Knaus method. In Germany, Father Wilhelm Hillebrand developed a method based on the temperature on waking, which rises after ovulation. It proved more reliable than calculation. Temperature was the first sign of the body to be used, and it is the second pillar of symptothermal methods.' },
			{ datetime: '1953', label: '1953', text: 'At the request of Father Maurice Catarinich, the neurologist John Billings began to search for a natural family planning method. The Ogino-Knaus method was considered too imprecise. He believed that cervical mucus, whose appearance and texture change during the cycle, shows the approach of ovulation better than any calculation.' },
			{ datetime: '1964-12', label: 'December 1964', text: 'John Billings published his first book, <cite lang="en">The Ovulation Method</cite>. His wife Evelyn, also a doctor, had proofread the manuscript and from then on worked with him, especially on cycles that were difficult to read. In women’s charts, she learned to recognise the patterns of dryness and mucus that come before ovulation, and also the patterns that show the infertile days.' },
			{ datetime: '1965', label: '1965', text: 'In Austria, the doctor Josef Rötzer published <cite lang="de">Kinderzahl und Liebesehe</cite>. He was the first to combine the observation of cervical mucus with the temperature curve. This was the first symptothermal method.' },
			{ datetime: '1972-02-05', label: '5 February 1972', text: '<cite lang="en">The Lancet</cite> published the study by John and Evelyn Billings. It was co-signed by H.&nbsp;G.&nbsp;Burger and by the researcher James Brown, who had come to Melbourne in 1962 to set up the endocrinology unit of the Royal Women’s Hospital. Hormone measurements confirmed what women had observed: changes in the mucus follow the changes in oestrogen and progesterone.' },
			{ label: '1970s', text: 'The two families went separate ways. John and Evelyn Billings, who had first taught both mucus and temperature, kept only the mucus. Their Ovulation Method became the first cervical mucus method. Symptothermal methods kept combining the two signs.' },
			{ label: '1980s', text: 'New methods grew out of both families. From 1985, the Pope Paul&nbsp;VI Institute, in the United States, taught the Creighton Model, a cervical mucus method whose notation is FertilityCare™. In Germany, a symptothermal method was developed from 1981 at the University of Düsseldorf. Taught since 1987, it is now called SensiPlan.' },
		] as HistoryEntry[],
		turningPoint: {
			title: 'What remains today',
			paragraphs: [
				'All these methods share the same principle: reading the signs of the body rather than counting days. The double confirmation by John and Evelyn Billings, by observation and by hormone measurements, gave them a scientific basis and made cervical mucus the marker that both families share.',
				'This is why moncycle.app is built around cervical mucus. Cervical mucus methods are recorded with colour stamps or with the FertilityCare™ codes, and symptothermal methods add the temperature curve.',
			],
		},
		reference: {
			title: 'The original article by the Billings',
			citation: 'Billings EL, Brown JB, Billings JJ, Burger HG. <cite>Symptoms and hormonal changes accompanying ovulation</cite>. The Lancet, 1972;1(7745):282-284. <a href="https://doi.org/10.1016/S0140-6736(72)90291-7" target="_blank" rel="noopener">doi:10.1016/S0140-6736(72)90291-7</a>',
			sourcesTitle: 'Sources',
			sources: [
				{ href: 'https://en.wikipedia.org/wiki/John_and_Evelyn_Billings', hreflang: 'en', label: 'John and Evelyn Billings, Wikipedia' },
				{ href: 'https://en.wikipedia.org/wiki/Fertility_awareness', hreflang: 'en', label: 'Fertility awareness, Wikipedia' },
				{ href: 'https://de.wikipedia.org/wiki/Symptothermale_Methode', hreflang: 'de', label: 'Symptothermale Methode, Wikipedia (German)' },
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
		lead: 'No subscription, no advertising. moncycle.app runs only on your donations.',
		items: ['the servers and the emails, at OVH', 'security and fixes', 'new features'],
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
		interpretation: { title: 'The interpretation of your chart is yours', preview: 'A digital aid, like the paper notebook' },
		install: { title: 'Install the application', preview: 'On iPhone and on Android' },
		history: { title: 'Where these methods come from', preview: 'John and Evelyn Billings, and the other pioneers' },
		tech: { title: 'Technical information', preview: 'Code, API, Docker, YunoHost' },
		terms: { title: 'Terms and important notice', preview: 'What to know before you start' },
	},
};
