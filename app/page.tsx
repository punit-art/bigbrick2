import { ArrowRightIcon, ContactIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import { faq, features, professions } from "@/lib/data/home"
import { toTitleCase } from "@/lib/utils"

function Features() {
	return (
		<section className="myc">
			<h2 className="mb-6 text-2xl font-semibold md:mb-10 md:text-4xl">Why choose us?</h2>

			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{features.map(({ heading, icon: Icon, subtitle }) => {
					return (
						<Card key={heading}>
							<CardHeader>
								<CardTitle className="flex items-center gap-[0.5em] font-medium md:text-lg">
									<Icon className="text-primary size-[1em]" />
									{heading}
								</CardTitle>

								<CardDescription className="text-sm md:text-base">{subtitle}</CardDescription>
							</CardHeader>
						</Card>
					)
				})}
			</div>
		</section>
	)
}

function Professions() {
	return (
		<section className="myc">
			<h2 className="mb-6 text-2xl font-semibold md:mb-10 md:text-4xl">Skilled Professionals</h2>

			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{Object.entries(professions).map(([name, { description, icon: Icon, taskExamples }]) => (
					<Card key={name}>
						<CardHeader>
							<CardTitle className="flex gap-[0.5em]">
								<Icon className="text-primary size-[1em]" />
								{toTitleCase(name)}
							</CardTitle>

							<CardDescription>{description}</CardDescription>
						</CardHeader>

						<CardContent>
							<ul>
								{taskExamples.map((task) => (
									<li
										className="text-muted-foreground list-inside list-disc text-sm sm:text-base"
										key={task}
									>
										{task}
									</li>
								))}
							</ul>
						</CardContent>

						<CardFooter>
							<Button asChild variant="ghost" size="sm">
								<Link href="/app">Book Now</Link>
							</Button>
						</CardFooter>
					</Card>
				))}
			</div>
		</section>
	)
}

function FrequentlyAskedQuestions() {
	return (
		<section>
			<div className="myc bg-muted grid gap-10 border-2 py-8 md:grid-cols-5 md:gap-16 md:py-12">
				<div className="md:col-span-2">
					<h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
					<p className="text-muted-foreground mt-4">
						Can&rsquo;t find what you&rsquo;re looking for? Contact our{" "}
						<Link href="/contact" className="text-primary font-medium hover:underline">
							customer support team
						</Link>
					</p>
				</div>

				<div className="md:col-span-3">
					<Accordion type="single" collapsible>
						{faq.map((item) => (
							<AccordionItem
								key={item.id}
								value={item.id}
								className="bg-background border px-4 shadow-xs last:border-b"
							>
								<AccordionTrigger className="cursor-pointer items-center py-5 text-base hover:no-underline">
									{item.question}
								</AccordionTrigger>

								<AccordionContent className="text-muted-foreground">
									{typeof item.answer === "string" ? (
										<p className="text-base">{item.answer}</p>
									) : (
										<ol className="list-inside list-decimal space-y-2">
											{item.answer.map((answer) => (
												<li key={answer} className="text-base">
													{answer}
												</li>
											))}
										</ol>
									)}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			</div>
		</section>
	)
}

function Hero() {
	return (
		<section className="myc">
			<h1 className="text-4xl tracking-tighter text-balance max-lg:font-medium sm:text-5xl lg:text-6xl xl:text-8xl">
				Your Labour Chowk, <br />
				Now in Your Hands
			</h1>

			<p className="mt-6 max-w-prose text-lg/7 text-gray-600 md:mt-10 dark:text-gray-400">
				Skilled {"&"} unskilled workers — just a click away. <br />
				Find reliable professionals for any job, anytime, anywhere.
			</p>

			<div className="mt-6 flex gap-4 md:mt-10">
				<Button asChild size="lg">
					<Link href="/app">
						Book Service
						<ArrowRightIcon />
					</Link>
				</Button>

				<Button asChild size="lg" variant="secondary">
					<Link href="/contact">
						<ContactIcon />
						Contact Us
					</Link>
				</Button>
			</div>

			<Image
				className="mt-16 rounded-md shadow-xl ring-2 md:mt-24"
				src={"https://bigbric.t3.storage.dev/workers.webp"}
				alt="Big Brick's worker's image"
				width={2560}
				height={1280}
				priority
			/>
		</section>
	)
}

export default function Home() {
	return (
		<div className="*:py-12 *:md:py-20">
			<Hero />
			<Features />
			<Professions />
			<FrequentlyAskedQuestions />
		</div>
	)
}
