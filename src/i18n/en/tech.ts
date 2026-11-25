import type { TechLink } from '../types';

export const techLinks: TechLink[] = [
	{
		emoji: 'code',
		href: 'https://github.com/moncycle-app/backend-api-web-app',
		title: 'Source code on GitHub',
		text: 'Web application, API, maintenance scripts and deployment documentation.',
	},
	{
		emoji: 'book',
		href: 'https://tableau.moncycle.app/api/',
		title: 'API documentation',
		text: 'API v2, described in the OpenAPI 3.0 format. You can use it with your own account, with an access token created in “Settings”.',
	},
	{
		emoji: 'box',
		href: 'https://hub.docker.com/r/jeanio/moncycle.app',
		title: 'Docker image',
		text: '<code>jeanio/moncycle.app</code>: the image creates its database schema on first start and runs the daily task itself.',
	},
	{
		emoji: 'home',
		href: 'https://install-app.yunohost.org/?app=moncycle',
		title: 'Install with YunoHost',
		text: 'To host your own instance on a YunoHost server, directly from its administration interface.',
	},
	{
		emoji: 'license',
		href: 'https://www.gnu.org/licenses/agpl-3.0.en.html',
		title: 'AGPL-3.0-or-later licence',
		text: 'It applies to the code. Your data remains yours.',
	},
	{
		emoji: 'status',
		href: 'https://status.moncycle.app',
		title: 'Service status',
		text: 'The availability of the service is monitored by updown.io, which has no access to any account data.',
	},
];
