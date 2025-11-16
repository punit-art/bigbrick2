"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export type AccountNavButtonsProps = {
	className?: string
}

export function AccountNavButtons({ className }: AccountNavButtonsProps) {
	const pathname = usePathname()

	const navItems = [
		{ href: "/account/settings", label: "Settings" },
		{ href: "/account/security", label: "Security" },
	]

	return (
		<ButtonGroup className={className}>
			{navItems.map(({ href, label }) => (
				<Button
					key={href}
					asChild
					variant={pathname === href ? "outline" : "secondary"}
					className={pathname === href ? "hover:bg-inherit" : ""}
				>
					<Link href={href}>{label}</Link>
				</Button>
			))}
		</ButtonGroup>
	)
}
