<script lang="ts">
	import { resolve } from '$app/paths';
	import BookingLink from '#lib/BookingLink.svelte';
	import Seo from '#lib/Seo.svelte';
	import ArrowUpRight from '#lib/icons/ArrowUpRight.svelte';
	import Strokes from '#lib/icons/Strokes.svelte';
	import siteMetaData from '#lib/siteMetaData';

	const stats = [
		{ value: '25', label: 'years in technology' },
		{ value: '819', label: 'engineers led at DWP, UK Government' },
		{ value: '24+', label: 'UK government organizations advised' },
		{ value: '£67.5M', label: 'translation company acquisition (up to)' }
	];

	const roles = [
		{
			period: '2023 — now',
			role: 'CTO',
			org: 'Mirrexa.ai · AI and data platform',
			points: [
				'Joined Mirrexa in its early formation as an AI engineer; the work overlapped with my Gaston CTO role and became the foundation of Mirrexa.',
				'As CTO from 2024, set technical strategy, architected retrieval and RAG, built multi-agent products, ran model evaluation, post-training and fine-tuning with PyTorch, and led regulated client delivery.',
				'Built and led a globally distributed team; early multi-agent products generated ~$5M in annual revenue, and client operational costs fell by 30% in a measured engagement.',
				'Worked directly with a leading AI lab and with the UK Cabinet Office on AI coding-assistant adoption, helping them reach stakeholders across multiple government departments. Provided AI engineering training to hundreds of engineers at HM Courts & Tribunals Service (HMCTS).'
			]
		},
		{
			period: '2023 — 2024',
			role: 'CTO',
			org: 'Gaston.ai · early-stage B2B AI',
			points: [
				'Took the business from a £1.5M to a £10M valuation in under a year through new products and hands-on pre-sales.',
				'Built the MVP with post-training and PyTorch, validated it with UK Research and Innovation, and partnered with a major cloud provider on model training.',
				'Led a distributed team of 23 and built AI data products with major food retailers and a delivery platform.'
			]
		},
		{
			period: '2021 — 2023',
			role: 'Lead Architect',
			org: 'The Key LLC · private-equity-backed B2B SaaS',
			points: [
				'Led enterprise architecture in the office of the CTO for a 10,000-person, private-equity-backed business.',
				'Delivered a US health-data-compliant (HIPAA) B2B SaaS API platform, three native apps and a web app used by around 5 million end users.',
				'Defined the AI product roadmap and built Azure/GCP data pipelines; led ~30 engineers across 4 teams and 5 products.'
			]
		},
		{
			period: '2019 — 2021',
			role: 'Lead Architect',
			org: 'Scottish Government, UK',
			points: [
				'Led ~50 engineers, peaking at 65, across 7 teams and 3 deliverables, with a team of 5 architects.',
				'Designed a reusable AWS EKS platform with Istio, Terraform, Packer and Nomad.',
				'Delivered a greenfield Personnel Security Vetting System, implemented the UK Cyber Essentials Plus certification and won a UK public-sector innovation award.'
			]
		},
		{
			period: '2017 — 2019',
			role: 'Head of Software Engineering & DevOps',
			org: 'UK Government (DWP)',
			points: [
				'Scaled the engineering practice from ~200 to 819 engineers in six months.',
				'Delivered a central API platform across 120 teams and 130 delivery programs; removed consultancies and suppliers, with £200M in reported savings, and built a recruitment pipeline on the Apprenticeship Levy.',
				'Promoted to Head of Engineering during the role; led technical due diligence across 130 delivery programs with 11 direct reports.'
			]
		},
		{
			period: '2016 — 2017',
			role: 'Senior Architect',
			org: 'UK Government (Cabinet Office / Government Digital Service)',
			points: [
				"Helped deliver the Driver and Vehicle Licensing Agency's digital driving licence, GOV.UK Verify, the Government Platform as a Service, GOV.UK Notify and Department for Environment, Food and Rural Affairs livestock tracking.",
				'Contributed to the UK Government Service Standard, Technology Code of Practice and service-assessment design, and was Lead Technical Assessor on 30+ UK Government Service Standard assessments. Worked in HM Treasury (UK Treasury) spend controls, including chairing the Spend Approvals Board.',
				'Led the GOV.UK Verify review; sat on technical design authority boards for the Department for Work and Pensions, Driver and Vehicle Licensing Agency, Crown Prosecution Service and Government Digital Service.',
				'Helped several UK government departments open-source their work, including licensing, security and community guidance.'
			]
		},
		{
			period: '2015 — 2016',
			role: 'Principal Innovation Engineer',
			org: 'UK Government (DWP Research & Development)',
			points: [
				'Official DWP title: Senior Technical Architect; my role was Principal Innovation Engineer.',
				'Architected the National Critical Infrastructure API Gateway, which program-level reporting credits with more than £400M a year in avoided costs; brought Personal Independence Payment assessment tooling in-house, saving tens of millions.',
				'Delivered the Universal Credit Sanctions Task Force capability and ran blockchain and ML/AI trials.',
				'Led 12 engineers and mentored six apprentices.'
			]
		},
		{
			period: '2013 — 2015',
			role: 'Lead Architect',
			org: 'High-traffic real-time platform (contract)',
			points: [
				'Led a pass-through cache re-architecture for millions of parallel real-time operations.',
				'Used Riak, Erlang and WebSockets to stabilize peak-event traffic.',
				'Led a team of 6 reporting to the CTO and CPO.'
			]
		},
		{
			period: '2001 — 2013',
			role: 'Earlier engineering',
			org: 'Pertemps, Travel Counsellors, Bullhorn, Applied Language Solutions (later Capita), Access 2',
			points: [
				'Architect at Pertemps, designing a real-time CV-to-job matching system using ML/AI.',
				'Lead Engineer at Travel Counsellors and Applied Language Solutions (later Capita); early engineer at Applied Language Solutions, which was acquired by Capita in a deal worth up to £67.5M.',
				'Technical Architect at Bullhorn, re-architecting a car-insurance engine; Senior Engineer at Anderson Ward Davies and Access 2.'
			]
		}
	];

	const principles = [
		{
			title: 'Direct and pragmatic',
			body: 'You get a clear point of view, not a menu of every possible option.'
		},
		{
			title: 'Written, not theatrical',
			body: 'Recommendations are written down so your team can act on them after the engagement.'
		},
		{
			title: 'Fixed scope, no surprises',
			body: 'A short scope, a fee and a timeline are agreed before any work starts.'
		}
	];
</script>

<Seo
	title="About | Matt Johnson"
	description="Matt Johnson is a technology leader and consultant, currently CTO at Mirrexa.ai. He has led 819 engineers at DWP, UK Government, and advised 24+ UK government organizations."
/>

<section class="mx-auto max-w-[1180px] px-6 pt-12 sm:pt-16">
	<div class="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
		<div class="relative mx-auto w-full max-w-sm">
			<Strokes class="absolute -top-6 -right-4 h-10 w-10 text-ink sm:-right-6 dark:text-cream" />
			<div class="overflow-hidden rounded-[2rem] border-2 border-ink bg-peach">
				<img
					src={siteMetaData.author_image}
					alt="Portrait of Matt Johnson"
					width="900"
					height="900"
					loading="eager"
					class="block aspect-square h-full w-full object-cover"
				/>
			</div>
			<p class="mt-4 text-center text-sm font-semibold text-ink/70 dark:text-cream/70">
				Matt Johnson · CTO, AI & data platforms
			</p>
		</div>

		<div>
			<p class="eyebrow">About</p>
			<h1
				class="mt-4 font-heading text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.96] font-black tracking-[-0.04em]"
			>
				A career spent building, unblocking and leading technology teams.
			</h1>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl dark:text-cream/75">
				I'm Matt Johnson. I'm currently CTO at Mirrexa.ai, a B2B AI and data platform, and I've
				spent 25 years building and leading engineering teams, from early-stage startups to UK
				government programs. Now I work with CEOs and CTOs on the decisions that shape what gets
				built next.
			</p>
			<BookingLink variant="outline" label="Work with me" class="mt-8" />
			<div class="mt-4 flex items-center gap-3 text-sm font-semibold">
				<a
					href={siteMetaData.linkedin}
					target="_blank"
					rel="me noreferrer"
					class="underline decoration-2 underline-offset-4"
				>
					LinkedIn
				</a>
				<span class="text-ink/30 dark:text-cream/30" aria-hidden="true">·</span>
				<a
					href={siteMetaData.github}
					target="_blank"
					rel="me noreferrer"
					class="underline decoration-2 underline-offset-4"
				>
					GitHub
				</a>
			</div>
		</div>
	</div>

	<div
		class="mt-12 grid gap-6 border-y border-ink/15 py-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-cream/15"
	>
		{#each stats as stat (stat.label)}
			<div>
				<p class="font-heading text-3xl font-black sm:text-4xl">{stat.value}</p>
				<p class="mt-1 text-ink/65 dark:text-cream/65">{stat.label}</p>
			</div>
		{/each}
	</div>
	<p class="mt-6 text-sm font-semibold text-ink/65 dark:text-cream/65">
		References available on request.
	</p>
</section>

<section class="mx-auto max-w-[1180px] px-6 pt-16">
	<div class="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
		<div>
			<p class="eyebrow">What I do now</p>
			<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">
				Independent advice, without the consultancy overhead.
			</h2>
		</div>
		<div class="space-y-5 text-lg leading-relaxed text-ink/75 dark:text-cream/75">
			<p>
				Most of my work starts with one decision: a platform choice, a build-versus-buy call, an AI
				investment, a program that has lost momentum or a team that needs a different shape.
			</p>
			<p>
				I'm currently CTO at Mirrexa.ai, leading AI and data-platform delivery for enterprise and
				regulated clients. Before that I was CTO at Gaston.ai and led architecture at The Key. I've
				also spent years inside UK government, so I know how to make progress in complex
				organizations. I take on a small number of consulting engagements alongside my CTO role.
			</p>
			<p>
				I help you frame the options, test the trade-offs and commit to a direction. The output is a
				written recommendation and a plan your team can actually use.
			</p>
			<a
				href={resolve('/services')}
				class="inline-flex items-center gap-2 py-2 font-bold text-ink underline decoration-2 underline-offset-4 dark:text-cream"
			>
				Explore services
				<ArrowUpRight class="h-4 w-4" />
			</a>
		</div>
	</div>
</section>

<section class="mx-auto max-w-[1180px] px-6 pt-16">
	<p class="eyebrow">Selected career</p>
	<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">
		Where I've worked
	</h2>

	<div class="mt-8">
		{#each roles as role (role.period + role.org)}
			<div
				class="grid gap-3 border-t border-ink/15 py-6 sm:grid-cols-[170px_1fr] dark:border-cream/15"
			>
				<p
					class="font-heading text-sm font-black tracking-wide text-ink/65 uppercase dark:text-cream/65"
				>
					{role.period}
				</p>
				<div>
					<h3 class="font-heading text-xl font-black">{role.role}</h3>
					<p class="mt-1 text-sm font-semibold text-ink/65 dark:text-cream/65">{role.org}</p>
					<ul class="mt-3 space-y-2 text-ink/75 dark:text-cream/75">
						{#each role.points as point (point)}
							<li class="flex items-start gap-3">
								<span
									class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40 dark:bg-cream/40"
									aria-hidden="true"
								></span>
								<span>{point}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/each}
	</div>
</section>

<section class="mx-auto max-w-[1180px] px-6 pt-16">
	<h2 class="font-heading text-4xl font-black tracking-tight sm:text-5xl">How I work</h2>
	<div class="mt-8 grid gap-4 sm:grid-cols-3">
		{#each principles as principle (principle.title)}
			<div class="rounded-2xl border-2 border-ink bg-[#fffdf7] p-6 text-ink">
				<h3 class="font-heading text-xl font-black">{principle.title}</h3>
				<p class="mt-2 leading-relaxed text-ink/75">{principle.body}</p>
			</div>
		{/each}
	</div>
</section>

<section class="mx-auto mt-16 max-w-3xl px-6">
	<p class="eyebrow">The longer story</p>
	<h2 class="mt-3 font-heading text-4xl font-black tracking-tight sm:text-5xl">
		From a Commodore 64 to AI platforms.
	</h2>
	<div class="mt-6 space-y-5 text-lg leading-relaxed text-ink/75 dark:text-cream/75">
		<p>
			I got my first computer, a Commodore 64, one Christmas in the 1990s. I worked through the
			manual, started writing my own programs and never really stopped. By my teenage years I was
			building websites and business plans for my parents' companies. I've been building ever since.
		</p>
		<p>
			In 2001 I became a junior developer, prototyping a web-based SaaS product. A few years later I
			joined Applied Language Solutions (later Capita) as an early engineer, eventually helping it
			grow to an overseas office and a team of around 30. It was acquired by Capita in a deal worth
			up to £67.5 million.
		</p>
		<p>
			I then spent a decade in UK government technology: the UK Department for Work and Pensions
			(DWP) research and development, the UK Cabinet Office, the Scottish Government and back to
			DWP. There I scaled engineering from ~200 to 819 people, led 130 delivery programs, delivered
			£200M in reported savings and helped build national critical infrastructure credited with more
			than £400M a year in avoided costs.
		</p>
		<p>
			After government I led architecture at The Key, joined Mirrexa's early formation while I was
			CTO at Gaston.ai, and later became Mirrexa's CTO. I've also spoken at WebSummit and the Global
			Software Development Conference.
		</p>
		<p>
			Now I work independently with leaders who need a clear read on a hard technology decision. If
			that sounds useful, the next step is a 20-minute intro.
		</p>
	</div>
</section>
