import Link from "next/link";

const stats = [
	{ label: "Avg. generation", value: "< 30s" },
	{ label: "Artifacts per run", value: "Logs · JSON · Tests" },
	{ label: "Workflow", value: "Prompt → Review → Iterate" },
	{ label: "Target", value: "FastAPI endpoints" },
];

const features = [
	{
		title: "Structured output",
		body: "Contracts and payloads are emitted as reviewable JSON—built for downstream tooling.",
		icon: "▦",
	},
	{
		title: "Run visibility",
		body: "A timeline-like log feed surfaces what happened, when, and why—without noise.",
		icon: "◷",
	},
	{
		title: "Iteration-ready",
		body: "Keep prompt, logs, and output aligned so you can refine rapidly and stay in flow.",
		icon: "⇄",
	},
	{
		title: "Light-first UI",
		body: "High contrast typography, clean spacing, and accessible focus states. No dark mode.",
		icon: "☀",
	},
	{
		title: "API connected",
		body: "Front-end calls the Agent API for health and generation. Designed to scale into real runs.",
		icon: "⟲",
	},
	{
		title: "Premium tokens",
		body: "A cohesive palette, radii, and shadows so every component feels intentional.",
		icon: "✦",
	},
];

const steps = [
	{
		title: "Describe the endpoint",
		body: "Provide intent, validation rules, and response shape in natural language.",
	},
	{
		title: "Watch the run",
		body: "Logs give you immediate feedback: connectivity, lifecycle events, and outcomes.",
	},
	{
		title: "Inspect output",
		body: "Review the structured payload and iterate until it matches production expectations.",
	},
];

function SectionHeading({
	eyebrow,
	title,
	body,
}: {
	eyebrow: string;
	title: string;
	body: string;
}) {
	return (
		<div className="mx-auto max-w-3xl text-center">
			<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
				{eyebrow}
			</p>
			<h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink-900 md:text-4xl">
				{title}
			</h2>
			<p className="mt-4 text-sm leading-relaxed text-ink-500 md:text-base">
				{body}
			</p>
		</div>
	);
}

export default function LandingPage() {
	return (
		<main className="aetheris-canvas text-ink-900">
			{/* Decorative only; all UI surfaces are solid. */}
			<span className="aetheris-orb aetheris-orb--brand float-slower left-[-180px] top-[-140px] h-[460px] w-[460px]" />
			<span className="aetheris-orb aetheris-orb--accent float-slow right-[-220px] top-[140px] h-[520px] w-[520px]" />
			<span className="aetheris-orb aetheris-orb--blush float-slower bottom-[-220px] left-[30%] h-[520px] w-[520px]" />

			{/* Top bar */}
			<div className="relative border-b border-black/[0.06] bg-surface-0">
				<div className="mx-auto flex w-full max-w-container items-center justify-between gap-4 px-5 py-4 md:px-8">
					<Link href="/" className="inline-flex items-center gap-2">
						<span className="grid h-10 w-10 place-items-center rounded-[14px] bg-brand-600 text-sm font-bold text-white shadow-lift">
							A
						</span>
						<span className="text-sm font-semibold tracking-[-0.02em]">
							Aetheris
						</span>
					</Link>

					<nav className="hidden items-center gap-1 md:flex">
						<a
							href="#features"
							className="rounded-pill px-3 py-2 text-sm text-ink-500 transition hover:text-ink-900"
						>
							Features
						</a>
						<a
							href="#showcase"
							className="rounded-pill px-3 py-2 text-sm text-ink-500 transition hover:text-ink-900"
						>
							Product
						</a>
						<a
							href="#workflow"
							className="rounded-pill px-3 py-2 text-sm text-ink-500 transition hover:text-ink-900"
						>
							Workflow
						</a>
					</nav>

					<div className="flex items-center gap-2">
						<Link
							href="/studio"
							className="inline-flex items-center justify-center rounded-pill bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-700"
						>
							Open Studio
						</Link>
					</div>
				</div>
			</div>

			{/* Hero (full viewport height) */}
			<section className="relative">
				<div className="mx-auto grid min-h-[calc(100vh-68px)] w-full max-w-container items-center gap-10 px-5 py-12 md:grid-cols-12 md:px-8 md:py-16">
					<div className="md:col-span-6">
						<p className="inline-flex items-center gap-2 rounded-pill bg-surface-0 px-3 py-1 text-xs font-semibold text-ink-500 shadow-hairline ring-1 ring-black/[0.06]">
							<span className="h-2 w-2 rounded-full bg-accent-500" />
							Autonomous endpoint generation
						</p>

						<h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] md:text-6xl lg:text-7xl">
							The premium workspace for turning intent into backend endpoints.
						</h1>

						<p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 md:text-lg">
							Aetheris keeps the loop tight: prompt with precision, observe the run,
							then inspect structured output. Strong hierarchy, generous spacing, and
							solid surfaces—built like a high-end SaaS product.
						</p>

						<div className="mt-8 flex flex-wrap items-center gap-3">
							<Link
								href="/studio"
								className="inline-flex items-center justify-center rounded-pill bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-700"
							>
								Launch Studio
							</Link>
							<a
								href="#showcase"
								className="inline-flex items-center justify-center rounded-pill bg-surface-0 px-6 py-3 text-sm font-semibold text-ink-900 shadow-hairline ring-1 ring-black/[0.06] transition hover:bg-surface-2"
							>
								View product
							</a>
						</div>

						<div className="mt-10 grid gap-3 sm:grid-cols-2">
							{stats.map((s) => (
								<div
									key={s.label}
									className="rounded-ui bg-surface-0 p-4 shadow-hairline ring-1 ring-black/[0.06]"
								>
									<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
										{s.label}
									</p>
									<p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink-900">
										{s.value}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* Visual preview */}
					<div className="md:col-span-6">
						<div className="rounded-[2rem] bg-surface-0 p-6 shadow-card ring-1 ring-black/[0.06]">
							<div className="flex items-center justify-between">
								<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
									Studio preview
								</p>
								<span className="rounded-pill bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-800 ring-1 ring-black/[0.06]">
									Live connected UI
								</span>
							</div>

							<div className="mt-5 grid gap-4">
								<div className="rounded-ui bg-surface-2 p-4 shadow-hairline ring-1 ring-black/[0.06]">
									<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
										Prompt
									</p>
									<p className="mt-2 text-sm text-ink-700">
										POST /users with strict validation and safe response schema
									</p>
								</div>
								<div className="rounded-ui bg-surface-2 p-4 shadow-hairline ring-1 ring-black/[0.06]">
									<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
										Logs
									</p>
									<p className="mt-2 text-sm text-ink-700">
										Connected → Run started → Payload emitted
									</p>
								</div>
								<div className="rounded-ui bg-surface-2 p-4 shadow-hairline ring-1 ring-black/[0.06]">
									<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
										Output
									</p>
									<p className="mt-2 text-sm text-ink-700">
										Structured JSON aligned with your contract
									</p>
								</div>
							</div>

							<div className="mt-6 grid grid-cols-3 gap-3">
								<div className="rounded-ui bg-brand-600 px-3 py-3 text-center text-xs font-semibold text-white shadow-lift">
									Generate
								</div>
								<div className="rounded-ui bg-surface-2 px-3 py-3 text-center text-xs font-semibold text-ink-900 shadow-hairline ring-1 ring-black/[0.06]">
									Inspect
								</div>
								<div className="rounded-ui bg-surface-2 px-3 py-3 text-center text-xs font-semibold text-ink-900 shadow-hairline ring-1 ring-black/[0.06]">
									Iterate
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Trusted / Stats */}
			<section className="relative bg-surface-0">
				<div className="mx-auto w-full max-w-container px-5 py-16 md:px-8 md:py-20">
					<SectionHeading
						eyebrow="Trust & performance"
						title="A workflow that stays readable at speed."
						body="Clear hierarchy and solid surfaces keep the interface legible—whether you run once a day or iterate all afternoon."
					/>

					<div className="mt-10 grid gap-4 md:grid-cols-4">
						{[
							{ label: "Cold-start health", value: "Fast" },
							{ label: "Run feedback", value: "Immediate" },
							{ label: "Output format", value: "Structured" },
							{ label: "UI posture", value: "Production" },
						].map((m) => (
							<div
								key={m.label}
								className="rounded-card bg-surface-2 p-6 shadow-hairline ring-1 ring-black/[0.06]"
							>
								<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
									{m.label}
								</p>
								<p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink-900">
									{m.value}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Features */}
			<section id="features" className="relative">
				<div className="mx-auto w-full max-w-container px-5 py-16 md:px-8 md:py-20">
					<SectionHeading
						eyebrow="Features"
						title="Everything you need to guide a generation run."
						body="No gimmicks. No glass. Just solid layout, consistent components, and motion that communicates state."
					/>

					<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{features.map((f) => (
							<div
								key={f.title}
								className="rounded-card bg-surface-0 p-6 shadow-card ring-1 ring-black/[0.06] transition hover:-translate-y-0.5 hover:shadow-lift"
							>
								<div className="grid h-10 w-10 place-items-center rounded-ui bg-surface-2 text-ink-900 shadow-hairline ring-1 ring-black/[0.06]">
									<span className="text-sm font-semibold">{f.icon}</span>
								</div>
								<p className="mt-4 text-base font-semibold tracking-[-0.02em] text-ink-900">
									{f.title}
								</p>
								<p className="mt-2 text-sm leading-relaxed text-ink-500">
									{f.body}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Product showcase */}
			<section id="showcase" className="relative bg-surface-0">
				<div className="mx-auto grid w-full max-w-container gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20">
					<div className="md:col-span-5">
						<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
							Product showcase
						</p>
						<h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] md:text-4xl">
							A studio layout built for focus.
						</h2>
						<p className="mt-4 text-sm leading-relaxed text-ink-500 md:text-base">
							Prompt left, logs right, output below—cleanly separated so each step
							gets breathing room. Solid backgrounds provide contrast without relying
							on opacity.
						</p>

						<div className="mt-6 space-y-3">
							{[
								"12-column grid",
								"Tokenized radii + shadows",
								"Accessible focus states",
								"Responsive breakpoints",
							].map((item) => (
								<div key={item} className="flex items-start gap-3">
									<span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
									<p className="text-sm text-ink-700">{item}</p>
								</div>
							))}
						</div>

						<div className="mt-8">
							<Link
								href="/studio"
								className="inline-flex items-center justify-center rounded-pill bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-700"
							>
								Open Studio
							</Link>
						</div>
					</div>

					<div className="md:col-span-7">
						<div className="rounded-[2rem] bg-surface-2 p-6 shadow-hairline ring-1 ring-black/[0.06]">
							<div className="rounded-[1.6rem] bg-surface-0 p-6 shadow-card ring-1 ring-black/[0.06]">
								<div className="grid gap-4 md:grid-cols-2">
									<div className="rounded-card bg-surface-2 p-5 shadow-hairline ring-1 ring-black/[0.06]">
										<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
											Prompt
										</p>
										<p className="mt-3 text-sm text-ink-700">
											“GET /orders with page, limit and status filters; return
											pagination meta.”
										</p>
									</div>
									<div className="rounded-card bg-surface-2 p-5 shadow-hairline ring-1 ring-black/[0.06]">
										<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
											Logs
										</p>
										<p className="mt-3 text-sm text-ink-700">
											POST /generate → 200 OK → payload preview updated
										</p>
									</div>
								</div>

								<div className="mt-4 rounded-card bg-surface-2 p-5 shadow-hairline ring-1 ring-black/[0.06]">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
										Output
									</p>
									<p className="mt-3 font-mono text-xs leading-relaxed text-ink-700">
										{`{"ok": true, "run_id": "...", "message": "Mock generation complete"}`}
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Workflow */}
			<section id="workflow" className="relative">
				<div className="mx-auto w-full max-w-container px-5 py-16 md:px-8 md:py-20">
					<SectionHeading
						eyebrow="How it works"
						title="A simple 1 → 2 → 3 flow."
						body="Keep the process understandable: define, observe, verify."
					/>

					<div className="mt-10 grid gap-4 md:grid-cols-3">
						{steps.map((step, idx) => (
							<div
								key={step.title}
								className="rounded-card bg-surface-0 p-6 shadow-card ring-1 ring-black/[0.06]"
							>
								<div className="flex items-center gap-3">
									<div className="grid h-10 w-10 place-items-center rounded-ui bg-brand-600 text-sm font-semibold text-white shadow-lift">
										{idx + 1}
									</div>
									<p className="text-base font-semibold tracking-[-0.02em] text-ink-900">
										{step.title}
									</p>
								</div>
								<p className="mt-4 text-sm leading-relaxed text-ink-500">
									{step.body}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA banner */}
			<section className="relative bg-cta-banner">
				<div className="mx-auto w-full max-w-container px-5 py-16 md:px-8 md:py-18">
					<div className="rounded-[2rem] bg-surface-0 p-8 shadow-card ring-1 ring-black/[0.10] md:p-10">
						<div className="grid gap-8 md:grid-cols-12 md:items-center">
							<div className="md:col-span-7">
								<p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
									Get started
								</p>
								<h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink-900 md:text-4xl">
									Ready to run your first generation?
								</h2>
								<p className="mt-4 text-sm leading-relaxed text-ink-500 md:text-base">
									Open the Studio and test the end-to-end loop. The UI is already
									wired to the Agent API health + generate endpoints.
								</p>
							</div>
							<div className="md:col-span-5 md:flex md:justify-end">
								<div className="flex flex-col gap-3 sm:flex-row">
									<Link
										href="/studio"
										className="inline-flex items-center justify-center rounded-pill bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-700"
									>
										Open Studio
									</Link>
									<a
										href="#features"
										className="inline-flex items-center justify-center rounded-pill bg-surface-2 px-6 py-3 text-sm font-semibold text-ink-900 shadow-hairline ring-1 ring-black/[0.06] transition hover:bg-surface-3"
									>
										Explore features
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="relative bg-surface-0">
				<div className="mx-auto w-full max-w-container px-5 py-14 md:px-8">
					<div className="grid gap-10 md:grid-cols-12">
						<div className="md:col-span-5">
							<div className="flex items-center gap-2">
								<span className="grid h-10 w-10 place-items-center rounded-[14px] bg-brand-600 text-sm font-bold text-white shadow-lift">
									A
								</span>
								<div>
									<p className="text-sm font-semibold tracking-[-0.02em] text-ink-900">
										Aetheris
									</p>
									<p className="text-xs text-ink-500">
										Autonomous coding agent studio
									</p>
								</div>
							</div>
							<p className="mt-4 max-w-md text-sm leading-relaxed text-ink-500">
								A premium, light-first GUI for endpoint generation. Built with
								Next.js, Tailwind tokens, and refined motion.
							</p>
						</div>

						<div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
							<div>
								<p className="text-sm font-semibold text-ink-900">Product</p>
								<ul className="mt-3 space-y-2 text-sm text-ink-500">
									<li>
										<a
											href="#features"
											className="transition hover:text-ink-900"
										>
											Features
										</a>
									</li>
									<li>
										<a
											href="#showcase"
											className="transition hover:text-ink-900"
										>
											Showcase
										</a>
									</li>
									<li>
										<Link
											href="/studio"
											className="transition hover:text-ink-900"
										>
											Studio
										</Link>
									</li>
								</ul>
							</div>
							<div>
								<p className="text-sm font-semibold text-ink-900">Company</p>
								<ul className="mt-3 space-y-2 text-sm text-ink-500">
									<li>
										<a
											href="#workflow"
											className="transition hover:text-ink-900"
										>
											Workflow
										</a>
									</li>
									<li>
										<a
											href="#"
											className="transition hover:text-ink-900"
										>
											Docs
										</a>
									</li>
									<li>
										<a
											href="#"
											className="transition hover:text-ink-900"
										>
											Contact
										</a>
									</li>
								</ul>
							</div>
							<div>
								<p className="text-sm font-semibold text-ink-900">Build</p>
								<ul className="mt-3 space-y-2 text-sm text-ink-500">
									<li>
										<span className="font-mono text-[12px]">
											Next.js App Router
										</span>
									</li>
									<li>
										<span className="font-mono text-[12px]">
											Tailwind tokens
										</span>
									</li>
									<li>
										<span className="font-mono text-[12px]">
											Framer Motion
										</span>
									</li>
								</ul>
							</div>
						</div>
					</div>

					<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-6 text-sm text-ink-400">
						<p>© {new Date().getFullYear()} Aetheris</p>
						<p className="font-mono text-[12px]">
							Light-only • Solid surfaces • Premium hierarchy
						</p>
					</div>
				</div>
			</footer>
		</main>
	);
}
