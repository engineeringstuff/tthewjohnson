try {
	const stored = localStorage.getItem('theme');
	const dark = stored
		? stored === 'dark'
		: window.matchMedia('(prefers-color-scheme: dark)').matches;
	document.documentElement.classList.toggle('dark', dark);
	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) {
		meta.setAttribute('content', dark ? '#111827' : '#ffffff');
	}
} catch (error) {
	void error;
}
