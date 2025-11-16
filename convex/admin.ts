import { ConvexError, v } from "convex/values"

import { Id } from "./_generated/dataModel"
import { mutation, query } from "./_generated/server"
import { authComponent, createAuth } from "./auth"

export const approve = mutation({
	args: {
		partnerId: v.id("partner"),
	},
	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const partner = await ctx.db.get(args.partnerId)
		if (!partner) {
			throw new ConvexError("NOT_FOUND")
		}
		if (partner.status === "approved") {
			throw new ConvexError("ALREADY_APPROVED")
		}

		const { auth, headers } = await authComponent.getAuth(createAuth, ctx)

		await auth.api.setRole({
			headers,
			body: { role: "partner", userId: partner.userId },
		})
		await ctx.db.patch(args.partnerId, { status: "approved" })
	},
})

export const fulfill = mutation({
	args: { serviceId: v.id("service") },

	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx)
		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const service = await ctx.db.get(args.serviceId)

		if (!service) {
			throw new ConvexError("NOT_FOUND")
		}
		if (service.fulfilled) {
			throw new ConvexError("ALREADY_FULFILLED")
		}

		await ctx.db.patch(args.serviceId, { fulfilled: new Date().toISOString() })
	},
})

export const assign = mutation({
	args: {
		serviceId: v.id("service"),
		partnerId: v.id("partner"),
	},

	handler: async (ctx, args) => {
		const user = await authComponent.getAuthUser(ctx)
		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const partner = await ctx.db.get(args.partnerId)
		const service = await ctx.db.get(args.serviceId)

		if (!partner || !service) {
			throw new ConvexError("NOT_FOUND")
		}
		if (service.fulfilled) {
			throw new ConvexError("ALREADY_FULFILLED")
		}
		if (partner.profession !== service.profession) {
			throw new ConvexError("PROFESSION_MISMATCH")
		}
		if (partner.address !== service.address) {
			throw new ConvexError("ADDRESS_MISMATCH")
		}
		if (partner.status !== "approved") {
			throw new ConvexError("PARTNER_NOT_APPROVED")
		}

		// Check if partner has any unfulfilled services
		const unfulfilledServices = await ctx.db
			.query("service")
			.withIndex("by_partnerId", (q) => q.eq("partnerId", args.partnerId))
			.filter((q) => q.eq(q.field("fulfilled"), undefined))
			.collect()

		if (unfulfilledServices.length > 0) {
			throw new ConvexError("PARTNER_HAS_UNFULFILLED_SERVICES")
		}

		await ctx.db.patch(args.serviceId, { partnerId: args.partnerId })
	},
})

export const getPendingPartners = query({
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const partners = await ctx.db
			.query("partner")
			.withIndex("by_status", (q) => q.eq("status", "pending"))
			.collect()

		return Promise.all(
			partners.map(async (partner) => {
				const userInfo = await authComponent.getAnyUserById(ctx, partner.userId)
				return {
					...partner,
					username: userInfo?.name || "Unknown",
				}
			}),
		)
	},
})

export const getAllServices = query({
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const services = await ctx.db.query("service").collect()

		return Promise.all(
			services.map(async (service) => {
				const userInfo = await authComponent.getAnyUserById(ctx, service.userId)
				let partnerInfo = null
				if (service.partnerId) {
					const partnerDoc = await ctx.db.get(service.partnerId as Id<"partner">)
					if (partnerDoc) {
						partnerInfo = await authComponent.getAnyUserById(ctx, partnerDoc.userId)
					}
				}
				return {
					...service,
					username: userInfo?.name || "Unknown",
					userPhoneNumber: userInfo?.phoneNumber || null,
					partnerName: partnerInfo?.name || "Unknown",
					partnerPhoneNumber: partnerInfo?.phoneNumber || null,
				}
			}),
		)
	},
})

export const getApprovedPartners = query({
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const partners = await ctx.db
			.query("partner")
			.withIndex("by_status", (q) => q.eq("status", "approved"))
			.collect()

		return Promise.all(
			partners.map(async (partner) => {
				const userInfo = await authComponent.getAnyUserById(ctx, partner.userId)
				return {
					...partner,
					username: userInfo?.name || "Unknown",
				}
			}),
		)
	},
})

export const getPartner = query({
	handler: async (ctx) => {
		const user = await authComponent.getAuthUser(ctx)

		if (user.role !== "admin") {
			throw new ConvexError("UNAUTHORIZED")
		}

		const partners = await ctx.db.query("partner").collect()

		return Promise.all(
			partners.map(async (partner) => {
				const userInfo = await authComponent.getAnyUserById(ctx, partner.userId)
				return {
					...partner,
					username: userInfo?.name || "Unknown",
				}
			}),
		)
	},
})
