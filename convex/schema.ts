import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

export const professions_array = [
	"carpenter",
	"mason",
	"helper",
	"painter",
	"welder",
	"labour",
	"steel_cutter",
	"tiles_and_floor_work",
] as const

export const professions = v.union(...professions_array.map((p) => v.literal(p)))

export const addresses_array = [
	"illahibagh",
	"soura",
	"lal_bazar",
	"rainawari",
	"habal",
	"zakura",
	"khanyar",
	"rajouri_kadal",
	"batmaloo",
	"qamarwari",
] as const

export const addresses = v.union(...addresses_array.map((a) => v.literal(a)))

export default defineSchema({
	partner: defineTable({
		userId: v.string(),
		status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),

		address: addresses,
		profession: professions,
	})
		.index("by_status", ["status"])
		.index("by_userId", ["userId"]),

	service: defineTable({
		userId: v.string(),
		partnerId: v.optional(v.string()),

		address: addresses,
		profession: professions,
		date: v.string(),
		fulfilled: v.optional(v.string()),
	})
		.index("by_userId", ["userId"])
		.index("by_partnerId", ["partnerId"]),
})
