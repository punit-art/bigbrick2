import { ConvexError, v } from "convex/values"

import { Id } from "./_generated/dataModel"
import { mutation, query } from "./_generated/server"
import { authComponent } from "./auth"
import { addresses, professions } from "./schema"

export const createService = mutation({
	args: {
		address: addresses,
		profession: professions,
		date: v.string(),
	},

	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "user") {
			throw new ConvexError("UNAUTHORIZED")
		}

		ctx.db.insert("service", {
			userId: user._id,
			address: args.address,
			profession: args.profession,
			date: args.date,
		})
	},
})

export const getAllServices = query({
	args: {},
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		const services = await ctx.db
			.query("service")
			.withIndex("by_userId", (q) => q.eq("userId", user._id))
			.collect()

		return Promise.all(
			services.map(async (service) => {
				let partnerPhoneNumber = null
				if (service.partnerId) {
					const partnerDoc = await ctx.db.get(service.partnerId as Id<"partner">)
					if (partnerDoc) {
						const partnerUser = await authComponent.getAnyUserById(ctx, partnerDoc.userId)
						partnerPhoneNumber = partnerUser?.phoneNumber || null
					}
				}
				return {
					...service,
					partnerPhoneNumber,
				}
			}),
		)
	},
})

export const getPartnerStatus = query({
	args: {},

	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		return ctx.db
			.query("partner")
			.withIndex("by_userId", (q) => q.eq("userId", user._id))
			.first()
	},
})
