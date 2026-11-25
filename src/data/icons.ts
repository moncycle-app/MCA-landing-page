// Icon sprite: decorative shapes, referenced with <use href='#…'> (see Icon.astro and IconSprite.astro).
// The inner markup of each <symbol>; the stroke and fill come from the CSS.

export const icons = {
	logo: { viewBox: '0 0 2 2', body: '<path fill="#ac2333" d="M0 0h1v1H0z"/><path fill="#fbca0b" d="M1 0h1v1H1z"/><path fill="#1e824c" d="M0 1h1v1H0z"/><path fill="#fff" d="M1 1h1v1H1z"/>' },
	left: { viewBox: '0 0 24 24', body: '<path d="M15 5l-7 7 7 7"/>' },
	right: { viewBox: '0 0 24 24', body: '<path d="M9 5l7 7-7 7"/>' },
	close: { viewBox: '0 0 24 24', body: '<path d="M6 6l12 12M18 6L6 18"/>' },
} as const;

export type IconName = keyof typeof icons;
