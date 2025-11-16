import type React from "react"

import {
	ComponentIcon,
	Flame,
	Grid3x3,
	Hammer,
	Hand,
	HardHat,
	HandshakeIcon,
	PaintRoller,
	Ruler,
	Scissors,
	ShieldCheckIcon,
	ShieldOffIcon,
	VerifiedIcon,
} from "lucide-react"

// Features Data
export const features = [
	{
		heading: "Direct Labour Booking",
		icon: HandshakeIcon,
		subtitle:
			"Easily hire skilled and unskilled workers without the hassle of searching or posting jobs.",
	},
	{
		heading: "Verified Workforce",
		icon: VerifiedIcon,
		subtitle: "Every worker is vetted for reliability, safety, and skill before being listed.",
	},
	{
		heading: "Payment Security for Workers",
		icon: ShieldCheckIcon,
		subtitle:
			"We maintain a booking record so customers cannot deny payments, ensuring fair treatment for labourers.",
	},
	{
		heading: "No Middleman Fees",
		icon: ShieldOffIcon,
		subtitle: "Customers pay workers directly—no extra charges from BigBrick.",
	},
	{
		heading: "Wide Range of Skills",
		icon: ComponentIcon,
		subtitle:
			"From masons and carpenters to painters and helpers, we cover all types of labour needs in Srinagar.",
	},
]

// Professions Data
export interface Profession {
	description: string
	taskExamples: string[]
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

export const professions: Record<string, Profession> = {
	carpenter: {
		description: "Precision woodwork, formwork & fittings",
		taskExamples: ["Door & frame fitting", "Formwork & shuttering", "Cabinet / repair adjustments"],
		icon: Hammer,
	},
	helper: {
		description: "Reliable site assistance & material handling",
		taskExamples: ["Material handling", "Site clean-up", "Tool assistance"],
		icon: Hand,
	},
	labour: {
		description: "Versatile on‑demand workforce support",
		taskExamples: ["Load / unload materials", "General site support", "Mix & carry"],
		icon: HardHat,
	},
	mason: {
		description: "Brick / block work, plastering & structural prep",
		taskExamples: ["Brick & block laying", "Plaster patching", "Minor structural prep"],
		icon: Ruler,
	},
	painter: {
		description: "Surface prep, coating & finishing detail",
		taskExamples: ["Surface prep & sanding", "Primer / coating", "Detail touch-ups"],
		icon: PaintRoller,
	},
	steel_cutter: {
		description: "Rebar measuring, cutting & bending",
		taskExamples: ["Rebar measuring", "Cutting & bending", "Bundle prep"],
		icon: Scissors,
	},
	tiles_and_floor_work: {
		description: "Tiling alignment, leveling & floor finishes",
		taskExamples: ["Surface leveling", "Tile alignment & spacing", "Grouting & finishing"],
		icon: Grid3x3,
	},
	welder: {
		description: "Fabrication, structural joints & repairs",
		taskExamples: ["On-site fabrication", "Structural joints", "Gate / grill fixes"],
		icon: Flame,
	},
}

// FAQ Data
export interface FAQItem {
	id: string
	question: string
	answer: string | string[]
}

export const faq: FAQItem[] = [
	{
		id: "faq-1",
		answer:
			"BigBrick is a platform that connects customers with both skilled and unskilled labourers in Srinagar. Whether you need a mason, carpenter, plumber, painter, or general helper, we make finding reliable workers as easy as a click.",
		question: "What is BigBrick?",
	},
	{
		id: "faq-2",
		answer: [
			"You request a labourer through BigBrick.",
			"We assign the right worker for your needs.",
			"You connect directly with the worker to discuss details.",
		],
		question: "How does the booking process work?",
	},
	{
		id: "faq-3",
		answer:
			"Payment is made directly from the customer to the labourer. BigBrick does not collect or process payments.",
		question: "How is payment handled?",
	},
	{
		id: "faq-4",
		answer:
			"We maintain a secure record of every confirmed booking. This ensures that:\n\nThe customer cannot deny hiring the worker.\n\nThe worker has proof of service to claim payment.\nThis system protects workers from payment disputes.",
		question: "If BigBrick doesn't handle payment, how is it secure for the worker?",
	},
	{
		id: "faq-5",
		answer:
			"Currently, there is no extra fee for customers. You only pay the labourer for the agreed work.",
		question: "Is there any service charge for customers?",
	},
	{
		id: "faq-6",
		answer:
			"Yes. BigBrick ensures that every worker listed has been vetted through our verification process to ensure safety and professionalism.",
		question: "Are the workers verified?",
	},
	{
		id: "faq-7",
		answer:
			"In case of disputes or problems, you can contact our support team. We will mediate and help find a fair resolution.",
		question: "What if I face an issue with the worker?",
	},
	{
		id: "faq-8",
		answer:
			"No, BigBrick only connects you with the right people. Any materials or tools required must be discussed with the worker in advance.",
		question: "Do you provide materials or tools?",
	},
	{
		id: "faq-9",
		answer: "Currently, we are operational in Srinagar, with plans to expand to more areas soon.",
		question: "Where is BigBrick available?",
	},
]
