import { Inter, Geist_Mono } from "next/font/google"

const fontSans = Inter({
	variable: "--font-sans",
	subsets: ["latin"],
	preload: true,
})

const fontMono = Geist_Mono({
	variable: "--font-mono",
	subsets: ["latin"],
})
export const fonts = `${fontMono.variable}, ${fontSans.variable}`
