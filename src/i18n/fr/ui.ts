import { publisherLink } from './publisher';

/** The disclaimer, a single wording reused wherever it appears (Methods section, FAQ, llms.txt; the footer has its own, with the trademarks). HTML. */
export const disclaimer = '<b>moncycle.app</b> est une application indépendante. Elle n’est liée à aucun organisme qui enseigne une méthode. Aucun ne l’a homologuée.';

// Text of the page chrome: head, header, footer, banners, 404 page, language selector.
// Convention: strings used as element content may contain HTML (entities such as &nbsp;, links);
// strings used as attributes (alt, label…) are plain text.
export const ui = {
	disclaimer,
	meta: {
		title: 'moncycle.app · carnet de suivi de cycle gratuit pour les méthodes symptomatiques et symptothermiques',
		description: 'Application web gratuite pour noter chaque jour votre glaire cervicale et votre température, selon une méthode symptomatique ou symptothermique.',
		socialTitle: 'Carnet de suivi de cycles, simple et libre · moncycle.app',
		socialDescription: 'Notez votre glaire cervicale et votre température, retrouvez votre tableau partout. Gratuit, sans publicité ni prédiction.',
		socialImageAlt: 'Carte d’aperçu moncycle.app : « Votre carnet de cycle, simple et gratuit », avec une capture du tableau de l’application',
	},
	// schema.org descriptions (JSON-LD)
	structuredData: {
		organization: 'Association française à but non lucratif (loi de 1901) qui développe et distribue moncycle.app.',
		application: 'Carnet de suivi de cycle féminin pour les méthodes de régulation naturelle des naissances, symptomatiques ou symptothermiques. Outil de bien-être\u00a0: ni dispositif médical, ni moyen de contraception.',
		operatingSystem: 'Tout navigateur récent (iPhone, Android, ordinateur)',
		browserRequirements: 'Nécessite JavaScript',
		sourceCode: 'moncycle.app (application web et API)',
		features: [
			'Suivi de la glaire cervicale et des règles',
			'Suivi de la température basale (facultatif)',
			'Notation symptomatique et notation FertilityCare',
			'Export PDF, CSV et NFP',
			'Envoi des cycles terminés par e-mail (option)',
			'Synchronisation entre appareils',
			'Mode sombre',
			'Authentification à deux facteurs (TOTP)',
		],
	},
	skipLink: 'Aller au contenu',
	header: {
		navLabel: 'Navigation principale',
		board: 'Mon tableau',
		links: [
			{ href: '#methods', label: 'Méthodes' },
			{ href: '#demo', label: 'Démo' },
			{ href: '#support', label: 'Soutenir' },
		],
	},
	language: {
		label: 'Langue',
	},
	// Shown on the pages of the other languages to visitors whose browser prefers this language
	banner: {
		message: 'Ce site est aussi disponible en français.',
		link: 'Lire en français',
		dismiss: 'Fermer',
	},
	newsBanner: {
		label: 'Dernière actualité',
		button: 'Lire l’article',
	},
	footer: {
		about: `moncycle.app est développée et distribuée par ${publisherLink}, association française à but non lucratif.`,
		coupleAlt: 'Le couple dessiné de moncycle.app, en buste, échangeant un sourire.',
		app: { title: 'L’application', register: 'Créer mon compte', board: 'Mon tableau', demo: 'Essayer la démo', install: 'Installer' },
		organization: { title: 'Association', donate: 'Faire un don' },
		contact: { title: 'Nous contacter', emailAlt: 'Adresse e-mail de contact (image)' },
		technical: { title: 'Technique', source: 'Code source', api: 'API', docker: 'Docker', yunohost: 'YunoHost', status: 'État du service' },
		terms: 'Conditions d’utilisation',
		credits: 'Dessin&nbsp;: <a href="https://by-bm.fr" target="_blank" rel="noopener">by.bm</a>.',
		disclaimer: '<b>moncycle.app</b> est une application indépendante. Elle n’est liée à aucun organisme qui enseigne une méthode, aucun ne l’a homologuée, et elle ne remplace pas l’enseignement de la méthode par une personne formée. FertilityCare™ et Creighton Model sont des marques du Saint Paul VI Institute.',
	},
	gallery: {
		lightbox: 'Capture d’écran agrandie',
		close: 'Fermer',
		lightboxPrevious: 'Capture précédente',
		lightboxNext: 'Capture suivante',
	},
	notFound: {
		title: 'Page introuvable · moncycle.app',
		description: 'Cette page n’existe pas.',
		heading: 'Page introuvable',
		text: 'Cette page n’existe pas.',
		link: 'Retourner à l’accueil',
	},
	// Block of this language on the selector page shown at "/"
	selector: {
		title: 'moncycle.app · carnet de suivi de cycle pour les méthodes symptomatiques et symptothermiques',
		description: 'Carnet de suivi de cycle gratuit pour les méthodes symptomatiques et symptothermiques. Choisissez votre langue.',
		text: 'Carnet de suivi de cycle gratuit pour les méthodes symptomatiques et symptothermiques.',
		cta: 'Continuer en français',
	},
};
