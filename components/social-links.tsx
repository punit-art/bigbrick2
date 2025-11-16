import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

import {
	SimpleIconsFacebook,
	SimpleIconsInstagram,
	SimpleIconsLinkedin,
	SimpleIconsYoutube,
} from "./icons"

const socialLinks = [
	{
		name: "YouTube",
		href: "https://youtube.com/@bigbrick_in",
		icon: SimpleIconsYoutube,
	},
	{
		name: "LinkedIn",
		href: "https://www.linkedin.com/company/bigbrick-in",
		icon: SimpleIconsLinkedin,
	},
	{
		name: "Facebook",
		href: "https://www.facebook.com/people/BigBrick/61578675998219",
		icon: SimpleIconsFacebook,
	},
	{
		name: "Instagram",
		href: "https://www.instagram.com/bigbrick.in",
		icon: SimpleIconsInstagram,
	},
]

export function SocialLinks({
	className,
	size = "icon",
}: {
	className?: string
	size?: "icon-lg" | "icon-sm" | "icon"
}) {
	return (
		<ButtonGroup className={className}>
			{socialLinks.map(({ name, href, icon: Icon }) => (
				<Button asChild key={name} className="hover:text-primary" size={size} variant="secondary">
					<a aria-label={name} href={href} rel="noopener noreferrer" target="_blank">
						<Icon />
					</a>
				</Button>
			))}
		</ButtonGroup>
	)
}
