import { AccountView } from "@daveyplate/better-auth-ui"
import { accountViewPaths } from "@daveyplate/better-auth-ui/server"

import { AccountNavButtons } from "./account-nav-buttons"

export const dynamicParams = false

export function generateStaticParams() {
	return Object.values(accountViewPaths).map((path) => ({ path }))
}

export default async function AccountPage({ params }: { params: Promise<{ path: string }> }) {
	const { path } = await params

	return (
		<main className="myc min-h-[calc(100vh-52px)] pt-8 md:pt-12">
			<AccountNavButtons className="mb-4" />

			<AccountView path={path} hideNav={true} />
		</main>
	)
}
