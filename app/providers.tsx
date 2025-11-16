"use client"

import type { PropsWithChildren } from "react"

import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react"
import { AuthUIProvider } from "@daveyplate/better-auth-ui"
import { ConvexReactClient } from "convex/react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { authClient } from "@/lib/auth-client"

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!, {
	// Optionally pause queries until the user is authenticated
	expectAuth: true,
})

export function Providers({ children }: PropsWithChildren) {
	const router = useRouter()
	return (
		<ConvexBetterAuthProvider client={convex} authClient={authClient}>
			<AuthUIProvider
				authClient={authClient}
				navigate={router.push}
				replace={router.replace}
				onSessionChange={() => {
					// Clear router cache (protected routes)
					router.refresh()
				}}
				multiSession={true}
				emailVerification={true}
				Link={Link}
				social={{ providers: ["google"] }}
			>
				{children}
			</AuthUIProvider>
		</ConvexBetterAuthProvider>
	)
}
