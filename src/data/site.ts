// Constants shared by the pages, the structured data and the generated files (sitemap, llms.txt…).
// The site URL itself comes from `site` in astro.config.mjs (Astro.site).

export const siteName = 'moncycle.app';
export const publisherName = 'Tech 4 Fertility';

/**
 * Whether the association accepts donations yet. While false, the support section (#support), its header link
 * and the donate link of the footer are left out of the pages; their text and markup stay in place.
 */
export const donationsOpen = false;

/**
 * Whether the history block (#history, "Where these methods come from") is shown in "Going further".
 * While false it is left out of the pages; its text and component stay in place.
 */
export const historyVisible = false;

/** Last modification of the home pages, for the sitemap */
export const homeLastmod = '2026-12-07';

/** Date of the fallback key figures written in the HTML of the home page (the texts are in src/i18n/<lang>/home.ts) */
export const figuresDate = '2026-10-19';

export const urls = {
	app: 'https://tableau.moncycle.app/',
	register: 'https://tableau.moncycle.app/register',
	api: 'https://tableau.moncycle.app/api/',
	status: 'https://status.moncycle.app',
	github: 'https://github.com/moncycle-app/backend-api-web-app',
	githubOrganization: 'https://github.com/moncycle-app',
	docker: 'https://hub.docker.com/r/jeanio/moncycle.app',
	yunohost: 'https://install-app.yunohost.org/?app=moncycle',
	license: 'https://www.gnu.org/licenses/agpl-3.0.html',
	// PLACEHOLDER: replace with the address of the HelloAsso page before publishing. Used by every donation link.
	donate: 'https://www.helloasso.com/',
	tech4fertility: 'https://tech4fertility.org/',
} as const;

// Remote JSON read by the browser (see scripts/news.ts and scripts/stats.ts).
// Override them in .env to test against another server (see .env.example).
export const endpoints = {
	news: import.meta.env.PUBLIC_NEWS_URL || `${urls.tech4fertility}latest-news.json`,
	// Tried in order: v3 first, v2 as a fallback (same format)
	stats: import.meta.env.PUBLIC_STATS_URL
		? [import.meta.env.PUBLIC_STATS_URL]
		: ['https://tableau.moncycle.app/api/v3/pub_stat', 'https://tableau.moncycle.app/api/v2/pub_stat'],
};
