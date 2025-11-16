import type { Metadata } from "next"

import { Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
	description: "Contact information and location details for BigBrick",
	title: "Contact Us | BigBrick",
}

export default function ContactPage() {
	return (
		<section className="myc pt-12">
			<h1 className="mb-8 font-mono text-2xl font-medium md:text-3xl">Contact Us</h1>

			<div className="space-y-4">
				<div>
					<h2 className="mb-2 flex items-center gap-2 text-xl font-semibold">
						<Mail className="size-[1em]" />
						Email
					</h2>
					<Button asChild variant="ghost">
						<a href="mailto:admin@bigbrick.in">admin@bigbrick.in</a>
					</Button>
				</div>

				<div>
					<h2 className="mb-2 flex items-center gap-2 text-xl font-semibold">
						<Phone className="size-[1em]" />
						Phone Numbers
					</h2>
					<div className="space-y-1">
						<div>
							<Button asChild variant="ghost">
								<a href="tel:+919622981239">+91 96229 81239</a>
							</Button>
						</div>
						<div>
							<Button asChild variant="ghost">
								<a href="tel:+919897649372">+91 98976 49372</a>
							</Button>
						</div>
					</div>
				</div>

				<div>
					<h2 className="mb-2 flex items-center gap-2 text-xl font-semibold">
						<MapPin className="size-[1em]" />
						Address
					</h2>
					<address className="not-italic">
						Dargah, Hazratbal
						<br />
						Near NIT Srinagar
						<br />
						Srinagar, 190006
						<br />
						Jammu and Kashmir, India
					</address>
				</div>

				<div>
					<h2 className="mb-2 text-xl font-semibold">Location Map</h2>
					<div className="aspect-video w-full rounded-lg bg-gray-100">
						<iframe
							allowFullScreen
							className="rounded-lg"
							height="100%"
							loading="lazy"
							referrerPolicy="no-referrer-when-downgrade"
							sandbox="allow-scripts"
							src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.8325920497296!2d74.83648177560659!3d34.12503527312965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e185afae42b685%3A0xdf5ec84b1ac8f98d!2sNIT%20Srinagar!5e0!3m2!1sen!2sin!4v1753914353337!5m2!1sen!2sin"
							style={{ border: 0 }}
							width="100%"
						/>
					</div>
				</div>
			</div>
		</section>
	)
}
