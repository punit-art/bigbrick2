import type { GenericCtx } from "@convex-dev/better-auth"

import { createClient } from "@convex-dev/better-auth"
import { convex } from "@convex-dev/better-auth/plugins"
import { requireActionCtx } from "@convex-dev/better-auth/utils"
import { betterAuth } from "better-auth"
import { admin as adminPlugin, phoneNumber, multiSession } from "better-auth/plugins"

import type { DataModel } from "./_generated/dataModel"

import { components } from "./_generated/api"
import { query } from "./_generated/server"
import authSchema from "./betterAuth/schema"
import { sendEmailVerification, sendResetPassword } from "./email"
import { admin, partner, user, ac } from "./permissions"

const siteUrl = process.env.SITE_URL!

export const authComponent = createClient<DataModel, typeof authSchema>(components.betterAuth, {
	local: { schema: authSchema },
})

export const createAuth = (
	ctx: GenericCtx<DataModel>,
	{ optionsOnly } = { optionsOnly: false },
) => {
	return betterAuth({
		logger: { disabled: optionsOnly },
		baseURL: siteUrl,
		database: authComponent.adapter(ctx),
		socialProviders: {
			google: {
				enabled: true,
				clientId: process.env.GOOGLE_AUTH_CLIENT_ID!,
				clientSecret: process.env.GOOGLE_AUTH_CLIENT_SECRET!,
			},
		},
		emailVerification: {
			sendVerificationEmail: async ({ user, url }) => {
				await sendEmailVerification(requireActionCtx(ctx), {
					to: user.email,
					url,
				})
			},
		},
		emailAndPassword: {
			enabled: true,
			requireEmailVerification: true,
			sendResetPassword: async ({ user, url }) => {
				await sendResetPassword(requireActionCtx(ctx), {
					to: user.email,
					url,
				})
			},
		},
		plugins: [
			adminPlugin({
				ac,
				roles: { admin, user, partner },
			}),
			phoneNumber(),
			multiSession(),
			convex(),
		],
	})
}

export const getCurrentUser = query({
	args: {},
	handler: async (ctx) => {
		return authComponent.safeGetAuthUser(ctx)
	},
})
