import { convexClient } from "@convex-dev/better-auth/client/plugins"
import {
	adminClient,
	inferAdditionalFields,
	phoneNumberClient,
	multiSessionClient,
} from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

import type { auth } from "@/convex/betterAuth/auth"

import { ac, admin, partner, user } from "@/convex/permissions"

export const authClient = createAuthClient({
	plugins: [
		inferAdditionalFields<typeof auth>(),
		adminClient({
			ac,
			roles: { admin, partner, user },
		}),
		phoneNumberClient(),
		multiSessionClient(),
		convexClient(),
	],
})
