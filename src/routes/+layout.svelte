<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
	import BookingLink from '#lib/BookingLink.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';
	import siteMetaData from '#lib/siteMetaData';
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	let dark = $state(false);

	onMount(() => {
		dark = document.documentElement.classList.contains('dark');
	});

	function setTheme(value: boolean) {
		dark = value;
		document.documentElement.classList.toggle('dark', value);
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', value ? '#151011' : '#f7f3e7');
		try {
			localStorage.setItem('theme', value ? 'dark' : 'light');
		} catch (error) {
			void error;
		}
	}

	function isActive(href: string) {
		return data.pathname === href || data.pathname.startsWith(`${href}/`);
	}

	function navClass(href: string) {
		return `inline-flex items-center px-1.5 py-2.5 -my-2.5 transition hover:text-ink/70 dark:hover:text-cream/80 ${
			isActive(href) ? 'underline decoration-2 underline-offset-8' : ''
		} sm:px-0`;
	}
</script>

<div class="flex min-h-screen flex-col bg-cream text-ink dark:bg-night dark:text-cream">
	<a
		href="#main"
		class="pointer-events-none fixed top-4 left-4 z-[100] -translate-y-24 rounded-lg border-2 border-ink bg-cream px-4 py-3 font-bold text-ink opacity-0 transition-none focus:pointer-events-auto focus:translate-y-0 focus:opacity-100 dark:border-cream dark:bg-night dark:text-cream"
	>
		Skip to content
	</a>

	<header class="border-b border-ink/15 dark:border-cream/15">
		<div
			class="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5"
		>
			<a
				href={resolve('/')}
				class="inline-flex items-center py-2 -my-2 font-heading text-2xl font-black tracking-tight sm:text-3xl"
			>
				Matt Johnson
			</a>
			<nav
				class="flex flex-wrap items-center gap-x-1 gap-y-2 text-base font-semibold sm:gap-x-7 sm:text-lg"
				aria-label="Primary"
			>
				<a
					href={resolve('/about')}
					aria-current={isActive('/about') ? 'page' : undefined}
					class={navClass('/about')}
				>
					About
				</a>
				<a
					href={resolve('/services')}
					aria-current={isActive('/services') ? 'page' : undefined}
					class={navClass('/services')}
				>
					Services
				</a>
				<a
					href={resolve('/blog')}
					aria-current={isActive('/blog') ? 'page' : undefined}
					class={navClass('/blog')}
				>
					Blog
				</a>
				<a
					href={resolve('/projects')}
					aria-current={isActive('/projects') ? 'page' : undefined}
					class={navClass('/projects')}
				>
					Projects
				</a>
				<a
					href={siteMetaData.bookingUrl}
					target="_blank"
					rel="noreferrer"
					class="inline-flex min-h-11 items-center gap-1 rounded-lg border-2 border-ink px-3 py-3 text-sm font-bold leading-none sm:hidden dark:border-cream"
				>
					Book
					<ArrowUpRight class="h-3 w-3" />
				</a>
				<span class="hidden h-5 w-px bg-ink/20 sm:block dark:bg-cream/20"></span>
				<span class="hidden sm:inline-flex">
					<BookingLink label="Book a call" variant="outline" />
				</span>
				<button
					type="button"
					onclick={() => setTheme(!dark)}
					aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
					aria-pressed={dark}
					class="grid h-11 w-11 place-items-center rounded-full border-2 border-ink/20 text-ink transition hover:border-ink dark:border-cream/20 dark:text-cream dark:hover:border-cream"
				>
					<svg class="h-4 w-4 dark:hidden" viewBox="0 0 20 20" fill="none" aria-hidden="true">
						<path
							d="M16.5 12.4A7 7 0 017.6 3.5 7 7 0 1016.5 12.4z"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linejoin="round"
						/>
					</svg>
					<svg class="hidden h-4 w-4 dark:block" viewBox="0 0 20 20" fill="none" aria-hidden="true">
						<circle cx="10" cy="10" r="3.5" stroke="currentColor" stroke-width="1.8" />
						<path
							d="M10 2V4M10 16V18M2 10H4M16 10H18M4.3 4.3L5.7 5.7M14.3 14.3L15.7 15.7M15.7 4.3L14.3 5.7M5.7 14.3L4.3 15.7"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linecap="round"
						/>
					</svg>
				</button>
			</nav>
		</div>
	</header>

	<main id="main" class="flex-1">
		{@render children()}
	</main>

	<footer class="mt-20 border-t-2 border-ink dark:border-cream/30">
		<div
			class="mx-auto flex max-w-[1180px] flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between"
		>
			<p class="max-w-xl font-heading text-3xl leading-tight font-black tracking-tight sm:text-4xl">
				Have a decision to make?
			</p>
			<div class="flex flex-wrap items-center gap-4">
				<BookingLink variant="peach" label="Book a 20-minute intro" />
				<a
					href={resolve('/blog')}
					class="inline-flex items-center gap-2 py-2.5 -my-2.5 font-bold underline decoration-2 underline-offset-4"
				>
					Read the blog
					<ArrowUpRight class="h-4 w-4" />
				</a>
			</div>
		</div>
		<div class="border-t border-ink/15 dark:border-cream/15">
			<div
				class="mx-auto flex max-w-[1180px] flex-col gap-3 px-6 py-5 text-sm text-ink/65 dark:text-cream/65 sm:flex-row sm:items-center sm:justify-between"
			>
				<p>Copyright © {new Date().getFullYear()} Matt Johnson</p>
				<div class="flex flex-wrap gap-x-5 gap-y-2">
					<a
						href={siteMetaData.linkedin}
						target="_blank"
						rel="me noreferrer"
						class="inline-flex items-center px-2 py-3 -my-3 transition hover:text-ink dark:hover:text-cream"
					>
						LinkedIn
					</a>
					<a
						href={siteMetaData.github}
						target="_blank"
						rel="me noreferrer"
						class="inline-flex items-center px-2 py-3 -my-3 transition hover:text-ink dark:hover:text-cream"
					>
						GitHub
					</a>
				</div>
			</div>
		</div>
	</footer>
</div>
