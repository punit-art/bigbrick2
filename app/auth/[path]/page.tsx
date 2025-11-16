import { AuthView } from "@daveyplate/better-auth-ui"
import { authViewPaths } from "@daveyplate/better-auth-ui/server"

export const dynamicParams = false

export function generateStaticParams() {
	return Object.values(authViewPaths).map((path) => ({ path }))
}

export default async function AuthPage({ params }: { params: Promise<{ path: string }> }) {
	const { path } = await params

	return (
		<main className="myc grid min-h-[calc(100vh-52px)] place-items-center">
			<AuthView path={path} redirectTo="/app" />
		</main>
	)
}
