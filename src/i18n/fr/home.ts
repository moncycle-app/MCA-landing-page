import type { HistoryEntry, MethodFamily } from '../types';
import { publisherLink } from './publisher';

// Text of the sections of the home page. Same convention as ui.ts: element content may contain HTML,
// attributes (alt, label…) are plain text.
export const home = {
	hero: {
		title: 'Votre carnet de suivi de cycles féminin',
		tagline: 'Pour suivre une méthode de régulation naturelle des naissances, symptomatique ou symptothermique, sur téléphone et ordinateur.',
		primary: 'Créer mon compte',
		secondary: 'Essayer la démo',
		coupleAlt: 'Dessin d’un jeune couple. L’homme pose la main sur l’épaule de la femme, qui tient son téléphone et se tourne vers lui en souriant.',
		screenshotAlt: 'Tableau d’un cycle en notation symptomatique dans moncycle.app : une ligne par jour, avec le tampon de couleur, les sensations et les observations saisies.',
	},
	how: {
		title: 'Fonctionnement',
		lead: 'Une fois la méthode apprise auprès d’un moniteur ou d’une instructrice, une saisie par jour suffit.',
		steps: [
			{ title: 'Vous créez votre compte', text: 'Choisissez la méthode suivie, un pseudonyme (vos initiales suffisent) et une adresse e-mail qui ne révèle pas votre nom. Cliquez ensuite sur le lien de confirmation reçu par e-mail et votre tableau est prêt.' },
			{ title: 'Chaque soir, vous notez la journée', text: 'Vous saisissez vos sensations et vos observations, vos règles, et votre température si vous la mesurez. Vous choisissez ensuite le tampon de couleur correspondant à la journée.' },
			{ title: 'Le tableau se construit', text: 'Jour après jour, dans la notation de la méthode choisie. Si vous mesurez votre température, sa courbe s’affiche au-dessus du cycle.' },
			{ title: 'Vous l’exportez ou le partagez', text: 'Exportez vos cycles au format PDF, CSV ou NFP à tout moment. Vous pouvez aussi activer l’envoi automatique par e-mail de chaque cycle terminé, à votre adresse et à cinq destinataires au plus, comme votre conjoint, votre moniteur ou votre instructrice.' },
		],
		install: {
			title: 'Installer l’application sur votre téléphone',
			intro: 'moncycle.app est une application web. Vous ne la trouverez pas sur l’App Store ou Google Play. Depuis votre tableau, ajoutez la page à l’écran d’accueil. L’application s’ouvre ensuite avec son icône, comme les autres.',
			iphone: '<strong>Sur iPhone</strong>, dans Safari&nbsp;: touchez le bouton Partager, puis «&nbsp;Sur l’écran d’accueil&nbsp;».',
			android: '<strong>Sur Android</strong>, dans Chrome&nbsp;: ouvrez le menu en haut à droite, puis choisissez «&nbsp;Ajouter à l’écran d’accueil&nbsp;».',
			note: `${publisherLink} prépare des applications pour iPhone et Android. Leur sortie sera annoncée ici. En attendant, seule l’application web est disponible.`,
			iphoneAlt: 'Menu de partage de Safari sur iPhone, avec l’option « Sur l’écran d’accueil » entourée.',
			androidAlt: 'Menu de Chrome sur Android, avec l’option « Ajouter à l’écran d’accueil » entourée.',
		},
	},
	features: {
		title: 'Pourquoi choisir moncycle.app',
		lead: 'L’application remplace le carnet papier des femmes et des couples qui suivent une méthode de régulation naturelle des naissances. Elle n’interprète pas le tableau à votre place.',
		figures: {
			// Fallback shown when the API cannot be reached (and in the raw HTML)
			accounts: { label: 'comptes ouverts', value: '2&nbsp;190' },
			cycles: { label: 'cycles enregistrés', value: '18&nbsp;000' },
			dateBefore: 'Chiffres arrondis, arrêtés au ',
			dateLabel: '19&nbsp;octobre&nbsp;2026',
			dateAfter: '.',
		},
	},
	demo: {
		title: 'Essayez sans vous inscrire',
		button: 'Ouvrir la démo',
		note: 'Comptes publics, réinitialisés toutes les heures. N’y notez rien de personnel.',
		videoCaption: 'Saisie de quelques journées, puis passage à la vue mini (vidéo sans son).',
		accounts: {
			symptomatic: 'Notation symptomatique',
			fertilityCare: 'FertilityCare',
			password: 'Mot de passe',
		},
	},
	methods: {
		title: 'Votre méthode, sa notation',
		intro: 'moncycle.app accompagne les méthodes d’observation du cycle. Elles forment deux familles, selon ce que vous observez (<a href="#history">d’où viennent-elles&nbsp;?</a>).',
		families: [
			{
				name: 'Méthodes symptomatiques',
				observed: 'Vous observez la glaire cervicale.',
				badge: 'Prise en charge',
				level: 'full',
				notations: {
					title: 'Dans l’application, vous choisissez entre deux notations&nbsp;:',
					items: [
						'<b>symptomatique</b>&nbsp;: des tampons de couleur, avec vos sensations et observations en toutes lettres',
						'<b>FertilityCare™</b>&nbsp;: les codes du modèle Creighton',
					],
				},
			},
			{
				name: 'Méthodes symptothermiques',
				observed: 'Vous observez la glaire cervicale et relevez votre température au réveil. Exemples&nbsp;: Cyclamen, SensiPlan, Méthode M.',
				badge: 'Prise en charge en partie',
				level: 'partial',
				note: 'Votre courbe de température s’affiche au-dessus du cycle, mais l’application ne l’exploite qu’en partie.',
			},
		] as MethodFamily[],
		interpretation: 'moncycle.app ne fait pas de prédiction et ne vérifie pas que vous respectez les règles de la méthode. Comme le carnet papier, c’est un support, qui ne remplace pas votre moniteur ou votre instructrice. Si vous découvrez les méthodes de régulation naturelle des naissances, ou si une règle soulève une question, adressez-vous à un moniteur ou à une instructrice de l’association qui enseigne la méthode que vous suivez.',
	},
	history: {
		title: 'D’où viennent les méthodes symptomatiques et symptothermiques',
		lead: 'Les deux familles de méthodes que suit moncycle.app ne reposent pas sur un calcul de dates, mais sur des signes du corps&nbsp;: la température, qui monte après l’ovulation, et la glaire cervicale, qui change à son approche. Ces deux signes ont été compris au XX<sup>e</sup>&nbsp;siècle, en grande partie grâce à deux médecins de Melbourne, John et Evelyn Billings.',
		timeline: [
			{ label: 'Années 1930', text: 'Les premières méthodes reposent sur un calcul de calendrier, comme la méthode Ogino-Knaus. En Allemagne, le père Wilhelm Hillebrand met au point une méthode fondée sur la température au réveil, qui monte après l’ovulation. Elle se révèle plus fiable que le calcul. La température est le premier signe du corps utilisé, et le deuxième pilier des méthodes symptothermiques.' },
			{ datetime: '1953', label: '1953', text: 'À la demande du père Maurice Catarinich, le neurologue John Billings entreprend de rechercher une méthode de régulation naturelle des naissances. La méthode Ogino-Knaus est jugée trop imprécise. Il pense que la glaire cervicale, dont l’aspect et la texture changent au fil du cycle, renseigne mieux qu’un calcul sur l’approche de l’ovulation.' },
			{ datetime: '1964-12', label: 'Décembre 1964', text: 'John Billings publie son premier livre, <cite lang="en">The Ovulation Method</cite>. Son épouse Evelyn, elle aussi médecin, en a relu le manuscrit et travaille désormais avec lui, en particulier sur les cycles difficiles à lire. Elle apprend à reconnaître, dans les tableaux des femmes, les schémas de sécheresse et de glaire qui précèdent l’ovulation, mais aussi ceux qui signalent les jours infertiles.' },
			{ datetime: '1965', label: '1965', text: 'En Autriche, le médecin Josef Rötzer publie <cite lang="de">Kinderzahl und Liebesehe</cite>. Il est le premier à associer l’observation de la glaire cervicale à la courbe de température. C’est la première méthode symptothermique.' },
			{ datetime: '1972-02-05', label: '5 février 1972', text: '<cite lang="en">The Lancet</cite> publie l’étude du couple Billings, cosignée par H.&nbsp;G.&nbsp;Burger et par le chercheur James Brown, arrivé à Melbourne en 1962 pour créer l’unité d’endocrinologie du Royal Women’s Hospital. Les dosages hormonaux confirment ce que les femmes observaient. Les changements de la glaire suivent les variations des œstrogènes et de la progestérone.' },
			{ label: 'Années 1970', text: 'Les deux familles se séparent. John et Evelyn Billings, qui enseignaient d’abord la glaire et la température, ne retiennent plus que la glaire. Leur méthode de l’ovulation devient la première méthode symptomatique. Les méthodes symptothermiques, elles, continuent d’associer les deux signes.' },
			{ label: 'Années 1980', text: 'De nouvelles méthodes naissent de ces deux familles. À partir de 1985, l’Institut Paul&nbsp;VI, aux États-Unis, enseigne le modèle Creighton, une méthode symptomatique dont la notation est celle de FertilityCare™. En Allemagne, une méthode symptothermique est développée à partir de 1981 à l’université de Düsseldorf. Enseignée depuis 1987, elle s’appelle aujourd’hui SensiPlan.' },
		] as HistoryEntry[],
		turningPoint: {
			title: 'Ce qu’il en reste aujourd’hui',
			paragraphs: [
				'Toutes ces méthodes partagent le même principe&nbsp;: lire les signes du corps plutôt que compter les jours. La double validation des Billings, par l’observation et par les dosages hormonaux, leur a donné une base scientifique et a fait de la glaire cervicale le repère commun aux deux familles.',
				'C’est pourquoi moncycle.app est construit autour de la glaire. Les méthodes symptomatiques s’y notent avec des tampons de couleur ou avec les codes FertilityCare™, et les méthodes symptothermiques y ajoutent la courbe de température.',
			],
		},
		reference: {
			title: 'L’article original des Billings',
			citation: 'Billings EL, Brown JB, Billings JJ, Burger HG. <cite>Symptoms and hormonal changes accompanying ovulation</cite>. The Lancet, 1972;1(7745):282-284. <a href="https://doi.org/10.1016/S0140-6736(72)90291-7" target="_blank" rel="noopener">doi:10.1016/S0140-6736(72)90291-7</a>',
			sourcesTitle: 'Sources',
			sources: [
				{ href: 'https://en.wikipedia.org/wiki/John_and_Evelyn_Billings', hreflang: 'en', label: 'John and Evelyn Billings, Wikipédia (anglais)' },
				{ href: 'https://en.wikipedia.org/wiki/Fertility_awareness', hreflang: 'en', label: 'Fertility awareness, Wikipédia (anglais)' },
				{ href: 'https://de.wikipedia.org/wiki/Symptothermale_Methode', hreflang: 'de', label: 'Symptothermale Methode, Wikipédia (allemand)' },
				{ href: 'https://link.springer.com/article/10.1007/BF01849421', hreflang: 'en', label: 'Fertility awareness in the 1990s, Springer (anglais)' },
				{ href: 'http://www.cmq.org.uk/CMQ/2015/May/symptothermal_method_of_natural.html', hreflang: 'en', label: 'The Symptothermal Method of Natural Family Planning, Catholic Medical Quarterly (anglais)' },
			] as { href: string; hreflang?: string; label: string }[],
		},
	},
	faq: {
		title: 'FAQ',
		fullTitle: 'Questions fréquentes',
		search: 'Chercher dans les questions',
		placeholder: 'Chercher, par exemple «\u00a0export\u00a0»',
		themesLabel: 'Thèmes',
		themes: { app: 'L’application', data: 'Compte et données', methods: 'Les méthodes', open: 'Open source et IA' },
		count: { one: '1 question', many: '{count} questions' },
		found: { one: 'Une question trouvée', many: '{count} questions trouvées', none: 'Aucune question trouvée. Essayez un autre mot, ou choisissez un thème.' },
		lead: 'Retrouvez ici les réponses aux questions les plus courantes. Pour aller plus loin, nos <a href="{terms}">conditions d’utilisation</a> détaillent le fonctionnement de l’application et la protection de vos données.',
		warning: '<strong>Avertissement.</strong> moncycle.app est un outil de notation. Ce n’est ni un dispositif médical, ni un moyen de contraception. Il ne remplace ni la formation à une méthode de régulation naturelle des naissances, ni l’avis d’un professionnel de santé. Pour toute question relative à votre fertilité ou aux règles de la méthode, adressez-vous à votre moniteur ou à votre instructrice. Pour toute question médicale, consultez un professionnel de santé.',
	},
	support: {
		title: 'Libre, grâce à vos dons',
		lead: 'Pas d’abonnement, pas de publicité. moncycle.app ne vit que de vos dons.',
		items: ['les serveurs et les e-mails, chez OVH', 'la sécurité et les corrections', 'les nouvelles fonctionnalités'],
		payment: `Paiement sécurisé via HelloAsso, au profit de l’association ${publisherLink}.`,
		button: 'Faire un don',
	},
	tech: {
		title: 'Informations techniques',
		lead: 'moncycle.app est un logiciel open source. Il comprend une application web en HTML, CSS et JavaScript, sans étape de compilation, et une API HTTP en PHP reposant sur une base de données MariaDB.',
	},
	terms: {
		title: 'Conditions d’utilisation et confidentialité',
		lead: 'L’essentiel de nos conditions d’utilisation et de notre politique de confidentialité, conformes au RGPD.',
		items: [
			'moncycle.app est un <strong>carnet de suivi de cycle</strong>, un outil de bien-être. Ce n’est ni un dispositif médical, ni un moyen de contraception.',
			'Vous devez avoir au moins <strong>18&nbsp;ans</strong> et avoir <strong>suivi une formation</strong> à la méthode de régulation naturelle des naissances que vous pratiquez. Les décisions vous appartiennent.',
			'Ne saisissez <strong>aucune information qui vous identifie</strong>, ni <strong>aucune donnée de santé médicale</strong>.',
			'Application gratuite, sans publicité ni pistage. Vos données sont hébergées en France et ne sont jamais vendues.',
			'Vous consultez, exportez, modifiez ou supprimez vos données à tout moment depuis «&nbsp;Réglage&nbsp;».',
			'Un compte sans activité pendant 4&nbsp;ans est supprimé, après avertissement.',
		],
		// {terms} is replaced by the link to the terms of use of the page language
		more: 'Nous vous invitons à lire les <a href="{terms}">conditions d’utilisation et la politique de confidentialité complètes</a> (version&nbsp;2.0, en vigueur à compter du 1<sup>er</sup>&nbsp;novembre&nbsp;2026) avant de créer un compte.',
		alsoAvailable: 'Elles sont également disponibles&nbsp;:',
	},
	cycles: {
		// {cycles} and {accounts}: live figures, with the fallback values of features.figures
		title: '{cycles} cycles déjà notés',
		text: 'Par {accounts} comptes, sans publicité ni prédiction. Le code est open source et les données sont hébergées en France par OVH.',
		mini: 'Cycle du {start} au {end} de <b>{count}</b> jours',
		miniLabel: 'Deux cycles d’exemple dans la vue mini',
	},
	more: { title: 'Pour aller plus loin' },
	// Title and preview of the folded blocks
	folds: {
		how: { title: 'Le fonctionnement, étape par étape', preview: 'Du compte au tableau, en quatre étapes' },
		features: { title: 'Toutes les fonctionnalités', preview: 'Saisie, exports, appareils, données' },
		screenshots: { title: 'Toutes les captures d’écran', preview: 'Dix écrans de l’application' },
		interpretation: { title: 'L’interprétation de votre tableau vous appartient', preview: 'Un support, comme le carnet papier' },
		install: { title: 'Installer l’application', preview: 'Sur iPhone et sur Android' },
		history: { title: 'D’où viennent ces méthodes', preview: 'John et Evelyn Billings, et les autres pionniers' },
		tech: { title: 'Informations techniques', preview: 'Code, API, Docker, YunoHost' },
		terms: { title: 'Conditions et avertissement', preview: 'Ce qu’il faut savoir avant de commencer' },
	},
};
