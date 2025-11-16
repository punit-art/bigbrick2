import type { FunctionReturnType } from "convex/server"

import { getToken as getTokenNextjs } from "@convex-dev/better-auth/nextjs"
import { fetchQuery } from "convex/nextjs"
import { cache } from "react"

import { api } from "@/convex/_generated/api"
import { createAuth } from "@/convex/auth"

export const getToken = () => {
	return getTokenNextjs(createAuth)
}

export const getUser = cache(async () => {
	const token = await getToken()
	return fetchQuery(api.auth.getCurrentUser, {}, { token })
})

export type User = NonNullable<FunctionReturnType<typeof api.auth.getCurrentUser>>
