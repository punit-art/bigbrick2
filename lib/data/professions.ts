import { Flame, Grid3x3, Hammer, Hand, HardHat, PaintRoller, Ruler, Scissors } from "lucide-react"

import { professions_array } from "@/convex/schema"

export interface Profession {
	description: string
	taskExamples: string[]
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

export const professions: Record<(typeof professions_array)[number], Profession> = {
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
