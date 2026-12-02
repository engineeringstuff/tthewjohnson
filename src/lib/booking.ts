import siteMetaData from '#lib/siteMetaData';

export function bookingUrl(service: string) {
	const url = new URL(siteMetaData.bookingUrl);
	url.searchParams.set(siteMetaData.bookingServiceParam, service);
	return url.toString();
}
