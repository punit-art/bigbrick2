"use client"

import { MenuIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { SocialLinks } from "@/components/social-links"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Separator } from "@/components/ui/separator"
import { links } from "@/lib/data/links"

export function MobileNavDrawer() {
	const [open, setOpen] = useState(false)

	return (
		<Drawer onOpenChange={setOpen} open={open}>
			<DrawerTrigger asChild className="md:hidden">
				<Button size="icon" variant="ghost">
					<MenuIcon />
				</Button>
			</DrawerTrigger>

			<DrawerContent className="md:hidden">
				<DrawerTitle className="sr-only">BIGBRICK</DrawerTitle>

				<div className="space-y-4 px-4">
					<nav className="space-y-1">
						{links.map(({ href, name }) => (
							<MobileLink
								className="text-muted-foreground hover:text-foreground focus:text-foreground relative block text-lg font-medium whitespace-nowrap outline-none after:absolute after:-bottom-0 after:left-0 after:block after:h-1/15 after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 focus:after:scale-x-100"
								href={href}
								key={href}
								onOpenChange={setOpen}
							>
								{name}
							</MobileLink>
						))}
					</nav>

					<Separator />

					<p className="text-muted-foreground mb-3 text-sm">Follow Us</p>
					<SocialLinks size="icon-lg" className="w-full" />
				</div>
			</DrawerContent>
		</Drawer>
	)
}

type MobileLinkProps = {
	children: React.ReactNode
	className?: string
	href: string
	onOpenChange?: (open: boolean) => void
}

function MobileLink({ children, href, onOpenChange, ...props }: MobileLinkProps) {
	const router = useRouter()
	return (
		<Link
			href={href}
			onClick={() => {
				router.push(href.toString())
				onOpenChange?.(false)
			}}
			{...props}
		>
			{children}
		</Link>
	)
}
