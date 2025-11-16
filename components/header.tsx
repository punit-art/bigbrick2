"use client"

import { UserButton } from "@daveyplate/better-auth-ui"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Activity } from "react"

import logo from "@/app/logo.png"
import { Button } from "@/components/ui/button"
import { links } from "@/lib/data/links"

import { MobileNavDrawer } from "./mobile-nav-drawer"

export function Header() {
	const path = usePathname()
	const isApp = path.startsWith("/app")

	return (
		<header className="bg-background/73 sticky top-0 z-20 border-b backdrop-blur-xl">
			<div className="myc flex items-center py-2">
				<Link className="flex items-center" href="/">
					<Image
						alt="BigBrick Logo"
						className="h-8 w-auto"
						height={457}
						priority
						src={logo}
						width={1280}
					/>
				</Link>

				<nav className="ml-8 hidden gap-4 md:flex">
					{links.map(({ href, name }) => (
						<Link
							className="relative text-sm text-zinc-700 outline-none after:absolute after:-bottom-0.5 after:left-0 after:block after:h-1/20 after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 focus:after:scale-x-100"
							href={href}
							key={href}
						>
							{name}
						</Link>
					))}
				</nav>

				<div className="ml-auto flex items-center gap-4">
					<Activity mode={isApp ? "hidden" : "visible"}>
						<Button asChild size="sm">
							<Link href="/app">Book Service</Link>
						</Button>
					</Activity>

					<UserButton variant="outline" size="icon" />

					<MobileNavDrawer />
				</div>
			</div>
		</header>
	)
}
