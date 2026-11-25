import { locales, type Lang } from '../i18n/config';

const format = (lang: Lang, date: Date, options: Intl.DateTimeFormatOptions) =>
	new Intl.DateTimeFormat(locales[lang].dateLocale, { ...options, timeZone: 'UTC' }).format(date);

export function addDays(iso: string, days: number): Date {
	const date = new Date(`${iso}T00:00:00Z`);
	date.setUTCDate(date.getUTCDate() + days);
	return date;
}

/** "11 oct.", "11 Oct" */
export const shortDate = (lang: Lang, date: Date) => format(lang, date, { day: 'numeric', month: 'short' });

/** "11 OCT", as in the table of the application */
export const tableDate = (lang: Lang, date: Date) => shortDate(lang, date).replaceAll('.', '').toLocaleUpperCase(locales[lang].dateLocale);

/** "L", "M"… */
export const weekdayLetter = (lang: Lang, date: Date) => format(lang, date, { weekday: 'narrow' });
