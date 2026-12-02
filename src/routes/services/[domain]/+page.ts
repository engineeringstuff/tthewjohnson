import { error } from '@sveltejs/kit';
import { serviceDomains } from '#lib/services';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => serviceDomains.map(({ slug }) => ({ domain: slug }));

export const load: PageLoad = ({ params }) => {
	const domain = serviceDomains.find((item) => item.slug === params.domain);

	if (!domain) {
		error(404, 'Not found');
	}

	return { domain };
};
