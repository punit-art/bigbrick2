import { ArrowRight, Briefcase, Handshake, Heart, MapPin, Users, Zap } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function AboutPage() {
	return (
		<div className="from-background via-background to-muted/30 dark:from-background relative min-h-screen bg-linear-to-br dark:via-slate-950/50 dark:to-slate-900/30">
			<div className="bg-grid-slate-100/[0.03] dark:bg-grid-slate-700/[0.05] absolute inset-0 bg-size-[60px_60px]" />
			<div className="from-background/80 to-background/80 absolute inset-0 bg-linear-to-t via-transparent" />

			<div className="bg-primary/5 dark:bg-primary/10 absolute top-20 left-10 h-32 w-32 animate-pulse rounded-full blur-3xl" />
			<div className="absolute top-40 right-20 h-24 w-24 animate-pulse rounded-full bg-blue-500/5 blur-2xl delay-1000 dark:bg-blue-500/10" />
			<div className="absolute bottom-40 left-20 h-40 w-40 animate-pulse rounded-full bg-purple-500/5 blur-3xl delay-2000 dark:bg-purple-500/10" />
			<div className="absolute right-10 bottom-20 h-28 w-28 animate-pulse rounded-full bg-green-500/5 blur-2xl delay-500 dark:bg-green-500/10" />

			<div className="relative z-10 container mx-auto max-w-6xl px-4 py-16">
				<div className="mb-20 text-center">
					<p className="text-muted-foreground mx-auto mb-8 max-w-4xl text-lg leading-relaxed font-medium md:text-xl lg:text-2xl">
						From Labour Chowks to Digital Access — A New Way to Work Begins Here.
					</p>
					<div className="flex flex-wrap justify-center gap-4">
						<div className="text-muted-foreground flex items-center gap-2 text-sm">
							<MapPin className="h-4 w-4" />
							<span>Srinagar, Kashmir</span>
						</div>
						<div className="text-muted-foreground flex items-center gap-2 text-sm">
							<Users className="h-4 w-4" />
							<span>Growing Network</span>
						</div>
						<div className="text-muted-foreground flex items-center gap-2 text-sm">
							<Briefcase className="h-4 w-4" />
							<span>Digital Platform</span>
						</div>
					</div>
				</div>

				{/* Story Section */}
				<section className="from-primary/8 via-primary/12 to-primary/8 dark:from-primary/15 dark:via-primary/20 dark:to-primary/15 border-primary/10 dark:border-primary/20 mb-20 rounded-3xl border bg-linear-to-r px-6 py-12 shadow-lg backdrop-blur-sm sm:px-8 md:px-12 lg:px-16 dark:shadow-2xl">
					<div className="grid items-center gap-12 md:grid-cols-2">
						<div>
							<div className="mb-8">
								<div className="bg-primary/10 dark:bg-primary/20 mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full">
									<Heart className="text-primary h-8 w-8" />
								</div>
								<h2 className="text-foreground dark:text-foreground mb-4 text-2xl font-bold md:text-3xl">
									The Story Behind BigBrick
								</h2>
							</div>
							<div className="space-y-6 text-base leading-relaxed md:text-lg">
								<p className="text-foreground dark:text-foreground">
									Every morning across India, groups of skilled individuals gather at places we all
									know — Labour Chowks.
								</p>
								<div className="text-muted-foreground dark:text-muted-foreground border-primary/30 dark:border-primary/40 space-y-3 border-l-4 pl-6">
									<p className="italic">They wait, hopeful.</p>
									<p className="italic">For work.</p>
									<p className="italic">For opportunity.</p>
									<p className="italic">For dignity.</p>
								</div>
								<p className="text-foreground dark:text-foreground font-medium">
									But this system — as old as our cities themselves — is unpredictable, unfair, and
									outdated.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="mb-15 py-12">
					<div className="mb-12 text-center">
						<h2 className="text-primary mb-4 text-3xl font-bold md:text-4xl">Who We Are</h2>
						<p className="text-muted-foreground dark:text-muted-foreground mx-auto max-w-2xl text-base md:text-lg">
							A digital evolution built on trust, powered by technology, and designed for dignity.
						</p>
					</div>

					<div className="grid gap-8 md:grid-cols-3">
						<div className="bg-background/70 dark:bg-background/90 border-primary/10 dark:border-primary/20 hover:bg-background/80 dark:hover:bg-background/95 rounded-2xl border p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-2xl">
							<div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
								<Handshake className="h-8 w-8 text-blue-600 dark:text-blue-400" />
							</div>
							<h3 className="text-foreground dark:text-foreground mb-4 text-lg font-bold md:text-xl">
								Built on Trust
							</h3>
							<p className="text-muted-foreground dark:text-muted-foreground leading-relaxed">
								Every connection is verified, every service is rated, and every interaction is
								transparent.
							</p>
						</div>

						<div className="bg-background/70 dark:bg-background/90 border-primary/10 dark:border-primary/20 hover:bg-background/80 dark:hover:bg-background/95 rounded-2xl border p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-2xl">
							<div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
								<Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
							</div>
							<h3 className="text-foreground dark:text-foreground mb-4 text-lg font-bold md:text-xl">
								Powered by Technology
							</h3>
							<p className="text-muted-foreground dark:text-muted-foreground leading-relaxed">
								Modern platform that makes finding and offering services seamless and efficient.
							</p>
						</div>

						<div className="bg-background/70 dark:bg-background/90 border-primary/10 dark:border-primary/20 hover:bg-background/80 dark:hover:bg-background/95 rounded-2xl border p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-2xl">
							<div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
								<Heart className="h-8 w-8 text-purple-600 dark:text-purple-400" />
							</div>
							<h3 className="text-foreground dark:text-foreground mb-4 text-lg font-bold md:text-xl">
								Designed for Dignity
							</h3>
							<p className="text-muted-foreground dark:text-muted-foreground leading-relaxed">
								Giving respect and recognition to work that often goes unseen but keeps our world
								running.
							</p>
						</div>
					</div>
				</section>

				<section className="border-primary/20 dark:border-primary/30 from-primary/8 via-background to-primary/8 dark:from-primary/15 dark:via-background dark:to-primary/15 rounded-3xl border-2 bg-linear-to-br px-8 py-12 text-center shadow-xl backdrop-blur-sm md:px-16 dark:shadow-2xl">
					<div className="mx-auto max-w-3xl">
						<h2 className="text-primary mb-8 text-3xl font-bold md:text-4xl">
							Let&apos;s Build the Future Together
						</h2>
						<div className="mb-8 space-y-6 text-base leading-relaxed md:text-lg">
							<p className="text-foreground dark:text-foreground">
								This isn&apos;t just a platform.
							</p>
							<p className="text-foreground dark:text-foreground">
								It&apos;s a <span className="text-primary font-semibold">movement</span>. A{" "}
								<span className="text-primary font-semibold">shift</span>. A{" "}
								<span className="text-primary font-semibold">foundation</span> for something better.
							</p>
							<p className="text-muted-foreground dark:text-muted-foreground">
								Whether you&apos;re looking for work, offering it, or want to support a mission that
								brings tech, dignity, and opportunity together — welcome to BigBrick.
							</p>
						</div>
						<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
							<Link href="/auth/sign-up">
								<Button className="px-8 py-3 text-lg" size="lg">
									Join Our Mission
									<ArrowRight className="ml-2 h-5 w-5" />
								</Button>
							</Link>
						</div>
						<div className="bg-primary/10 dark:bg-primary/20 mt-12 rounded-2xl p-6">
							<p className="text-primary text-xl font-bold md:text-2xl">
								It&apos;s time to build differently.
							</p>
						</div>
					</div>
				</section>
			</div>
		</div>
	)
}
