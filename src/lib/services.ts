export type ServiceColor = 'lavender' | 'lime' | 'peach' | 'cream';

export interface ServiceOffering {
	title: string;
	summary: string;
	description: string;
	includes: string[];
	goodFor: string;
}

export interface AdditionalService {
	title: string;
	summary: string;
	includes: string[];
}

export interface CaseStudy {
	client: string;
	sector: string;
	challenge: string;
	work: string;
	outcome: string;
}

export interface Engagement extends ServiceOffering {
	eyebrow: string;
	color: ServiceColor;
}

export interface ServiceDomain {
	slug: string;
	eyebrow: string;
	color: ServiceColor;
	primary: ServiceOffering;
	additional: AdditionalService[];
	caseStudies: CaseStudy[];
}

export const serviceColors: Record<ServiceColor, string> = {
	lavender: 'bg-lavender',
	lime: 'bg-lime',
	peach: 'bg-peach',
	cream: 'bg-[#fffdf7]'
};

export const featuredService: Engagement = {
	eyebrow: 'Fixed-scope engagement',
	color: 'lavender',
	title: 'Technology Direction Review',
	summary:
		"Bring one decision that's holding up your team. In two weeks, get a clear recommendation and a 90-day plan.",
	description:
		'A focused review for the decision your team keeps circling. We frame the options, test the trade-offs and leave you with a recommendation you can act on across AI, data platforms, architecture and team design.',
	includes: [
		'A review of the options and trade-offs',
		'A written recommendation',
		'A 90-day plan you can share with your team'
	],
	goodFor:
		'AI and data platform direction, build vs buy, architecture choices, team structure and regulated delivery.'
};

export const serviceDomains: ServiceDomain[] = [
	{
		slug: 'ai',
		eyebrow: 'AI',
		color: 'lavender',
		primary: {
			title: 'Assess an AI opportunity',
			summary: "Find where AI can earn its keep — and where it can't.",
			description:
				'A fixed-scope assessment of one AI opportunity: the use case, data and retrieval readiness, build vs buy/partner options, model evaluation, post-training and fine-tuning with PyTorch, risks and the smallest sensible first step. I bring hands-on AI delivery from building RAG and multi-agent products in production.',
			includes: [
				'An opportunity and data-readiness view',
				'Build vs buy and model options',
				'A recommendation and first step'
			],
			goodFor:
				'Teams under pressure to "do AI" who need a grounded place to start, especially where data is proprietary or regulated.'
		},
		additional: [
			{
				title: 'AI build-vs-buy review',
				summary: 'Compare vendors, platforms and in-house options against the real constraints.',
				includes: ['Vendor and platform comparison', 'Cost, data and risk view', 'A recommendation']
			},
			{
				title: 'AI product prototype',
				summary: 'Take one use case from idea to a working proof of value.',
				includes: [
					'A scoped prototype',
					'Evaluation and success measures',
					'A build and deployment plan'
				]
			},
			{
				title: 'RAG and multi-agent orchestration',
				summary:
					'Design, review and harden retrieval-augmented and multi-agent systems for production.',
				includes: [
					'Retrieval and agent architecture',
					'Evaluation and guardrails',
					'A build and hardening plan'
				]
			},
			{
				title: 'AI engineering training',
				summary:
					'Hands-on training for engineering teams building RAG, agentic and evaluation work; delivered to hundreds of engineers at HMCTS.',
				includes: ['A practical curriculum', 'Hands-on labs', 'Team-specific follow-up']
			},
			{
				title: 'AI coding assistant adoption',
				summary:
					'Adopt AI coding tools safely, with training and measurement across the engineering organization.',
				includes: ['An adoption strategy', 'Engineer training', 'Guardrails and adoption metrics']
			},
			{
				title: 'AI governance and risk review',
				summary:
					'Put sensible guardrails around data access, model risk and human oversight before you scale.',
				includes: ['A risk register', 'Data and model guardrails', 'An operating model']
			},
			{
				title: 'AI capability review',
				summary: 'Work out the skills, roles and delivery model you need to ship AI safely.',
				includes: ['A capability map', 'Hiring and partner options', 'A 90-day plan']
			},
			{
				title: 'Fractional AI leadership',
				summary:
					'Hands-on AI leadership for a team that needs CTO-level direction without a full-time hire.',
				includes: [
					'Technical and board-level leadership',
					'Architecture, hiring and partner choices',
					'A 90-day plan'
				]
			}
		],
		caseStudies: [
			{
				client: 'Mirrexa.ai',
				sector: 'AI and data platform · early formation to CTO',
				challenge:
					'Mirrexa needed to turn multi-agent orchestration into commercial AI products, then scale the platform for enterprise and regulated clients.',
				work: 'I joined in the early formation, building multi-agent orchestration and AI software-engineering products sold to a global ride-hailing platform and a financial publisher; the early work overlapped with my Gaston CTO role. As CTO I set technical strategy, architected retrieval and RAG, ran model evaluation, post-training and fine-tuning with PyTorch, and shipped to regulated financial-services clients with controls aligned to UK and US financial-services requirements. I also worked directly with a leading AI lab.',
				outcome:
					'The early products generated ~$5M in annual revenue; client operational costs fell by 30% in a measured engagement; and AI products went into production for regulated clients.'
			},
			{
				client: 'UK Government',
				sector: 'AI adoption · UK Cabinet Office and HM Courts & Tribunals Service',
				challenge:
					'Government needed to adopt AI coding assistants safely and consistently across departments.',
				work: 'Worked with the UK Cabinet Office on AI coding-assistant adoption, helping it reach stakeholders across multiple government departments. Delivered AI engineering training to hundreds of engineers at HM Courts & Tribunals Service (HMCTS), provided evidence and guidance to the UK Central Digital and Data Office, and worked directly with a leading AI lab on model feedback.',
				outcome:
					'A repeatable adoption playbook, hundreds of HMCTS engineers trained and a route into stakeholders across multiple government departments.'
			},
			{
				client: 'Gaston.ai',
				sector: 'B2B AI startup · CTO',
				challenge:
					'An early-stage AI company needed to validate a concept and reach product-market fit.',
				work: 'Built the MVP linking biometric and traditional data science with LLM analysis, including post-training with PyTorch; partnered with a major cloud provider on model training; and shipped AI data products with major food retailers and a delivery platform.',
				outcome:
					'The business moved from a £1.5M to a £10M valuation in under a year; the MVP was validated with UK Research and Innovation, and the team grew to 23.'
			}
		]
	},
	{
		slug: 'innovation',
		eyebrow: 'Innovation',
		color: 'lime',
		primary: {
			title: 'Scope a prototype',
			summary: 'Turn a promising idea into a focused, testable prototype.',
			description:
				'A focused engagement that turns an early idea into a prototype brief with a clear success measure, a build plan and the smallest team that can deliver it. I look for the non-obvious, low-cost move first, so you get useful evidence without a large spend. I have taken AI products from MVP to commercial traction and built regulated platforms from zero.',
			includes: ['A prototype brief', 'Success measures', 'A build plan and estimate'],
			goodFor: 'Leaders who need to test an idea before committing a full delivery team.'
		},
		additional: [
			{
				title: 'Cost-out and simplification review',
				summary:
					'Find non-obvious ways to reduce operating costs across cloud, vendors, licenses, architecture and process.',
				includes: [
					'A cost and complexity map',
					'Prioritized savings options',
					'A 90-day implementation plan'
				]
			},
			{
				title: 'Constraint-led innovation sprint',
				summary:
					'A focused sprint to reframe an expensive or stuck problem and find high-leverage, low-cost options.',
				includes: ['Problem reframing', 'Option generation', 'A low-cost test plan']
			},
			{
				title: 'Low-cost proof of value',
				summary:
					'Design and run a cheap experiment to test an idea before committing a full budget.',
				includes: [
					'A testable hypothesis',
					'A minimal experiment',
					'Evidence and a go/no-go recommendation'
				]
			},
			{
				title: 'Innovation due diligence',
				summary: 'An independent read on a technology bet or innovation portfolio.',
				includes: [
					'Technical and cost assessment',
					'Options and risks',
					'A board-ready recommendation'
				]
			},
			{
				title: 'Technical feasibility review',
				summary:
					'Pressure-test a new idea against the architecture, data, skills and constraints you already have.',
				includes: ['A feasibility assessment', 'Key risks', 'A path to a prototype']
			},
			{
				title: 'Zero-to-one build',
				summary: "Hands-on help to get the first version of a new product into users' hands.",
				includes: ['A working first version', 'A delivery plan', 'A handover to your team']
			},
			{
				title: 'Innovation portfolio review',
				summary: 'Decide which bets to double down on, pause or stop.',
				includes: ['A portfolio map', 'Evidence and options', 'A decision framework']
			}
		],
		caseStudies: [
			{
				client: 'Gaston.ai',
				sector: 'B2B AI startup · CTO',
				challenge:
					'An early-stage AI company needed to turn a promising concept into a product customers would pay for.',
				work: 'Built the MVP with post-training and PyTorch, validated the concept with UK Research and Innovation, led product and pre-sales, and hired and managed a distributed team of 23.',
				outcome:
					'The business moved from a £1.5M to a £10M valuation in under a year; the MVP was validated with UK Research and Innovation.'
			},
			{
				client: 'The Key LLC',
				sector: 'private-equity-backed B2B SaaS · lead architect',
				challenge:
					'A 10,000-person, private-equity-backed business needed to rationalize systems from acquisitions and launch a regulated product line.',
				work: 'Led enterprise architecture in the office of the CTO, defined the AI product roadmap, and delivered a US health-data-compliant (HIPAA) B2B SaaS API platform plus three native apps and a web app, with Azure and GCP data pipelines and AI/LLM features.',
				outcome:
					'A regulated platform used by around 5 million end users, with ~30 engineers across 4 teams and 5 products.'
			},
			{
				client: 'DWP, UK Government',
				sector: 'UK Government · innovation',
				challenge:
					'The department needed to prove it could deliver innovation in-house rather than through consultancies.',
				work: 'Delivered Personal Independence Payment assessment tooling, multiple proofs of concept and prototypes; led an Ethereum and Solidity blockchain trial, including a native wallet prototype for benefit claims; ran ML/AI trials with TensorFlow and PyTorch; mentored six apprentices.',
				outcome:
					'The in-house work saved money, supported 200+ engineering hires, and produced working prototypes that fed into live programs. Program-level reporting credits the API gateway with more than £400M a year in avoided costs, and the assessment tooling saved tens of millions.'
			}
		]
	},
	{
		slug: 'government',
		eyebrow: 'Government',
		color: 'peach',
		primary: {
			title: 'Unblock a digital program',
			summary: "An independent read on what's stuck and how to reset direction.",
			description:
				'A pragmatic diagnosis of what is slowing delivery, followed by a recovery plan that keeps stakeholders aligned and momentum intact. I have done this inside DWP, UK Government, the UK Cabinet Office and the Scottish Government.',
			includes: ['A diagnosis of what is stuck', 'Stakeholder alignment', 'A recovery plan'],
			goodFor: 'Program leaders facing delivery drag, supplier complexity or assurance pressure.'
		},
		additional: [
			{
				title: 'Service Standard assessment',
				summary:
					'An independent assessment against the UK Government Service Standard, with practical fixes before the formal panel.',
				includes: ['A readiness review', 'Gap analysis', 'A remediation plan']
			},
			{
				title: 'Technical design authority and assurance',
				summary: 'Independent architecture and design assurance for programs and gate reviews.',
				includes: [
					'Design and architecture reviews',
					'Assurance findings and risks',
					'A decision log and recommendations'
				]
			},
			{
				title: 'Open-source strategy',
				summary:
					'Publish government code safely, with licensing, security, procurement and community guidance.',
				includes: [
					'An open-source readiness review',
					'Licensing, security and intellectual-property guardrails',
					'A publishing and community plan'
				]
			},
			{
				title: 'Spend controls and business case review',
				summary:
					'A clear-eyed review of scope, cost and benefits before a major technology commitment.',
				includes: ['A business case review', 'Options and risks', 'A recommendation']
			},
			{
				title: 'Legacy modernisation strategy',
				summary: 'A realistic path away from legacy systems without stopping delivery.',
				includes: ['A system and risk map', 'A phased strategy', 'A 90-day plan']
			},
			{
				title: 'Supplier and delivery review',
				summary:
					'An independent view of supplier performance, the delivery model and what to change.',
				includes: ['A delivery review', 'Supplier and contract findings', 'A recovery plan']
			},
			{
				title: 'Digital capability and apprenticeship pipeline',
				summary: 'Build in-house engineering capability and reduce dependency on consultants.',
				includes: [
					'A capability gap map',
					'An apprenticeship and recruitment plan',
					'A 12-month capability build plan'
				]
			},
			{
				title: 'Digital leadership coaching',
				summary:
					'Support for new or newly promoted digital leaders navigating complex organizations.',
				includes: ['1:1 coaching', 'Stakeholder mapping', 'A personal plan']
			},
			{
				title: 'AI adoption in government',
				summary:
					'Adopt AI and AI coding assistants safely across departments, with training and guardrails.',
				includes: ['An adoption strategy', 'Engineer training', 'Governance and measurement']
			}
		],
		caseStudies: [
			{
				client: 'DWP, UK Government',
				sector: 'UK Government · engineering leadership',
				challenge:
					'A very large department needed to modernise legacy systems and scale engineering without losing control.',
				work: 'Scaled the engineering practice from ~200 to 819 engineers in six months, removed consultancies, and delivered a central API integration platform serving thousands of microservices across 120 teams, plus MDM/EUC and a secure CI/CD pipeline. I had 11 direct reports and led technical due diligence across 130 delivery programs.',
				outcome:
					'The changes delivered £200M in reported savings, supported 130 delivery programs, and built a security and recruitment pipeline that outlasted the program.'
			},
			{
				client: 'UK Government Digital Service',
				sector: 'UK Government · standards and assurance',
				challenge:
					'Departments needed independent assurance on digital spend, service standards and identity.',
				work: "Helped deliver the Driver and Vehicle Licensing Agency's digital driving licence, GOV.UK Verify, the Government Platform as a Service, GOV.UK Notify and Department for Environment, Food and Rural Affairs livestock tracking. Contributed to the UK Government Service Standard, Technology Code of Practice and service-assessment design, and was Lead Technical Assessor on 30+ UK Government Service Standard assessments. Worked across 24+ UK government organizations, including transport, environment, defense, justice, education and companies-registration agencies. Worked in HM Treasury (UK Treasury) spend controls, including chairing the Spend Approvals Board; led the GOV.UK Verify review; and sat on technical design authority boards for the Department for Work and Pensions, Driver and Vehicle Licensing Agency, Crown Prosecution Service and Government Digital Service. Helped several UK government departments open-source their work, including licensing, security and community guidance.",
				outcome:
					'Structured due diligence across government, clearer spend controls, and a stronger identity and service-assessment capability.'
			},
			{
				client: 'Scottish Government, UK',
				sector: 'UK Government · architecture',
				challenge:
					'A national program needed to move away from legacy suppliers and build in-house capability.',
				work: 'Led ~50 engineers, peaking at 65, across 7 teams and 3 deliverables, led a team of 5 architects, designed a reusable AWS EKS platform with Istio, Terraform, Packer and Nomad, and delivered a greenfield Personnel Security Vetting System with single sign-on, OnFido, SAML and OIDC.',
				outcome:
					'A UK public-sector innovation award and a stronger in-house engineering and cloud capability.'
			},
			{
				client: 'DWP Research & Development, UK Government',
				sector: 'UK Government · national infrastructure',
				challenge:
					'The department needed to open core systems, reduce supplier dependency and test emerging technology.',
				work: 'Architected the National Critical Infrastructure API Gateway, which program-level reporting credits with more than £400M a year in avoided costs; brought Personal Independence Payment assessment tooling in-house, saving tens of millions; delivered the Universal Credit Sanctions Task Force capability; and ran blockchain and ML/AI trials.',
				outcome:
					'A national API platform, lower supplier spend and a route from research prototypes into live services.'
			}
		]
	},
	{
		slug: 'engineering',
		eyebrow: 'Engineering',
		color: 'cream',
		primary: {
			title: 'Review your architecture or team',
			summary: 'A pragmatic review with recommendations you can share.',
			description:
				'A review of your architecture, delivery model or engineering leadership, focused on the few changes that will make the biggest difference. I have led engineering at 819-person scale and built teams from zero.',
			includes: ['An architecture or team review', 'Risks and priorities', 'A 90-day plan'],
			goodFor:
				'CTOs and engineering leaders who need an outside read before the next big investment.'
		},
		additional: [
			{
				title: 'Architecture review',
				summary: 'An independent read on your architecture, risks and the next sensible step.',
				includes: ['A system and risk map', 'Options and trade-offs', 'A recommendation']
			},
			{
				title: 'Platform engineering and developer experience review',
				summary:
					'Review your internal platform, CI/CD and developer experience for speed and reliability.',
				includes: [
					'Platform and CI/CD assessment',
					'Developer-experience findings',
					'A prioritized improvement plan'
				]
			},
			{
				title: 'Secure and regulated engineering review',
				summary:
					'Review architecture, delivery and controls for security-sensitive or regulated environments.',
				includes: ['Security and compliance review', 'Risk and control gaps', 'A remediation plan']
			},
			{
				title: 'Technical due diligence',
				summary:
					'An independent technical and delivery review for investors, boards or acquisition targets.',
				includes: [
					'Architecture, delivery and team assessment',
					'Cost and risk view',
					'A board-ready recommendation'
				]
			},
			{
				title: 'Engineering leadership review',
				summary: 'A confidential review of how the engineering function is set up and led.',
				includes: ['A leadership and operating review', 'Team feedback themes', 'A 90-day plan']
			},
			{
				title: 'Team topology and operating model',
				summary: 'Design the team shape, interfaces and decision rights to match the work.',
				includes: ['A team map', 'Interface and ownership proposals', 'A transition plan']
			},
			{
				title: 'Hiring and team build',
				summary: 'Define roles, run a credible process and build a team that can deliver.',
				includes: ['Role and scorecard design', 'Hiring process support', 'An onboarding plan']
			},
			{
				title: 'Delivery recovery',
				summary: 'Reset a team or program that has lost momentum.',
				includes: ['A delivery diagnosis', 'A recovery plan', 'Weekly support']
			},
			{
				title: 'AI engineering team build',
				summary:
					'Build an AI engineering capability that can ship RAG, agentic and evaluation work in production.',
				includes: [
					'A capability and role map',
					'Hiring and partner options',
					'A 90-day delivery plan'
				]
			}
		],
		caseStudies: [
			{
				client: 'Mirrexa.ai',
				sector: 'AI and data platform · CTO',
				challenge:
					'A distributed AI and data platform needed technical leadership from MVP through production.',
				work: 'Set technical strategy at board level, built MVPs to test product-market fit, then hired and mentored a globally distributed engineering team; led polyglot architecture across AI, data and application layers.',
				outcome:
					'AI products reached production for enterprise and regulated clients, client operational costs fell by 30% in a measured engagement, and the team scaled with the product.'
			},
			{
				client: 'DWP, UK Government',
				sector: 'UK Government · engineering leadership',
				challenge:
					'A large government department needed to scale engineering and improve security and delivery at the same time.',
				work: 'Scaled from ~200 to 819 engineers in six months, introduced a secure API boundary, open-sourced SAML/JWE components, built a GitLab security-compliance pipeline for the security operations center, and led technical due diligence across 130 delivery programs with 11 direct reports.',
				outcome:
					'£200M in reported savings, 130 delivery programs supported, and a stronger engineering, security and recruitment pipeline.'
			},
			{
				client: 'Scottish Government, UK',
				sector: 'UK Government · architecture and teams',
				challenge:
					'A national program needed in-house engineering capability and a reusable cloud platform.',
				work: 'Led ~50 engineers, peaking at 65, across 7 teams and 3 deliverables, led 5 architects, designed a reusable AWS EKS platform, and delivered a Personnel Security Vetting System.',
				outcome:
					'A UK public-sector innovation award and a platform other Scottish Government organizations could reuse.'
			},
			{
				client: 'A high-traffic real-time platform',
				sector: 'Real-time platform · contract',
				challenge:
					'The platform needed to survive millions of parallel real-time operations at peak events.',
				work: 'Led a pass-through cache re-architecture using Riak, Erlang and WebSockets, with a team of 6, ahead of major peak events.',
				outcome: 'Platform-wide stability and resilience through peak traffic.'
			},
			{
				client: 'Applied Language Solutions (later Capita)',
				sector: 'Private sector · founding engineer',
				challenge:
					'A translation company needed its first engineering capability and a series of new products.',
				work: 'As an early engineer I built project-management and sales systems, an ML-powered proofreading product, a gig-working platform, payment and telephony integrations, and opened an overseas office; the team grew to around 30.',
				outcome: 'Applied Language Solutions was acquired by Capita in a deal worth up to £67.5M.'
			}
		]
	}
];
