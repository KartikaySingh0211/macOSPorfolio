const navLinks = [
	{
		id: 1,
		name: "Experience",
		type: "experience",
	},
	{
		id: 2,
		name: "Resume",
		type: "resume",
	},
	{
		id: 3,
		name: "Contact",
		type: "contact",
	},
];

const navIcons = [
	{
		id: 1,
		img: "/icons/wifi.svg",
	},
	{
		id: 2,
		img: "/icons/search.svg",
	},
	{
		id: 3,
		img: "/icons/user.svg",
	},
];

const dockApps = [
	{
		id: "finder",
		name: "Portfolio", // was "Finder"
		icon: "finder.png",
		canOpen: true,
	},
	// {
	// 	id: "safari",
	// 	name: "Articles", // was "Safari"
	// 	icon: "safari.png",
	// 	canOpen: true,
	// },
	{
		id: "contact",
		name: "Contact", // or "Get in touch"
		icon: "contact.png",
		canOpen: true,
	},
	{
		id: "terminal",
		name: "Skills", // was "Terminal"
		icon: "terminal.png",
		canOpen: true,
	},
	{
		id: "trash",
		name: "Archive", // was "Trash"
		icon: "trash.png",
		canOpen: false,
	},
];

const blogPosts = [
	{
		id: 1,
		date: "Sep 2, 2025",
		title:
			"TypeScript Explained: What It Is, Why It Matters, and How to Master It",
		image: "/images/blog1.png",
		link: "https://jsmastery.com/blog/typescript-explained-what-it-is-why-it-matters-and-how-to-master-it",
	},
	{
		id: 2,
		date: "Aug 28, 2025",
		title: "The Ultimate Guide to Mastering Three.js for 3D Development",
		image: "/images/blog2.png",
		link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-three-js-for-3d-development",
	},
	{
		id: 3,
		date: "Aug 15, 2025",
		title: "The Ultimate Guide to Mastering GSAP Animations",
		image: "/images/blog3.png",
		link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-gsap-animations",
	},
];

const techStack = [
	{
		category: "Frontend",
		items: ["React", "Next.js", "TypeScript", "JavaScript", "HLS.js"],
	},
	{
		category: "State Management",
		items: ["Redux", "RTK Query", "TanStack Query", "Zustand"],
	},
	{
		category: "Backend",
		items: ["Node.js", "NestJS", "REST APIs"],
	},
	{
		category: "Database",
		items: ["PostgreSQL", "Redis", "Drizzle ORM", "Prisma ORM"],
	},
	{
		category: "Languages",
		items: ["Java", "Python", "SQL", "Rust"],
	},
	{
		category: "Tools",
		items: ["AWS", "Docker", "Cloudflare R2", "GitHub Actions", "FFmpeg"],
	},
	{
		category: "AI Tools",
		items: ["GitHub Copilot", "Codex", "Claude Code", "Cursor"],
	},
];

const socials = [
	{
		id: 1,
		text: "Github",
		icon: "/icons/github.svg",
		bg: "#f4656b",
		link: "https://github.com/KartikaySingh0211/",
	},
	{
		id: 2,
		text: "LinkedIn",
		icon: "/icons/linkedin.svg",
		bg: "#05b6f6",
		link: "https://www.linkedin.com/in/kartikaysingh0211",
	},
];

const experiences = [
	{
		title: "Software Engineering Intern",
		company_name: "Motherson Technology Services Ltd.",
		icon: "/icons/motherson.png",
		iconBg: "#FFFFFF",
		date: "May 2026 - June 2026",
		points: [
			"Refactored and modularized an enterprise AI chatbot frontend into reusable React components.",
			"Separated API communication into dedicated service layers to improve debugging and future development.",
			"Resolved frontend issues for an AI chatbot platform deployed across multiple subsidiary companies.",
		],
	},
	{
		title: "Frontend Engineer – Application Architecture (Intern)",
		company_name: "Diversity Assam",
		icon: "/icons/diversityAssam.jpg",
		iconBg: "#312E81",
		date: "November 2025 - Present",
		points: [
			"Owning end-to-end frontend development for a public-facing application serving 500+ daily users.",
			"Built and maintained 15+ production pages using a reusable, component-driven UI architecture.",
			"Managed application state and API integration using Redux Toolkit and RTK Query.",
		],
	},
	{
		title: "Platform Engineer – Frontend Systems (Intern)",
		company_name: "Warmpawz",
		icon: "/icons/warmpawz.jpg",
		iconBg: "#1F2937",
		date: "December 2025 - February 2026",
		points: [
			"Designed frontend workflows supporting three or more user personas across web and mobile platforms.",
			"Built scalable frontend architecture using React, Next.js, TanStack Query, and Zustand.",
			"Optimized state management to improve responsiveness and reduce unnecessary re-renders.",
		],
	},
];

export const socialMedia = [
	{
		id: 1,
		img: "/icons/github.svg",
		link: "https://github.com/KartikaySingh0211",
	},
	{
		id: 2,
		img: "/icons/linkedin.svg",
		link: "https://www.linkedin.com/in/kartikaysingh0211",
	},
];

export {
	navLinks,
	navIcons,
	dockApps,
	blogPosts,
	techStack,
	socials,
	experiences,
};

const WORK_LOCATION = {
	id: 1,
	type: "work",
	name: "Work",
	icon: "/icons/work.svg",
	kind: "folder",
	children: [
		{
			id: 5,
			name: "DriftGuard – Migration Control Plane",
			icon: "/images/folder.png",
			kind: "folder",
			position: "top-8 left-8",
			windowPosition: "top-[11vh] left-[2vw]",
			children: [
				{
					id: 1,
					name: "driftguard.txt",
					icon: "/images/txt.png",
					kind: "file",
					fileType: "txt",
					position: "top-5 left-10",
					description: [
						"DriftGuard is a self-hostable shadow and canary migration verifier built with NestJS, Next.js, TypeScript, PostgreSQL, Rust, Python, and Docker.",
						"It correlates HTTP semantic differences with database mutation drift using a shared trace key.",
						"The reverse proxy uses bounded queues, hard candidate timeouts, and HMAC-SHA256 write-path isolation while maintaining 14.35 ms baseline p99 latency during a 2,000 ms candidate stall.",
						"It implements multiset row matching, a drift-first Gate FSM, PostgreSQL advisory locking, LISTEN/NOTIFY collection, a 9,000-request load benchmark, 14 ADRs, and CI across 264 unit tests and 27 PostgreSQL tests.",
					],
				},
				{
					id: 2,
					name: "GitHub",
					icon: "/images/safari.png",
					kind: "file",
					fileType: "url",
					href: "https://github.com/KartikaySingh0211/DriftGuard",
					position: "top-10 right-20",
				},
				{
					id: 3,
					name: "driftguard.png",
					icon: "/images/image.png",
					kind: "file",
					fileType: "img",
					position: "top-52 right-80",
					imageUrl: "/images/project-1.png",
				},
			],
		},
		{
			id: 8,
			name: "Vedora – Video Infrastructure",
			icon: "/images/folder.png",
			kind: "folder",
			position: "top-8 left-44",
			windowPosition: "top-[36vh] left-[2vw]",
			children: [
				{
					id: 1,
					name: "vedora.txt",
					icon: "/images/txt.png",
					kind: "file",
					fileType: "txt",
					position: "top-5 right-10",
					description: [
						"Vedora is a developer-first video infrastructure platform built with NestJS, Next.js, TypeScript, PostgreSQL, Drizzle ORM, Redis, Docker, and Cloudflare R2.",
						"It supports direct-to-cloud multipart uploads using presigned URLs and an asynchronous Redis-backed processing pipeline with FFmpeg for multi-resolution HLS streams.",
						"Core features include API-key authentication, a reusable TypeScript SDK, embeddable HLS.js playback, adaptive renditions, and viewer analytics.",
					],
				},
				{
					id: 2,
					name: "vedora.github",
					icon: "/images/safari.png",
					kind: "file",
					fileType: "url",
					href: "https://github.com/KartikaySingh0211/vedora",
					position: "top-10 left-20",
				},
				{
					id: 3,
					name: "vedora.png",
					icon: "/images/image.png",
					kind: "file",
					fileType: "img",
					position: "top-52 left-80",
					imageUrl: "/images/project-2.png",
				},
			],
		},
		{
			id: 6,
			name: "Diversity Assam – Live Platform",
			icon: "/images/folder.png",
			kind: "folder",
			position: "top-8 left-80",
			windowPosition: "top-[23.5vh] left-[2vw]",
			children: [
				{
					id: 1,
					name: "platform.txt",
					icon: "/images/txt.png",
					kind: "file",
					fileType: "txt",
					position: "top-5 right-10",
					description: [
						"Diversity Assam is a public-facing production platform serving over 500 daily users.",
						"The frontend is built with Next.js and TypeScript using a scalable, component-driven architecture.",
						"State management and API integration are handled using Redux Toolkit and RTK Query.",
						"The project emphasizes production readiness, maintainability, and real-world usage at scale.",
					],
				},
				{
					id: 2,
					name: "diversityassam.com",
					icon: "/images/safari.png",
					kind: "file",
					fileType: "url",
					href: "https://diversityassam.com",
					position: "top-10 left-20",
				},
				{
					id: 3,
					name: "diversityassam.png",
					icon: "/images/image.png",
					kind: "file",
					fileType: "img",
					position: "top-52 left-80",
					imageUrl: "/images/diversityHome.png",
				},
			],
		},
	],
};

const ABOUT_LOCATION = {
	id: 2,
	type: "about",
	name: "About me",
	icon: "/icons/info.svg",
	kind: "folder",
	children: [
		{
			id: 1,
			name: "me.png",
			icon: "/images/image.png",
			kind: "file",
			fileType: "img",
			position: "top-10 left-5",
			imageUrl: "/images/me.jpg",
		},
		{
			id: 2,
			name: "about-me.txt",
			icon: "/images/txt.png",
			kind: "file",
			fileType: "txt",
			position: "top-40 right-5",
			subtitle: "Meet the Developer Behind the Code",
			image: "/images/me.jpg",
			description: [
				"Hey, I’m Kartikay 👋 — an Integrated M.Tech Software Engineering student at VIT Vellore with a CGPA of 8.36.",
				"I build frontend systems and full-stack infrastructure, working with React, Next.js, NestJS, PostgreSQL, Redis, Docker, and cloud storage.",
				"I’ve worked on live user-facing platforms and enterprise software, including frontend architecture, API integration, state management, and performance optimization.",
				"When I’m not building, I’m usually working on distributed systems, migration tooling, video infrastructure, or improving developer workflows.",
			],
		},
	],
};

const RESUME_LOCATION = {
	id: 3,
	type: "resume",
	name: "Resume",
	icon: "/icons/file.svg",
	kind: "folder",
	children: [
		{
			id: 1,
			name: "Resume.pdf",
			icon: "/images/pdf.png",
			kind: "file",
			fileType: "pdf",
			href: "/files/resume.pdf",
		},
	],
};

const TRASH_LOCATION = {
	id: 4,
	type: "trash",
	name: "Trash",
	icon: "/icons/trash.svg",
	kind: "folder",
	children: [
		{
			id: 1,
			name: "trash1.png",
			icon: "/images/image.png",
			kind: "file",
			fileType: "img",
			position: "top-10 left-10",
			imageUrl: "/images/trash-1.png",
		},
		{
			id: 2,
			name: "trash2.png",
			icon: "/images/image.png",
			kind: "file",
			fileType: "img",
			position: "top-40 left-80",
			imageUrl: "/images/rickroll.jpg",
		},
	],
};

export const locations = {
	work: WORK_LOCATION,
	about: ABOUT_LOCATION,
	resume: RESUME_LOCATION,
	trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
	finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
	experience: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
