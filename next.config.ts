import type { NextConfig } from "next"

const nextConfig: NextConfig = {
	experimental: {
		turbopackFileSystemCacheForDev: true,
	},

	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "bigbric.t3.storage.dev",
				pathname: "/**",
			},
		],
	},

	reactCompiler: true,
}

export default nextConfig
