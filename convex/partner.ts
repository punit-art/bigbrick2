import { ConvexError } from "convex/values"

import { mutation, query } from "./_generated/server"
import { authComponent } from "./auth"
import { addresses, professions } from "./schema"

export const apply = mutation({
	args: {
		profession: professions,
		address: addresses,
	},
	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx)
		const partner = await ctx.db
			.query("partner")
			.withIndex("by_userId", (q) => q.eq("userId", user._id))
			.first()

		if (partner) {
			throw new ConvexError("ALREADY_APPLIED")
		}

		ctx.db.insert("partner", {
			userId: user._id,
			status: "pending",
			address: args.address,
			profession: args.profession,
		})
	},
})

export const getAllServices = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "partner") {
			throw new Error("UNAUTHORIZED")
		}

		const services = await ctx.db
			.query("service")
			.withIndex("by_partnerId", (q) => q.eq("partnerId", user._id))
			.collect()

		return Promise.all(
			services.map(async (service) => {
				const userInfo = await authComponent.getAnyUserById(ctx, service.userId)
				return {
					...service,
					username: userInfo?.name || "Unknown",
					userPhoneNumber: userInfo?.phoneNumber || null,
				}
			}),
		)
	},
})

export const getMyPartnerInfo = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "partner") {
			throw new Error("UNAUTHORIZED")
		}

		const partner = await ctx.db
			.query("partner")
			.withIndex("by_userId", (q) => q.eq("userId", user._id))
			.first()

		return partner
	},
})
