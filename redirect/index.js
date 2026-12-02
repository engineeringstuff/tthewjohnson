export default {
	/**
	 * @param {Request} request
	 */
	fetch(request) {
		const url = new URL(request.url);
		url.protocol = 'https:';
		url.hostname = 'ma.tthewjohnson.com';
		url.port = '';
		return Response.redirect(url.toString(), 301);
	}
};
