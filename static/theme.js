try {
	const stored = localStorage.getItem('theme');
	const dark = stored
		? stored === 'dark'
		: window.matchMedia('(prefers-color-scheme: dark)').matches;
	document.documentElement.classList.toggle('dark', dark);
	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) {
		meta.setAttribute('content', dark ? '#151011' : '#f7f3e7');
	}
} catch (error) {
	void error;
}
