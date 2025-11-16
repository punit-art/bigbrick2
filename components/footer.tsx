import Image from "next/image"
import Link from "next/link"

import logo from "@/app/logo.png"

import { SocialLinks } from "./social-links"

const links = [
	{ href: "/", name: "Home" },
	{ href: "/about", name: "About" },
	{ href: "/contact", name: "Contact Us" },
	{ href: "/privacy-policy", name: "Privacy Policy" },
]

export function Footer() {
	return (
		<footer className="space-y-4 py-12 md:py-20">
			<Link
				aria-label="go home"
				className="mx-auto flex size-fit items-center font-mono font-semibold"
				href="/"
			>
				<Image alt="BigBrick" className="h-8 w-auto" height={457} src={logo} width={1280} />
			</Link>

			<div className="flex justify-center gap-6 text-sm">
				<SocialLinks size="icon-lg" />
			</div>

			<div className="flex flex-wrap justify-center gap-6 text-sm">
				{links.map((link) => (
					<Link
						className="text-muted-foreground hover:text-primary block duration-150"
						href={link.href}
						key={link.href}
					>
						<span>{link.name}</span>
					</Link>
				))}
			</div>

			<p className="text-muted-foreground block text-center text-sm">
				<span>©</span>
				{new Date().getFullYear()} BIGBRICK, All rights reserved
			</p>
		</footer>
	)
}
