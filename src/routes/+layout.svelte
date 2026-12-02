<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
	import siteMetaData from '#lib/siteMetaData';
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicIn, cubicOut } from 'svelte/easing';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	let dark = $state(false);

	onMount(() => {
		dark = document.documentElement.classList.contains('dark');
	});

	function toggleTheme() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', dark ? '#111827' : '#ffffff');
		try {
			localStorage.setItem('theme', dark ? 'dark' : 'light');
		} catch (error) {
			void error;
		}
	}
</script>

<div class="app">
	<section class="w-full px-6 pb-12 antialiased bg-white dark:bg-gray-900">
		<div class="mx-auto max-w-8xl">
			<nav class="header">
				<div>
					<ul>
						<li>
							<a href={resolve('/')}>Home</a>
						</li>
						<li>
							<a href={resolve('/blog')}>Blog</a>
						</li>
						<li>
							<a href={resolve('/about')}>About Me</a>
						</li>
						<li>
							<button
								type="button"
								onclick={toggleTheme}
								aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
								aria-pressed={dark}
								class="block md:inline-block px-4 py-3 text-gray-900 dark:text-white hover:text-gray-900 font-bold text-lg md:text-2xl"
							>
								{dark ? 'Light' : 'Dark'}
							</button>
						</li>
					</ul>
				</div>
			</nav>
			<section>
				<div class="dark:bg-gray-900 mt-6">
					{#key data.pathname}
						<div
							class="max-w-screen-lg md:flex mx-auto dark:bg-gray-900"
							in:fly={{ easing: cubicOut, y: 10, duration: 300 }}
							out:fly={{ easing: cubicIn, y: -10, duration: 300 }}
						>
							{@render children()}
						</div>
					{/key}
				</div>
			</section>
			<footer>
				<div>
					<div class="media-icons">
						<a target="_blank" rel="noreferrer" href="https://github.com/engineeringstuff">
							<span class="sr-only">github</span>
							<img class="w-8 h-8" src="/icon/github_new.svg" alt="GitHub" />
						</a>
						<a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/codingjohnson/">
							<span class="sr-only">Linkedin</span>
							<img class="w-8 h-8" src="/icon/linkeding.svg" alt="LinkedIn" />
						</a>
						<a target="_blank" rel="noreferrer" href="mailto:m@tthewjohnson.com">
							<span class="sr-only">mail</span>
							<img class="w-8 h-8" src="/icon/mail.svg" alt="Email" />
						</a>
					</div>
					<div class="copyright">
						<div>Copyright © {new Date().getFullYear()}</div>
						<div>•</div>
						<a href={resolve('/')}>{siteMetaData.author}'s blog - {siteMetaData.slogan}</a>
					</div>
				</div>
			</footer>
		</div>
	</section>
</div>
