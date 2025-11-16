import type { Metadata } from "next"

import "./globals.css"
import { PropsWithChildren } from "react"

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

import { fonts } from "./fonts"
import { Providers } from "./providers"

export const metadata: Metadata = {
	description:
		"Skilled & unskilled workers — just a click away. Find reliable professionals for any job, anytime, anywhere.",
	title: "BigBrick | Your Labour Chowk, Now in Your Hands",
}

export default function RootLayout({ children }: PropsWithChildren) {
	return (
		<html lang="en" className={cn(fonts, "antialiased")}>
			<body>
				<Providers>
					<Header />
					<main>{children}</main>
					<Footer />

					<Toaster />
				</Providers>
			</body>
		</html>
	)
}
